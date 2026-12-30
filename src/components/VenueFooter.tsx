import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, MapPin, Navigation } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { GoldDivider } from './WeddingMotifs';
import { ChamundaMaaEmblem } from './ChamundaMaaEmblem';
import { AnimatedWords } from './AnimatedText';

interface VenueFooterProps {
  onOpenMainCalendar: () => void;
}

export function VenueFooter({ onOpenMainCalendar }: VenueFooterProps) {
  const [venueImgFailed, setVenueImgFailed] = useState(false);

  return (
    <footer
      id="venue"
      className="relative z-30 mt-8 w-full overflow-hidden bg-[#4E121D] text-[#FAF6F0]"
    >
      {/* Top ornamental gold hairline edge */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#4E121D] via-[#D5B56E] to-[#4E121D]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-[max(3.5rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-24 sm:pb-[max(4rem,env(safe-area-inset-bottom))] lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.sectionTitles.venueEyebrow}
            delay={0.04}
            stagger={0.05}
            className="text-xs font-semibold tracking-widest text-[#E6CB88] sm:text-sm"
          />
          <AnimatedWords
            as="h2"
            text={WEDDING_CONFIG.sectionTitles.venueHeading}
            delay={0.14}
            stagger={0.05}
            className="mt-2.5 font-display text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-tight text-[#FFFDF9]"
          />
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto my-5"
          >
            <GoldDivider className="mx-auto w-44 opacity-85 sm:w-56" />
          </motion.div>
        </motion.div>

        {/* Venue showcase split card (balanced on desktop, stacked cleanly on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#D5B56E]/35 bg-[#FFFDF9] text-[#2B1E1A] shadow-[0_24px_60px_rgba(0,0,0,0.28)] lg:grid-cols-12"
        >
          {/* Architectural venue photo */}
          <div className="relative min-h-[220px] bg-[#E8DCCB] lg:col-span-6 lg:min-h-full">
            {!venueImgFailed && WEDDING_CONFIG.media.venueImageUrl ? (
              <img
                src={WEDDING_CONFIG.media.venueImageUrl}
                alt={WEDDING_CONFIG.media.venueImageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setVenueImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F3E9DB] to-[#E5D3BA] p-8">
                <MapPin className="h-12 w-12 text-[#6B1D2B]/60" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Address & primary action buttons */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6 lg:p-10">
            <div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#6B1D2B]"
                  aria-hidden="true"
                />
                <div>
                  <AnimatedWords
                    as="h3"
                    text={WEDDING_CONFIG.venue.name}
                    delay={0.08}
                    stagger={0.045}
                    className="font-display text-2xl font-bold leading-snug text-[#4E121D] sm:text-[1.75rem]"
                  />
                  <div className="mt-2 text-sm leading-relaxed text-[#2B1E1A] sm:text-base">
                    <AnimatedWords
                      as="p"
                      text={WEDDING_CONFIG.venue.addressLine1}
                      delay={0.18}
                      stagger={0.04}
                    />
                    <AnimatedWords
                      as="p"
                      text={WEDDING_CONFIG.venue.addressLine2}
                      delay={0.26}
                      stagger={0.045}
                    />
                  </div>
                  <AnimatedWords
                    as="p"
                    text={WEDDING_CONFIG.venue.landmark}
                    delay={0.34}
                    stagger={0.036}
                    className="mt-2 text-xs text-[#6E5852] sm:text-sm"
                  />
                  <AnimatedWords
                    as="p"
                    text={WEDDING_CONFIG.venue.parkingNote}
                    delay={0.42}
                    stagger={0.036}
                    className="mt-3 text-xs font-medium text-[#9C7834] sm:text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Required action buttons with generous mobile touch targets */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col gap-3"
            >
              <a
                href={WEDDING_CONFIG.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#6B1D2B] px-5 py-3 text-sm font-semibold text-[#FFFDF9] shadow-[0_8px_20px_rgba(107,29,43,0.22)] transition-all hover:bg-[#4E121D] active:scale-[0.99] sm:text-base"
              >
                <Navigation className="h-4 w-4 shrink-0 text-[#E6CB88]" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  {WEDDING_CONFIG.actions.mapsButton}
                </span>
              </a>

              <button
                type="button"
                onClick={onOpenMainCalendar}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C9A255] bg-[#FAF6F0] px-4 py-3 text-sm font-semibold text-[#4E121D] transition-colors hover:bg-[#F3ECE2] active:scale-[0.99]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0 text-[#9C7834]" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  {WEDDING_CONFIG.actions.calendarButton}
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Closing Gujarati Family Sign-off */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 flex flex-col items-center border-t border-[#D5B56E]/25 pt-12 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            <ChamundaMaaEmblem size="footer" />
          </motion.div>
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.waitingMessage}
            delay={0.14}
            stagger={0.055}
            className="mt-5 font-display text-lg font-medium text-[#F2DFB4] sm:text-xl"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.label}
            delay={0.26}
            stagger={0.05}
            className="mt-3 text-xs tracking-wider text-[#D5B56E]"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.families}
            delay={0.34}
            stagger={0.06}
            className="mt-1 font-display text-2xl font-bold text-[#FFFDF9] sm:text-3xl"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.contactNote}
            delay={0.44}
            stagger={0.032}
            className="mt-3 text-xs tabular-nums text-[#E8D9C5]/85 sm:text-sm"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.copyright}
            delay={0.54}
            stagger={0.03}
            className="mt-8 text-xs text-[#E8D9C5]/60"
          />
        </motion.div>
      </div>
    </footer>
  );
}
