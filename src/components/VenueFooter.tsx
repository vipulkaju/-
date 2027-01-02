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
      className="royal-mandala-bg relative z-30 mt-8 w-full overflow-hidden bg-[#DDE0E4] text-[#471419]"
    >
      {/* Soft cool silver readability glow over silver embroidered flowers */}
      <div aria-hidden="true" className="royal-cover-glow pointer-events-none absolute inset-0" />
      {/* Top ornamental shimmering silver hairline edge */}
      <div
        aria-hidden="true"
        className="relative z-10 h-1 w-full bg-gradient-to-r from-[#DDE0E4] via-[#A9B2BE] to-[#DDE0E4]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20 lg:px-12">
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
            shimmer="foil-sub"
            delay={0.04}
            stagger={0.05}
            className="text-xs font-bold tracking-widest sm:text-sm"
          />
          <AnimatedWords
            as="h2"
            text={WEDDING_CONFIG.sectionTitles.venueHeading}
            shimmer="foil"
            delay={0.14}
            stagger={0.05}
            className="mt-2.5 font-display text-[clamp(1.9rem,5vw,2.9rem)] font-extrabold leading-tight"
          />
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto my-5"
          >
            <GoldDivider className="mx-auto w-44 opacity-95 sm:w-56" />
          </motion.div>
        </motion.div>

        {/* Venue showcase split card (balanced on desktop, stacked cleanly on mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="royal-card-3d royal-mandala-bg mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#B2B9C4]/90 bg-[#DDE0E4] text-[#471419] lg:grid-cols-12"
        >
          {/* Architectural venue photo */}
          <div className="relative min-h-[220px] bg-[#CFD4DA] lg:col-span-6 lg:min-h-full">
            {!venueImgFailed && WEDDING_CONFIG.media.venueImageUrl ? (
              <img
                src={WEDDING_CONFIG.media.venueImageUrl}
                alt={WEDDING_CONFIG.media.venueImageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setVenueImgFailed(true)}
                className="royal-ken-burns h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#E2E5EA] to-[#CBD0D8] p-8">
                <MapPin className="h-12 w-12 text-[#7A0B14]/70" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Address & primary action buttons */}
          <div className="relative flex flex-col justify-between p-6 [contain:layout_style_paint] sm:p-9 lg:col-span-6 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#E8EBEE]/72" />
            <div aria-hidden="true" className="royal-cover-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#5A3B0A]"
                  aria-hidden="true"
                />
                <div>
                  <AnimatedWords
                    as="h3"
                    text={WEDDING_CONFIG.venue.name}
                    shimmer="foil"
                    delay={0.08}
                    stagger={0.045}
                    className="font-display text-2xl font-extrabold leading-snug sm:text-[1.75rem]"
                  />
                  <div className="mt-2 text-sm font-medium leading-relaxed sm:text-base">
                    <AnimatedWords
                      as="p"
                      text={WEDDING_CONFIG.venue.addressLine1}
                      shimmer="foil-body"
                      delay={0.18}
                      stagger={0.04}
                    />
                    <AnimatedWords
                      as="p"
                      text={WEDDING_CONFIG.venue.addressLine2}
                      shimmer="foil-body"
                      delay={0.26}
                      stagger={0.045}
                    />
                  </div>
                  <AnimatedWords
                    as="p"
                    text={WEDDING_CONFIG.venue.landmark}
                    shimmer="foil-body"
                    delay={0.34}
                    stagger={0.036}
                    className="mt-2 text-xs font-medium sm:text-sm"
                  />
                  <AnimatedWords
                    as="p"
                    text={WEDDING_CONFIG.venue.parkingNote}
                    shimmer="foil-body"
                    delay={0.42}
                    stagger={0.036}
                    className="mt-3 text-xs font-semibold sm:text-sm"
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
              className="relative z-10 mt-8 flex flex-col gap-3"
            >
              <a
                href={WEDDING_CONFIG.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#5C3D0A] via-[#7A5311] to-[#5C3D0A] px-5 py-3 text-sm font-bold shadow-[0_8px_20px_rgba(92,58,10,0.28)] transition-all hover:brightness-110 active:scale-[0.99] sm:text-base"
              >
                <Navigation className="h-4 w-4 shrink-0 text-[#F7DF9E]" aria-hidden="true" />
                <span className="gold-foil-3d-light whitespace-nowrap">
                  {WEDDING_CONFIG.actions.mapsButton}
                </span>
              </a>

              <button
                type="button"
                onClick={onOpenMainCalendar}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#ACB4BF] bg-[#E5E8EC]/88 px-4 py-3 text-sm font-bold transition-colors hover:bg-[#D5DAE1] active:scale-[0.99]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0 text-[#6B470B]" aria-hidden="true" />
                <span className="gold-foil-3d-body whitespace-nowrap">
                  {WEDDING_CONFIG.actions.calendarButton}
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Full-bleed Rich Royal Red (#7A0B14 / #8B0000) Closing Family Sign-off matching the cover page */}
      <div className="royal-dark-cover-bg relative z-10 w-full overflow-hidden border-t-2 border-[#E5BD60]/75 px-5 pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] text-center sm:px-8 sm:pt-16 sm:pb-[max(4.25rem,env(safe-area-inset-bottom))]">
        {/* Delicate silver embroidered floral motif blended over rich royal red */}
        <div
          aria-hidden="true"
          className="royal-silver-zari-overlay pointer-events-none absolute inset-0"
        />
        {/* Warm rich red radial highlight behind Chamunda Maa & golden family typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(176,18,28,0.32)_0%,rgba(130,10,18,0.16)_55%,rgba(74,4,10,0.42)_100%)]"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center"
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
            shimmer="foil-cover-sub"
            delay={0.14}
            stagger={0.055}
            className="mt-5 font-display text-lg font-bold sm:text-xl"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.label}
            shimmer="foil-cover-body"
            delay={0.26}
            stagger={0.05}
            className="mt-3 text-xs font-semibold tracking-wider"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.families}
            shimmer="foil-cover"
            delay={0.34}
            stagger={0.06}
            className="mt-1 font-display text-2xl font-extrabold sm:text-3xl"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.contactNote}
            shimmer="foil-cover-body"
            delay={0.44}
            stagger={0.032}
            className="mt-3 text-xs font-semibold tabular-nums sm:text-sm"
          />
          <AnimatedWords
            as="p"
            text={WEDDING_CONFIG.hosts.copyright}
            shimmer="foil-cover-body"
            delay={0.54}
            stagger={0.03}
            className="mt-8 text-xs font-medium opacity-90"
          />
        </motion.div>
      </div>
    </footer>
  );
}
