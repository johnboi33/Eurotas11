import {SERVICE_OPTIONS} from '../../src/data/portfolioData.ts';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SERVICES = new Set<string>(SERVICE_OPTIONS);

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

const MAX_BODY_BYTES = 32 * 1024;

class WebhookDeliveryError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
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

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return json(405, {ok: false, error: 'Method not allowed.'});
  }

  let rawBody = '';
  try {
    rawBody = await req.text();
  } catch {
    return json(400, {ok: false, error: 'Unable to read request body.'});
  }

  if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
    return json(400, {ok: false, error: 'Invalid or oversized request payload.'});
  }

  let body: Record<string, unknown> | null = null;
  try {
    const parsed = JSON.parse(rawBody) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    return json(400, {ok: false, error: 'Invalid JSON payload.'});
  }

  if (!body) {
    return json(400, {ok: false, error: 'Invalid request payload.'});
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
    return json(400, {ok: false, error: 'Please enter a valid full name.'});
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return json(400, {ok: false, error: 'Please enter a valid email address.'});
  }
  if (companyName.length > 120) {
    return json(400, {ok: false, error: 'Company name is too long.'});
  }
  if (!ALLOWED_SERVICES.has(serviceRequired)) {
    return json(400, {ok: false, error: 'Please select a valid service.'});
  }
  if (projectDescription.length < 15 || projectDescription.length > 4000) {
    return json(400, {
      ok: false,
      error: 'Project description must be between 15 and 4000 characters.',
    });
  }

  const webhookUrl = cleanEnvValue(process.env.GOOGLE_SHEETS_WEBHOOK_URL);
  const webhookSecret = cleanEnvValue(process.env.GOOGLE_SHEETS_WEBHOOK_SECRET);
  const rawSheetId = cleanEnvValue(process.env.GOOGLE_SHEET_ID);
  const spreadsheetId = rawSheetId ? extractSpreadsheetId(rawSheetId) : '';
  const sheetTab = cleanEnvValue(process.env.GOOGLE_SHEET_TAB);

  if (!webhookUrl || !webhookSecret || !spreadsheetId || !sheetTab) {
    return json(503, {
      ok: false,
      code: 'SHEETS_NOT_CONFIGURED',
      error:
        'Inquiry delivery is not yet connected by the website owner. Please try again later.',
    });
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

    return json(200, {ok: true});
  } catch (err) {
    const code =
      err instanceof WebhookDeliveryError ? err.code : 'WEBHOOK_DELIVERY_FAILED';
    console.error(
      `Failed to deliver inquiry to Google Apps Script [${code}]:`,
      err instanceof Error ? err.message : 'Unknown error',
    );
    return json(502, {
      ok: false,
      code,
      error: 'Unable to save your inquiry right now. Please try again shortly.',
    });
  }
}
