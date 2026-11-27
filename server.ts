import 'dotenv/config';
import path from 'path';
import express, {type Request, type Response} from 'express';
import {SERVICE_OPTIONS} from './src/data/portfolioData.ts';

const PORT = Number(process.env.PORT || 3000);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SERVICES = new Set<string>(SERVICE_OPTIONS);

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, {count: number; resetAt: number}>();

class WebhookDeliveryError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

function cleanEnvValue(raw: string | undefined): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function extractSpreadsheetId(raw: string): string {
  const cleaned = cleanEnvValue(raw);
  const match = cleaned.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match?.[1] || cleaned;
}

function sanitizeFormulaValue(value: string): string {
  if (!value) return '';
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

function validateAppsScriptUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new WebhookDeliveryError(
      'INVALID_WEBHOOK_URL',
      'GOOGLE_SHEETS_WEBHOOK_URL is not a valid URL.',
    );
  }

  if (parsed.protocol !== 'https:') {
    throw new WebhookDeliveryError(
      'INVALID_WEBHOOK_URL',
      'GOOGLE_SHEETS_WEBHOOK_URL must use https://',
    );
  }
  if (!ALLOWED_APPS_SCRIPT_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw new WebhookDeliveryError(
      'INVALID_WEBHOOK_URL',
      'GOOGLE_SHEETS_WEBHOOK_URL must point to script.google.com',
    );
  }
  if (parsed.pathname.endsWith('/dev')) {
    throw new WebhookDeliveryError(
      'APPS_SCRIPT_DEV_URL',
      'GOOGLE_SHEETS_WEBHOOK_URL uses /dev instead of the deployed /exec Web App URL.',
    );
  }
  return parsed;
}

function classifyAppsScriptError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('unauthorized')) return 'WEBHOOK_SECRET_MISMATCH';
  if (lower.includes('worksheet tab')) return 'SHEET_TAB_NOT_FOUND';
  if (lower.includes('matching column headers') || lower.includes('header row')) {
    return 'NO_MATCHING_HEADERS';
  }
  if (lower.includes('openbyid') || lower.includes('permission') || lower.includes('not found')) {
    return 'SPREADSHEET_ACCESS_ERROR';
  }
  return 'APPS_SCRIPT_ERROR';
}

async function forwardToAppsScript(
  webhookUrl: string,
  payload: {
    webhookSecret: string;
    spreadsheetId: string;
    sheetTab: string;
    submittedAt: string;
    fullName: string;
    email: string;
    companyName: string;
    serviceRequired: string;
    projectDescription: string;
    source: string;
  },
): Promise<void> {
  const targetUrl = validateAppsScriptUrl(webhookUrl);

  const response = await fetch(targetUrl.toString(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
    redirect: 'follow',
    signal: AbortSignal.timeout(15000),
  });

  if (response.url) {
    try {
      const finalHost = new URL(response.url).hostname.toLowerCase();
      if (finalHost === 'accounts.google.com') {
        throw new WebhookDeliveryError(
          'APPS_SCRIPT_AUTH_REQUIRED',
          'Apps Script redirected to Google Sign-In. Set "Who has access" to "Anyone" in Deploy > Manage deployments.',
        );
      }
    } catch (e) {
      if (e instanceof WebhookDeliveryError) throw e;
    }
  }

  if (!response.ok) {
    throw new WebhookDeliveryError(
      'APPS_SCRIPT_HTTP_ERROR',
      `Apps Script returned HTTP ${response.status}`,
    );
  }

  const text = await response.text();
  let parsed: {ok?: boolean; error?: string} | null = null;
  try {
    parsed = JSON.parse(text) as {ok?: boolean; error?: string};
  } catch {
    throw new WebhookDeliveryError(
      'APPS_SCRIPT_NOT_JSON',
      'Apps Script returned non-JSON output. Verify deployment access is "Anyone" and using the /exec URL.',
    );
  }

  if (parsed?.ok !== true) {
    const errMsg = parsed?.error || 'Apps Script rejected the inquiry submission.';
    throw new WebhookDeliveryError(classifyAppsScriptError(errMsg), errMsg);
  }
}

function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(clientIp);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(clientIp, {count: 1, resetAt: now + RATE_WINDOW_MS});
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error:
          'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ok: false, error: 'Invalid request payload.'});
      return;
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const companyName =
      typeof body.companyName === 'string' ? body.companyName.trim() : '';
    const serviceRequired =
      typeof body.serviceRequired === 'string' ? body.serviceRequired.trim() : '';
    const projectDescription =
      typeof body.projectDescription === 'string' ? body.projectDescription.trim() : '';

    if (!fullName || fullName.length > 120) {
      res.status(400).json({ok: false, error: 'Please enter a valid full name.'});
      return;
    }
    if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
      res.status(400).json({ok: false, error: 'Please enter a valid email address.'});
      return;
    }
    if (companyName.length > 120) {
      res.status(400).json({ok: false, error: 'Company name is too long.'});
      return;
    }
    if (!ALLOWED_SERVICES.has(serviceRequired)) {
      res.status(400).json({ok: false, error: 'Please select a valid service.'});
      return;
    }
    if (projectDescription.length < 15 || projectDescription.length > 4000) {
      res.status(400).json({
        ok: false,
        error: 'Project description must be between 15 and 4000 characters.',
      });
      return;
    }

    const webhookUrl = cleanEnvValue(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
    const webhookSecret = cleanEnvValue(process.env.GOOGLE_SHEETS_WEBHOOK_SECRET);
    const rawSheetId = cleanEnvValue(process.env.GOOGLE_SHEET_ID);
    const spreadsheetId = rawSheetId ? extractSpreadsheetId(rawSheetId) : '';
    const sheetTab = cleanEnvValue(process.env.GOOGLE_SHEET_TAB);

    if (!webhookUrl || !webhookSecret || !spreadsheetId || !sheetTab) {
      res.status(503).json({
        ok: false,
        code: 'SHEETS_NOT_CONFIGURED',
        error:
          'Inquiry delivery is not yet connected by the website owner. Please try again later.',
      });
      return;
    }

    try {
      await forwardToAppsScript(webhookUrl, {
        webhookSecret,
        spreadsheetId,
        sheetTab,
        submittedAt: new Date().toISOString(),
        fullName: sanitizeFormulaValue(fullName),
        email: sanitizeFormulaValue(email),
        companyName: sanitizeFormulaValue(companyName),
        serviceRequired,
        projectDescription: sanitizeFormulaValue(projectDescription),
        source: 'Eurotas Portfolio Website',
      });

      res.status(200).json({ok: true});
    } catch (err) {
      const code =
        err instanceof WebhookDeliveryError ? err.code : 'WEBHOOK_DELIVERY_FAILED';
      console.error(
        `Failed to deliver inquiry to Google Apps Script [${code}]:`,
        err instanceof Error ? err.message : 'Unknown error',
      );
      res.status(502).json({
        ok: false,
        code,
        error:
          'Unable to save your inquiry right now. Please try again shortly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Eurotas server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
