import React, { useCallback, useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { WEDDING_CONFIG, type WeddingEvent } from './config/weddingConfig';
import { type CalendarEventPayload } from './utils/calendar';
import { ScrollRibbonAndRing } from './components/ScrollRibbonAndRing';
import { HeroSection } from './components/HeroSection';
import { CoupleRevealSection } from './components/CoupleRevealSection';
import { WeddingTimeline } from './components/WeddingTimeline';
import { VenueFooter } from './components/VenueFooter';
import { CalendarModal } from './components/CalendarModal';
import { OpeningRibbonReveal } from './components/OpeningRibbonReveal';
import { GuestAdminPage } from './components/GuestAdminPage';
import { FloatingMusicButton } from './components/FloatingMusicButton';
import { FallingWeddingPetals } from './components/RoyalPalaceDecor';
import { parseInviteParams, type InviteParams } from './utils/guestInvite';
import { weddingMusic } from './utils/weddingMusic';

function resetScrollToTop() {
  if (typeof window === 'undefined') return;
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  } catch {
    window.scrollTo(0, 0);
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function App() {
  const [inviteParams, setInviteParams] = useState<InviteParams>(() => parseInviteParams());
  const [isDoorOpening, setIsDoorOpening] = useState(false);
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isStandalone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  });
  const [calendarSelection, setCalendarSelection] = useState<{
    payload: CalendarEventPayload;
    filename: string;
  } | null>(null);

  // Gracefully pause/resume audio when tab switches background/foreground
  useEffect(() => {
    const handleVisibility = () => {
      weddingMusic.handleVisibilityChange(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      weddingMusic.stop();
    };
  }, []);

  const handleStartMusic = useCallback(() => {
    const started = weddingMusic.start();
    if (started) setIsMusicPlaying(true);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      weddingMusic.setMuted(true);
      setIsMusicPlaying(false);
    } else {
      const started = weddingMusic.start();
      if (started) {
        weddingMusic.setMuted(false);
        setIsMusicPlaying(true);
      }
    }
  }, [isMusicPlaying]);

  // Sync URL query params on browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setInviteParams(parseInviteParams());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenAdmin = useCallback(() => {
    if (typeof window === 'undefined') return;
    weddingMusic.stop();
    setIsMusicPlaying(false);
    const url = new URL(window.location.href);
    url.search = '?admin=true';
    window.history.pushState({}, '', url.toString());
    setInviteParams(parseInviteParams());
    resetScrollToTop();
  }, []);

  const handleExitAdmin = useCallback(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.search = '';
    window.history.pushState({}, '', url.toString());
    setInviteParams(parseInviteParams());
    setIsDoorOpening(false);
    setIsInvitationOpened(false);
    resetScrollToTop();
  }, []);

  // Disable browser scroll restoration and start cleanly from the very top on every load/refresh
  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    resetScrollToTop();
  }, []);

  const handleOpeningStart = useCallback(() => {
    setIsDoorOpening(true);
  }, []);

  const handleInvitationOpened = useCallback(() => {
    resetScrollToTop();
    setIsDoorOpening(true);
    setIsInvitationOpened(true);
    window.requestAnimationFrame(() => {
      resetScrollToTop();
    });
  }, []);

  const handleOpenMainCalendar = () => {
    setCalendarSelection({
      payload: {
        title: WEDDING_CONFIG.calendarMain.title,
        description: WEDDING_CONFIG.calendarMain.description,
        location: WEDDING_CONFIG.calendarMain.location,
        startISO: WEDDING_CONFIG.calendarMain.startISO,
        endISO: WEDDING_CONFIG.calendarMain.endISO,
      },
      filename: 'gaurang-priya-shubh-lagna.ics',
    });
  };

  const handleSelectEventForCalendar = (event: WeddingEvent) => {
    setCalendarSelection({
      payload: {
        title: `${event.title} — ${WEDDING_CONFIG.couple.groomFirstName} ${WEDDING_CONFIG.couple.connector} ${WEDDING_CONFIG.couple.brideFirstName}`,
        description: [event.subtitle, event.attireNote, event.mapsUrl ? `લોકેશન: ${event.mapsUrl}` : '']
          .filter(Boolean)
          .join('. '),
        location: `${event.venue}, ${event.address}`,
        startISO: event.startISO,
        endISO: event.endISO,
      },
      filename: `gaurang-priya-${event.id}.ics`,
    });
  };

  if (inviteParams.isAdmin) {
    return (
      <MotionConfig reducedMotion="user">
        <GuestAdminPage onExitAdmin={handleExitAdmin} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="royal-mandala-bg relative min-h-[100dvh] w-full overflow-x-clip bg-[#DDE0E4] text-[#471419]">
        {/* Royal opening ribbon reveal overlay shown on initial load */}
        {!isInvitationOpened && (
          <OpeningRibbonReveal
            onOpened={handleInvitationOpened}
            onOpeningStart={handleOpeningStart}
            showAdminTrigger={!inviteParams.isSharedGuestView && !isStandalone}
            onOpenAdmin={handleOpenAdmin}
            onStartMusic={handleStartMusic}
          />
        )}

        {/* Elegant royal-gold floating music mute/unmute button */}
        {isInvitationOpened && (
          <>
            <FallingWeddingPetals />
            <FloatingMusicButton isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
          </>
        )}

        {/* Clean floating wedding ring tucked on the right edge */}
        <ScrollRibbonAndRing />

        {/* Smooth GPU emergence of main page behind the parting doors (scale 0.96 -> 1, opacity 0 -> 1) */}
        <motion.div
          initial={false}
          animate={
            isDoorOpening || isInvitationOpened
              ? { scale: 1, opacity: 1 }
              : { scale: 0.96, opacity: 0 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className={isInvitationOpened ? 'origin-top' : 'origin-top will-change-[transform,opacity]'}
        >
          {/* 1. Opening Hero Section (શરૂઆતનો ભાગ) */}
          <HeroSection
            isRevealed={isInvitationOpened}
            guestName={inviteParams.guestName}
          />

          {/* 2. Playful Couple Reveal Section (વર-વધૂ પરિચય) */}
          <CoupleRevealSection />

          {/* 3. Wedding Itinerary / Vertical Timeline (લગ્નના શુભ પ્રસંગો) */}
          <WeddingTimeline
            onSelectEventForCalendar={handleSelectEventForCalendar}
            bhojanNote={inviteParams.bhojanNote}
          />

          {/* 4. Venue & Action Footer (સ્થળ અને બટન્સ) */}
          <VenueFooter onOpenMainCalendar={handleOpenMainCalendar} />
        </motion.div>

        {/* Calendar Save Sheet (Google Calendar + .ics Download) */}
        <CalendarModal
          event={calendarSelection?.payload ?? null}
          filename={calendarSelection?.filename ?? 'wedding-invite.ics'}
          onClose={() => setCalendarSelection(null)}
        />
      </main>
    </MotionConfig>
  );
}
