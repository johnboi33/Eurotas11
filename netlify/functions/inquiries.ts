const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SERVICES = new Set([
  'AI App Database & Auth Fixes',
  'Agricultural Commodity Workflow Automation',
  'SaaS MVP Development',
  'General Technical Consultation',
]);

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

const MAX_BODY_BYTES = 32 * 1024;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function extractSpreadsheetId(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match?.[1] || trimmed;
}

function sanitizeFormulaValue(value: string): string {
  if (!value) return '';
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

function validateAppsScriptUrl(rawUrl: string): URL {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'https:') {
    throw new Error('GOOGLE_SHEETS_WEBHOOK_URL must use https://');
  }
  if (!ALLOWED_APPS_SCRIPT_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw new Error(
      'GOOGLE_SHEETS_WEBHOOK_URL must point to an official Google Apps Script host (script.google.com)',
    );
  }
  return parsed;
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

  if (!response.ok) {
    throw new Error(`Apps Script returned HTTP ${response.status}`);
  }

  const text = await response.text();
  let parsed: {ok?: boolean; error?: string} | null = null;
  try {
    parsed = JSON.parse(text) as {ok?: boolean; error?: string};
  } catch {
    throw new Error(
      'Apps Script did not return valid JSON. Verify deployment access is set to "Anyone".',
    );
  }

  if (parsed?.ok !== true) {
    throw new Error(parsed?.error || 'Apps Script rejected the inquiry submission.');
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

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim() || '';
  const webhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim() || '';
  const rawSheetId = process.env.GOOGLE_SHEET_ID?.trim() || '';
  const spreadsheetId = rawSheetId ? extractSpreadsheetId(rawSheetId) : '';
  const sheetTab = process.env.GOOGLE_SHEET_TAB?.trim() || '';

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
    console.error(
      'Failed to deliver inquiry to Google Apps Script:',
      err instanceof Error ? err.message : 'Unknown error',
    );
    return json(502, {
      ok: false,
      error: 'Unable to save your inquiry right now. Please try again shortly.',
    });
  }
}
