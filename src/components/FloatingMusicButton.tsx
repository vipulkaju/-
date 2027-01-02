import React from 'react';
import { motion } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

interface FloatingMusicButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function FloatingMusicButton({ isPlaying, onToggle }: FloatingMusicButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-[70] sm:top-5 sm:right-5"
    >
      {/* Soft pulsing golden halo when music is actively playing */}
      {isPlaying && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#D5B56E]/55 will-change-[transform,opacity]"
        />
      )}

      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
        className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-[0_6px_20px_rgba(78,18,29,0.22)] transition-transform duration-200 ease-out active:scale-95 ${
          isPlaying
            ? 'border-[#E6CB88] bg-gradient-to-br from-[#6B1D2B] to-[#4E121D] text-[#F7DF9E] shadow-[0_6px_22px_rgba(182,141,64,0.42)]'
            : 'border-[#C9A255]/75 bg-[#FFFDF9]/95 text-[#6B1D2B]/80 hover:bg-[#FAF2E2]'
        }`}
      >
        {isPlaying ? (
          <motion.span
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center will-change-transform"
          >
            <Music className="h-[18px] w-[18px]" aria-hidden="true" />
          </motion.span>
        ) : (
          <VolumeX className="h-[18px] w-[18px]" aria-hidden="true" />
        )}
      </button>
    </motion.div>
  );
}
