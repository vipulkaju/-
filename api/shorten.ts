interface ShortenRequest {
  method?: string;
  url?: string;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
  on?: (event: string, listener: (chunk?: unknown) => void) => void;
}

interface ShortenResponse {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

function isValidTargetUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function isValidShortUrl(value: string): boolean {
  const trimmed = value.trim();
  return (
    /^https?:\/\/[^\s]+$/i.test(trimmed) &&
    trimmed.length < 120 &&
    !/is\.gd/i.test(trimmed)
  );
}

async function fetchShortenerText(endpoint: string, timeoutMs = 5000): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'text/plain' },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const text = (await response.text()).trim();
    return isValidShortUrl(text) ? text : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function shortenUrlOnServer(targetUrl: string): Promise<{
  shortUrl: string;
  shortened: boolean;
}> {
  const encoded = encodeURIComponent(targetUrl);
  const providers = [
    `https://tinyurl.com/api-create.php?url=${encoded}`,
    `https://clck.ru/--?url=${encoded}`,
  ];

  for (const endpoint of providers) {
    const shortened = await fetchShortenerText(endpoint);
    if (shortened) {
      return { shortUrl: shortened, shortened: true };
    }
  }

  return { shortUrl: targetUrl, shortened: false };
}

async function readRawBody(req: ShortenRequest): Promise<string> {
  if (!req.on) return '';
  return new Promise((resolve) => {
    const chunks: string[] = [];
    req.on?.('data', (chunk) => {
      if (chunk !== undefined) chunks.push(String(chunk));
    });
    req.on?.('end', () => resolve(chunks.join('')));
    req.on?.('error', () => resolve(''));
  });
}

async function extractTargetUrl(req: ShortenRequest): Promise<string> {
  const queryUrl = req.query?.url;
  if (typeof queryUrl === 'string' && queryUrl.trim()) return queryUrl;
  if (Array.isArray(queryUrl) && typeof queryUrl[0] === 'string' && queryUrl[0].trim()) {
    return queryUrl[0];
  }

  if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      const fromUrl = parsed.searchParams.get('url');
      if (fromUrl && fromUrl.trim()) return fromUrl;
    } catch {
      // Ignore malformed request URL
    }
  }

  if (req.body && typeof req.body === 'object' && 'url' in req.body) {
    const bodyUrl = (req.body as { url?: unknown }).url;
    if (typeof bodyUrl === 'string' && bodyUrl.trim()) return bodyUrl;
  }

  if (typeof req.body === 'string' && req.body.trim()) {
    try {
      const parsed = JSON.parse(req.body) as { url?: unknown };
      if (typeof parsed.url === 'string' && parsed.url.trim()) return parsed.url;
    } catch {
      // Ignore invalid JSON string
    }
  }

  if (req.method === 'POST' && req.on && !req.body) {
    const raw = await readRawBody(req);
    if (raw.trim()) {
      try {
        const parsed = JSON.parse(raw) as { url?: unknown };
        if (typeof parsed.url === 'string' && parsed.url.trim()) return parsed.url;
      } catch {
        // Ignore invalid raw body
      }
    }
  }

  return '';
}

function sendJson(res: ShortenResponse, status: number, payload: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: ShortenRequest, res: ShortenResponse) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.end();
    return;
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const rawTarget = await extractTargetUrl(req);
  const validatedTarget = isValidTargetUrl(rawTarget);
  if (!validatedTarget) {
    sendJson(res, 400, { error: 'Valid http/https url parameter is required' });
    return;
  }

  const result = await shortenUrlOnServer(validatedTarget);
  sendJson(res, 200, result);
}
