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
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B1E1A]/45 backdrop-blur-xs"
          />

          {/* Bottom sheet on mobile, centered card on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-t-3xl border border-[#E4D7C5] bg-[#FFFDF9] p-6 pb-8 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            {/* Mobile grab handle */}
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#E4D7C5] sm:hidden"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9C7834]">
                  {WEDDING_CONFIG.actions.calendarButton}
                </p>
                <h3
                  id="calendar-modal-title"
                  className="mt-1 font-display text-xl font-bold text-[#4E121D]"
                >
                  {event.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5852]">
                  {event.location}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={WEDDING_CONFIG.actions.closeLabel}
                className="flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6E5852] transition-colors hover:bg-[#F3ECE2] hover:text-[#4E121D]"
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
                className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl bg-[#6B1D2B] px-5 py-3 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#4E121D]"
              >
                <span className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 shrink-0 text-[#E6CB88]" aria-hidden="true" />
                  <span>{WEDDING_CONFIG.actions.googleCalendarOption}</span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#D8C7AF] bg-[#FAF6F0] px-5 py-3 text-sm font-semibold text-[#4E121D] transition-colors hover:border-[#B68D40] hover:bg-[#F3ECE2]"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4 shrink-0 text-[#B68D40]" aria-hidden="true" />
                  <span>{WEDDING_CONFIG.actions.icsDownloadOption}</span>
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
