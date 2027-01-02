import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Download, ExternalLink, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  type CalendarEventPayload,
} from '../utils/calendar';

interface CalendarModalProps {
  event: CalendarEventPayload | null;
  filename: string;
  onClose: () => void;
}

export function CalendarModal({ event, filename, onClose }: CalendarModalProps) {
  useEffect(() => {
    if (!event) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [event, onClose]);

  const googleUrl = event ? buildGoogleCalendarUrl(event) : '';

  const handleDownloadIcs = () => {
    if (!event) return;
    downloadIcsFile(event, filename);
    onClose();
  };

  return (
    <AnimatePresence>
      {event && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendar-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1E1A]/52 will-change-[opacity]"
          />

          {/* Bottom sheet on mobile, centered card on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="royal-mandala-bg relative z-10 w-full max-w-md overflow-hidden rounded-t-3xl border border-[#B2B9C4]/90 bg-[#DDE0E4] p-6 pb-8 shadow-2xl will-change-[transform,opacity] sm:rounded-3xl sm:p-7"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#E8EBEE]/78" />
            <div className="relative z-10">
            {/* Mobile grab handle */}
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#AAB2BE]/80 sm:hidden"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="gold-foil-3d-body text-xs font-bold">
                  {WEDDING_CONFIG.actions.calendarButton}
                </p>
                <h3
                  id="calendar-modal-title"
                  className="gold-foil-3d mt-1 font-display text-xl font-extrabold"
                >
                  {event.title}
                </h3>
                <p className="gold-foil-3d-body mt-1 text-xs font-medium leading-relaxed">
                  {event.location}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={WEDDING_CONFIG.actions.closeLabel}
                className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5A3B0A] transition-colors hover:bg-[#A97A22]/15 hover:text-[#4D3106]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#5C3D0A] via-[#7A5311] to-[#5C3D0A] px-5 py-3 text-sm font-bold text-[#FFF4D4] shadow-[0_6px_16px_rgba(92,58,10,0.28)] transition-all hover:brightness-110"
              >
                <span className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 shrink-0 text-[#F7DF9E]" aria-hidden="true" />
                  <span className="gold-foil-3d-light">{WEDDING_CONFIG.actions.googleCalendarOption}</span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#F7DF9E]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#ACB4BF] bg-[#E5E8EC]/90 px-5 py-3 text-sm font-bold transition-colors hover:bg-[#D5DAE1]"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4 shrink-0 text-[#6B470B]" aria-hidden="true" />
                  <span className="gold-foil-3d-body">{WEDDING_CONFIG.actions.icsDownloadOption}</span>
                </span>
              </button>
            </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
