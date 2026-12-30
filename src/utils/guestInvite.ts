import { WEDDING_CONFIG } from '../config/weddingConfig';

export interface GuestEntry {
  id: string;
  name: string;
  bhojan: string;
  createdAt: number;
}

export interface InviteParams {
  isAdmin: boolean;
  guestName: string;
  bhojanNote: string;
  /** True whenever ?to= or ?bhojan= is present — shared guest links must never expose admin controls */
  isSharedGuestView: boolean;
}

const STORAGE_KEY = 'gaurang_priya_guest_list_v1';

export function parseInviteParams(): InviteParams {
  if (typeof window === 'undefined') {
    return { isAdmin: false, guestName: '', bhojanNote: '', isSharedGuestView: false };
  }

  const params = new URLSearchParams(window.location.search);
  const isAdmin = params.get('admin') === 'true';
  const guestName = (params.get('to') ?? '').trim();
  const bhojanNote = (params.get('bhojan') ?? '').trim();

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
    return parsed.filter(
      (item): item is GuestEntry =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.bhojan === 'string' &&
        typeof item.createdAt === 'number'
    );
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
 * Generates a clean personalized invitation URL containing ONLY ?to= and ?bhojan=.
 * Never includes ?admin=true.
 */
export function buildPersonalizedInviteUrl(guestName: string, bhojanNote: string): string {
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://wedding-invite.example/';

  const params = new URLSearchParams();
  const trimmedName = guestName.trim();
  const trimmedBhojan = bhojanNote.trim();

  if (trimmedName) params.set('to', trimmedName);
  if (trimmedBhojan) params.set('bhojan', trimmedBhojan);

  const query = params.toString();
  return query ? `${baseUrl}?${query}` : baseUrl;
}

export function buildPersonalizedWhatsAppUrl(guestName: string, bhojanNote: string): string {
  const { blessing, couple, weddingDateSummary } = WEDDING_CONFIG;
  const trimmedName = guestName.trim();
  const trimmedBhojan = bhojanNote.trim();
  const inviteUrl = buildPersonalizedInviteUrl(trimmedName, trimmedBhojan);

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
    'આપની વ્યક્તિગત લગ્ન કંકોત્રી જોવા માટે નીચેની લિંક ખોલો:',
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
