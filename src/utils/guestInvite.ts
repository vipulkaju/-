import { WEDDING_CONFIG } from '../config/weddingConfig';

export interface GuestEntry {
  id: string;
  name: string;
  bhojan: string;
  shortUrl?: string;
  createdAt: number;
}

export interface InviteParams {
  isAdmin: boolean;
  guestName: string;
  bhojanNote: string;
  /** True whenever any guest personalization param (?n=, ?b=, ?to=, ?bhojan=) is present */
  isSharedGuestView: boolean;
}

const STORAGE_KEY = 'gaurang_priya_guest_list_v1';
const SHORT_URL_CACHE_KEY = 'gaurang_priya_short_urls_v1';

const BHOJAN_CODE_TO_LABEL: Record<string, string> = {
  '1': 'સજોડે',
  '2': 'સહપરિવાર',
};

const BHOJAN_LABEL_TO_CODE: Record<string, string> = {
  સજોડે: '1',
  સહપરિવાર: '2',
};

const memoryShortUrlCache = new Map<string, string>();

export function isBlockedShortUrl(value?: string): boolean {
  if (!value) return false;
  return /is\.gd/i.test(value);
}

function loadShortUrlCache(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SHORT_URL_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};

    // Purge any previously saved is.gd links automatically
    const cleaned: Record<string, string> = {};
    let changed = false;
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'string' && !isBlockedShortUrl(v) && isValidShortUrl(v)) {
        cleaned[k] = v;
      } else {
        changed = true;
      }
    }
    if (changed) {
      window.localStorage.setItem(SHORT_URL_CACHE_KEY, JSON.stringify(cleaned));
    }
    return cleaned;
  } catch {
    return {};
  }
}

function saveShortUrlCache(longUrl: string, shortUrl: string): void {
  if (isBlockedShortUrl(shortUrl)) return;
  memoryShortUrlCache.set(longUrl, shortUrl);
  if (typeof window === 'undefined') return;
  try {
    const cache = loadShortUrlCache();
    cache[longUrl] = shortUrl;
    window.localStorage.setItem(SHORT_URL_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota errors
  }
}

function getCachedShortUrl(longUrl: string): string | null {
  const inMemory = memoryShortUrlCache.get(longUrl);
  if (inMemory) {
    if (isBlockedShortUrl(inMemory)) {
      memoryShortUrlCache.delete(longUrl);
    } else {
      return inMemory;
    }
  }
  const persisted = loadShortUrlCache()[longUrl];
  if (persisted && isValidShortUrl(persisted)) {
    memoryShortUrlCache.set(longUrl, persisted);
    return persisted;
  }
  return null;
}

function isValidShortUrl(value: string): boolean {
  const trimmed = value.trim();
  return /^https?:\/\/[^\s]+$/i.test(trimmed) && trimmed.length < 120 && !isBlockedShortUrl(trimmed);
}

function decodeBhojanParam(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return BHOJAN_CODE_TO_LABEL[trimmed] ?? trimmed;
}

function encodeBhojanParam(label: string): string {
  const trimmed = label.trim();
  if (!trimmed) return '';
  return BHOJAN_LABEL_TO_CODE[trimmed] ?? trimmed;
}

/**
 * Supports BOTH compact new params (?n=, ?b=1|2|custom)
 * AND legacy params (?to=, ?bhojan=) for full backward compatibility.
 */
export function parseInviteParams(): InviteParams {
  if (typeof window === 'undefined') {
    return { isAdmin: false, guestName: '', bhojanNote: '', isSharedGuestView: false };
  }

  const params = new URLSearchParams(window.location.search);
  const isAdmin = params.get('admin') === 'true';
  const guestName = (params.get('n') ?? params.get('to') ?? '').trim();
  const rawBhojan = (params.get('b') ?? params.get('bhojan') ?? '').trim();
  const bhojanNote = decodeBhojanParam(rawBhojan);

  return {
    isAdmin,
    guestName,
    bhojanNote,
    isSharedGuestView: Boolean(guestName || bhojanNote),
  };
}

export function loadGuestList(): GuestEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    let purgedBlocked = false;
    const valid = parsed
      .filter(
        (item): item is GuestEntry =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.name === 'string' &&
          typeof item.bhojan === 'string' &&
          typeof item.createdAt === 'number' &&
          (item.shortUrl === undefined || typeof item.shortUrl === 'string')
      )
      .map((item) => {
        if (item.shortUrl && isBlockedShortUrl(item.shortUrl)) {
          purgedBlocked = true;
          const { shortUrl: _removed, ...rest } = item;
          return rest;
        }
        return item;
      });

    if (purgedBlocked) {
      saveGuestList(valid);
    }
    return valid;
  } catch {
    return [];
  }
}

export function saveGuestList(list: GuestEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

/**
 * Generates a compact personalized invitation URL using short 1-letter keys:
 *   ?n=NAME&b=1 (સજોડે) | ?b=2 (સહપરિવાર) | ?b=CUSTOM | (b omitted if empty)
 * Never includes ?admin=true.
 */
export function buildPersonalizedInviteUrl(guestName: string, bhojanNote: string): string {
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://wedding-invite.example/';

  const params = new URLSearchParams();
  const trimmedName = guestName.trim();
  const encodedBhojan = encodeBhojanParam(bhojanNote);

  if (trimmedName) params.set('n', trimmedName);
  if (encodedBhojan) params.set('b', encodedBhojan);

  const query = params.toString();
  return query ? `${baseUrl}?${query}` : baseUrl;
}

async function fetchServerShortUrl(longUrl: string, timeoutMs = 6000): Promise<{
  shortUrl: string;
  shortened: boolean;
}> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`/api/shorten?url=${encodeURIComponent(longUrl)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) return { shortUrl: longUrl, shortened: false };
    const data = (await response.json()) as { shortUrl?: unknown; shortened?: unknown };
    if (typeof data.shortUrl === 'string' && isValidShortUrl(data.shortUrl)) {
      const candidate = data.shortUrl.trim();
      const actuallyShortened =
        Boolean(data.shortened) || (candidate !== longUrl && candidate.length < longUrl.length);
      return { shortUrl: candidate, shortened: actuallyShortened };
    }
    return { shortUrl: longUrl, shortened: false };
  } catch {
    return { shortUrl: longUrl, shortened: false };
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Calls the serverless /api/shorten route (avoiding browser CORS errors).
 * Caches successful short URLs and silently falls back to the compact ?n=&b= URL if unreachable.
 */
export async function shortenInviteUrl(longUrl: string): Promise<{
  shortUrl: string;
  shortened: boolean;
}> {
  const cached = getCachedShortUrl(longUrl);
  if (cached && cached !== longUrl) {
    return { shortUrl: cached, shortened: true };
  }

  const result = await fetchServerShortUrl(longUrl);
  if (result.shortened) {
    saveShortUrlCache(longUrl, result.shortUrl);
  }
  return result;
}

export function buildPersonalizedWhatsAppUrl(
  guestName: string,
  bhojanNote: string,
  overrideInviteUrl?: string
): string {
  const { blessing, couple, weddingDateSummary } = WEDDING_CONFIG;
  const trimmedName = guestName.trim();
  const trimmedBhojan = bhojanNote.trim();
  const inviteUrl = overrideInviteUrl || buildPersonalizedInviteUrl(trimmedName, trimmedBhojan);

  const lines = [
    blessing,
    '',
    trimmedName ? `સ્નેહી શ્રી, ${trimmedName}` : 'સ્નેહી સ્વજનશ્રી,',
    '',
    `${couple.groomFirstName} ${couple.connector} ${couple.brideFirstName}ના શુભ લગ્ન પ્રસંગે આપ સૌને સ્નેહભર્યું આમંત્રણ છે.`,
    '',
    `તારીખ: ${weddingDateSummary}`,
    ...(trimmedBhojan ? [`ભોજન સમારંભ માટે આમંત્રણ: ${trimmedBhojan}`] : []),
    '',
    'આપની લગ્ન કંકોત્રી જોવા માટે નીચેની લિંક ખોલો:',
    inviteUrl,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Opens an external URL in a new tab using a temporary anchor element
 * instead of window.open (works reliably in iFrames and mobile browsers).
 */
export function openExternalInNewTab(url: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
