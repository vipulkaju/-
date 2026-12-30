import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Loader2,
  MessageCircle,
  Save,
  Trash2,
  UserPlus,
  Users,
  Utensils,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import {
  buildPersonalizedInviteUrl,
  buildPersonalizedWhatsAppUrl,
  isBlockedShortUrl,
  loadGuestList,
  openExternalInNewTab,
  saveGuestList,
  shortenInviteUrl,
  type GuestEntry,
} from '../utils/guestInvite';
import { GoldDivider } from './WeddingMotifs';

interface GuestAdminPageProps {
  onExitAdmin: () => void;
}

const BHOJAN_PRESETS = ['સજોડે', 'સહપરિવાર'] as const;

export function GuestAdminPage({ onExitAdmin }: GuestAdminPageProps) {
  const [guestName, setGuestName] = useState('');
  const [bhojanNote, setBhojanNote] = useState<string>('સહપરિવાર');
  const [guests, setGuests] = useState<GuestEntry[]>(() => loadGuestList());
  const [errorMsg, setErrorMsg] = useState('');
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [isShorteningForm, setIsShorteningForm] = useState(false);
  const [shorteningGuestId, setShorteningGuestId] = useState<string | null>(null);

  // Ensure page scrolling is unlocked on the Admin page
  useEffect(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.overscrollBehavior = '';
  }, []);

  const persistGuests = (next: GuestEntry[]) => {
    setGuests(next);
    saveGuestList(next);
  };

  const addGuestEntry = (): GuestEntry | null => {
    const trimmedName = guestName.trim();
    const trimmedBhojan = bhojanNote.trim();

    if (!trimmedName) {
      setErrorMsg('કૃપા કરીને મહેમાનનું નામ દાખલ કરો.');
      return null;
    }

    setErrorMsg('');
    const newEntry: GuestEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      bhojan: trimmedBhojan,
      createdAt: Date.now(),
    };

    const nextList = [newEntry, ...guests];
    persistGuests(nextList);
    setGuestName('');
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2200);
    return newEntry;
  };

  const handleSaveOnly = (e: React.FormEvent) => {
    e.preventDefault();
    addGuestEntry();
  };

  const updateGuestShortUrl = (id: string, shortUrl: string) => {
    setGuests((prev) => {
      const next = prev.map((g) => (g.id === id ? { ...g, shortUrl } : g));
      saveGuestList(next);
      return next;
    });
  };

  const shareGuestViaWhatsApp = async (entry: GuestEntry) => {
    const compactUrl = buildPersonalizedInviteUrl(entry.name, entry.bhojan);
    const cachedUrl = entry.shortUrl?.trim() || '';
    let finalUrl = cachedUrl && !isBlockedShortUrl(cachedUrl) ? cachedUrl : '';

    if (!finalUrl) {
      const result = await shortenInviteUrl(compactUrl);
      finalUrl = result.shortUrl;
      if (result.shortened && !isBlockedShortUrl(result.shortUrl)) {
        updateGuestShortUrl(entry.id, result.shortUrl);
      }
    }

    const whatsappUrl = buildPersonalizedWhatsAppUrl(entry.name, entry.bhojan, finalUrl);
    openExternalInNewTab(whatsappUrl);
  };

  const handleSaveAndShare = async () => {
    if (isShorteningForm) return;
    const entry = addGuestEntry();
    if (!entry) return;
    setIsShorteningForm(true);
    try {
      await shareGuestViaWhatsApp(entry);
    } finally {
      setIsShorteningForm(false);
    }
  };

  const handleShareExistingGuest = async (guest: GuestEntry) => {
    if (shorteningGuestId === guest.id) return;
    setShorteningGuestId(guest.id);
    try {
      await shareGuestViaWhatsApp(guest);
    } finally {
      setShorteningGuestId((curr) => (curr === guest.id ? null : curr));
    }
  };

  const handleDeleteGuest = (id: string) => {
    const nextList = guests.filter((g) => g.id !== id);
    persistGuests(nextList);
  };

  const previewName = guestName.trim() || 'રમેશભાઈ પટેલ';
  const previewBhojan = bhojanNote.trim();

  return (
    <div className="paper-grain min-h-screen w-full bg-[#FAF6F0] text-[#2B1E1A]">
      {/* Subtle Top Ornamental Bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#4E121D] via-[#D5B56E] to-[#4E121D]"
      />

      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Top Navigation Row */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#DFCFB8] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#6B1D2B] shadow-sm transition-colors hover:bg-[#F3ECE2] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>કંકોત્રી જુઓ</span>
          </button>

          <p className="font-display text-xs font-semibold tracking-wider text-[#9C7834] sm:text-sm">
            {WEDDING_CONFIG.blessing}
          </p>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-widest text-[#9C7834] sm:text-sm">
            {WEDDING_CONFIG.couple.groomFirstName} {WEDDING_CONFIG.couple.connector}{' '}
            {WEDDING_CONFIG.couple.brideFirstName}
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold text-[#4E121D] sm:text-4xl">
            આમંત્રણ જનરેટર
          </h1>
          <GoldDivider className="mx-auto my-4 w-40 sm:w-52" />
          <p className="mx-auto max-w-lg text-xs leading-relaxed text-[#6E5852] sm:text-sm">
            દરેક મહેમાનના નામ અને ભોજન સમારંભની નોંધ સાથે વ્યક્તિગત લગ્ન કંકોત્રી લિંક બનાવો અને
            WhatsApp પર શેર કરો.
          </p>
        </motion.div>

        {/* Generator Form Card */}
        <motion.form
          onSubmit={handleSaveOnly}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-3xl border border-[#E4D7C5] bg-[#FFFDF9] p-5 shadow-[0_14px_36px_rgba(78,18,29,0.07)] sm:p-8"
        >
          <div className="mb-5 flex items-center gap-2.5 border-b border-[#EFE6DA] pb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6B1D2B]/10 text-[#6B1D2B]">
              <UserPlus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#4E121D] sm:text-xl">
                નવું વ્યક્તિગત આમંત્રણ
              </h2>
              <p className="text-xs text-[#6E5852]">નામ અને ભોજન સમારંભની વિગત ભરો</p>
            </div>
          </div>

          <div className="space-y-5">
            {/* Field 1: સ્નેહી શ્રી */}
            <div>
              <label
                htmlFor="guest-name-input"
                className="mb-1.5 block text-sm font-semibold text-[#4E121D]"
              >
                સ્નેહી શ્રી
              </label>
              <input
                id="guest-name-input"
                type="text"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="દા.ત. રમેશભાઈ પટેલ"
                className="w-full rounded-xl border border-[#D9C7AE] bg-[#FAF6F0] px-4 py-3 text-sm text-[#2B1E1A] placeholder-[#9C8B84] transition-colors focus:border-[#B68D40] focus:bg-[#FFFDF9] focus:outline-none sm:text-base"
              />
              {errorMsg && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#9B1C1C]">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Field 2: ભોજન સમારંભ માટે આમંત્રણ */}
            <div>
              <label
                htmlFor="bhojan-note-input"
                className="mb-1.5 block text-sm font-semibold text-[#4E121D]"
              >
                ભોજન સમારંભ માટે આમંત્રણ
              </label>

              <div className="mb-2.5 flex flex-wrap gap-2">
                {BHOJAN_PRESETS.map((preset) => {
                  const isActive = bhojanNote.trim() === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBhojanNote(preset)}
                      className={`min-h-[40px] cursor-pointer rounded-xl border px-4 py-1.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'border-[#6B1D2B] bg-[#6B1D2B] text-[#FFFDF9]'
                          : 'border-[#D9C7AE] bg-[#FAF6F0] text-[#4E121D] hover:border-[#B68D40] hover:bg-[#F3ECE2]'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setBhojanNote('')}
                  className={`min-h-[40px] cursor-pointer rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    bhojanNote.trim() === ''
                      ? 'border-[#B68D40] bg-[#B68D40]/15 text-[#4E121D]'
                      : 'border-[#DFCFB8] bg-transparent text-[#6E5852] hover:bg-[#F3ECE2]'
                  }`}
                >
                  કોઈ નોંધ નહીં
                </button>
              </div>

              <input
                id="bhojan-note-input"
                type="text"
                value={bhojanNote}
                onChange={(e) => setBhojanNote(e.target.value)}
                placeholder="સજોડે / સહપરિવાર અથવા તમારી કસ્ટમ નોંધ લખો"
                className="w-full rounded-xl border border-[#D9C7AE] bg-[#FAF6F0] px-4 py-3 text-sm text-[#2B1E1A] placeholder-[#9C8B84] transition-colors focus:border-[#B68D40] focus:bg-[#FFFDF9] focus:outline-none sm:text-base"
              />
            </div>

            {/* Subtle Live Preview */}
            <div className="rounded-2xl border border-[#E6D7BE] bg-[#FAF4EA] p-4 text-center">
              <p className="text-[11px] font-medium tracking-wider text-[#9C7834]">
                કંકોત્રીમાં દેખાશે
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#4E121D] sm:text-lg">
                સ્નેહી શ્રી, {previewName}
              </p>
              {previewBhojan ? (
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1D2B] sm:text-sm">
                  <Utensils className="h-3.5 w-3.5 text-[#B68D40]" aria-hidden="true" />
                  <span>ભોજન સમારંભ માટે આમંત્રણ: {previewBhojan}</span>
                </p>
              ) : null}
            </div>

            {/* Form Action Buttons */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                type="button"
                onClick={handleSaveAndShare}
                disabled={isShorteningForm}
                className="flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1F6E4A] px-5 py-3 text-sm font-semibold text-[#FFFDF9] shadow-[0_8px_18px_rgba(31,110,74,0.22)] transition-colors hover:bg-[#175538] active:scale-[0.99] disabled:cursor-wait disabled:opacity-85"
              >
                {isShorteningForm ? (
                  <>
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                    <span>લિંક ટૂંકી કરી રહ્યા છીએ...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>લિસ્ટમાં સેવ કરો અને WhatsApp પર શેર કરો</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                className="flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C9A255] bg-[#FAF6F0] px-5 py-3 text-sm font-semibold text-[#4E121D] transition-colors hover:bg-[#F3ECE2] active:scale-[0.99]"
              >
                {savedFeedback ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#1F6E4A]" aria-hidden="true" />
                    <span className="text-[#1F6E4A]">સેવ થઈ ગયું</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 shrink-0 text-[#9C7834]" aria-hidden="true" />
                    <span>લિસ્ટમાં સેવ કરો</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.form>

        {/* Saved Guest List */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
          aria-labelledby="saved-guest-list-heading"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-[#6B1D2B]" aria-hidden="true" />
              <h2
                id="saved-guest-list-heading"
                className="font-display text-xl font-bold text-[#4E121D] sm:text-2xl"
              >
                સાચવેલા મહેમાનો ({guests.length})
              </h2>
            </div>
          </div>

          {guests.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D9C7AE] bg-[#FFFDF9]/80 px-6 py-10 text-center">
              <p className="text-sm font-medium text-[#6E5852]">
                હજી સુધી કોઈ મહેમાન ઉમેરાયા નથી.
              </p>
              <p className="mt-1 text-xs text-[#9C8B84]">
                ઉપરના ફોર્મમાં નામ ઉમેરીને લિસ્ટમાં સેવ કરો અથવા WhatsApp પર શેર કરો.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {guests.map((guest) => {
                const inviteUrl = buildPersonalizedInviteUrl(guest.name, guest.bhojan);
                const isSharing = shorteningGuestId === guest.id;

                return (
                  <div
                    key={guest.id}
                    className="flex flex-col gap-3 rounded-2xl border border-[#E4D7C5] bg-[#FFFDF9] p-4 shadow-[0_6px_20px_rgba(78,18,29,0.05)] sm:flex-row sm:items-center sm:justify-between sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-bold text-[#4E121D] sm:text-lg">
                        સ્નેહી શ્રી, {guest.name}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#6E5852] sm:text-sm">
                        ભોજન સમારંભ:{' '}
                        <span className="font-semibold text-[#6B1D2B]">
                          {guest.bhojan || '—'}
                        </span>
                      </p>
                      {guest.shortUrl ? (
                        <p className="mt-1 truncate text-[11px] font-medium text-[#9C7834]">
                          {guest.shortUrl}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      <button
                        type="button"
                        onClick={() => handleShareExistingGuest(guest)}
                        disabled={isSharing}
                        className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1F6E4A] px-3.5 py-2 text-xs font-semibold text-[#FFFDF9] transition-colors hover:bg-[#175538] disabled:cursor-wait disabled:opacity-85 sm:text-sm"
                      >
                        {isSharing ? (
                          <>
                            <Loader2
                              className="h-4 w-4 shrink-0 animate-spin"
                              aria-hidden="true"
                            />
                            <span>ટૂંકી લિંક...</span>
                          </>
                        ) : (
                          <>
                            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>WhatsApp શેર</span>
                          </>
                        )}
                      </button>

                      <a
                        href={inviteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${guest.name} ની કંકોત્રી જુઓ`}
                        title="કંકોત્રી પ્રીવ્યુ"
                        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-[#DFCFB8] bg-[#FAF6F0] text-[#6B1D2B] transition-colors hover:bg-[#F3ECE2]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDeleteGuest(guest.id)}
                        aria-label={`${guest.name} ને લિસ્ટમાંથી કાઢો`}
                        title="ડિલીટ કરો"
                        className="inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-xl border border-[#E7C9C9] bg-[#FDF5F5] text-[#9B1C1C] transition-colors hover:bg-[#F9E3E3]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
}
