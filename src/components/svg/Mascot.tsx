import React from 'react';
import type { MascotMood } from '../../types/curriculum';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

/**
 * Cú Mèo Bíp — Cute internal SVG owl mascot with expressive moods (zero external image links)
 */
export const Mascot: React.FC<MascotProps> = ({ mood = 'happy', size = 84, className = '' }) => {
  const isCheering = mood === 'cheering';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Cú Mèo Bíp"
    >
      {/* Subtle drop shadow */}
      <ellipse cx="60" cy="111" rx="32" ry="6" fill="#CBD5E1" opacity="0.5" />

      {/* Left & Right Wings */}
      <path
        d={isCheering ? 'M22 60 C6 42, 10 26, 26 38 C32 45, 32 62, 26 74 Z' : 'M24 58 C12 66, 14 86, 28 88 C32 78, 32 66, 24 58 Z'}
        fill="#0284C7"
        stroke="#0369A1"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d={isCheering ? 'M98 60 C114 42, 110 26, 94 38 C88 45, 88 62, 94 74 Z' : 'M96 58 C108 66, 106 86, 92 88 C88 78, 88 66, 96 58 Z'}
        fill="#0284C7"
        stroke="#0369A1"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Ear tufts */}
      <path d="M32 30 L24 14 L44 24 Z" fill="#0369A1" />
      <path d="M88 30 L96 14 L76 24 Z" fill="#0369A1" />

      {/* Main Round Body */}
      <rect x="24" y="22" width="72" height="80" rx="36" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3.5" />

      {/* Soft cream belly */}
      <ellipse cx="60" cy="78" rx="24" ry="20" fill="#FEF3C7" />
      {/* Belly feather accents */}
      <path d="M49 74 Q53 78 57 74" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M63 74 Q67 78 71 74" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M56 83 Q60 87 64 83" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

      {/* Big Owl Eye Discs */}
      <circle cx="45" cy="49" r="15" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />
      <circle cx="75" cy="49" r="15" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />

      {/* Pupils / Eye expressions */}
      {isCheering ? (
        <>
          <path d="M38 50 Q45 41 52 50" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M68 50 Q75 41 82 50" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx={isThinking ? 47 : 45} cy={isThinking ? 47 : 49} r="6.5" fill="#0F172A" />
          <circle cx={isThinking ? 77 : 75} cy={isThinking ? 47 : 49} r="6.5" fill="#0F172A" />
          <circle cx={isThinking ? 49 : 47.5} cy={isThinking ? 44.5 : 46.5} r="2.3" fill="#FFFFFF" />
          <circle cx={isThinking ? 79 : 77.5} cy={isThinking ? 44.5 : 46.5} r="2.3" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="34" cy="60" rx="5" ry="3" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="86" cy="60" rx="5" ry="3" fill="#FDA4AF" opacity="0.85" />

      {/* Cute Beak */}
      <path d="M54 57 L66 57 L60 66 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />

      {/* Encouraging heart or cheering star */}
      {isCheering && (
        <path
          d="M60 6 L62.8 11.5 L69 12.3 L64.5 16.5 L65.6 22.5 L60 19.6 L54.4 22.5 L55.5 16.5 L51 12.3 L57.2 11.5 Z"
          fill="#FBBF24"
          stroke="#D97706"
          strokeWidth="1.5"
        />
      )}
      {isEncouraging && (
        <path
          d="M104 28 C104 24, 98 22, 96 26 C94 22, 88 24, 88 28 C88 33, 96 38, 96 38 C96 38, 104 33, 104 28 Z"
          fill="#FB7185"
        />
      )}

      {/* Feet */}
      <path d="M46 101 L43 108 M49 101 L49 108 M52 101 L55 108" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M68 101 L65 108 M71 101 L71 108 M74 101 L77 108" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
};

interface MascotGuideProps {
  message: string;
  mood?: MascotMood;
  title?: string;
  compact?: boolean;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({
  message,
  mood = 'happy',
  title = 'Cú Mèo Bíp hướng dẫn',
  compact = false,
}) => {
  const toneClass =
    mood === 'cheering'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : mood === 'encouraging'
      ? 'bg-amber-50 border-amber-200 text-amber-950'
      : 'bg-sky-50 border-sky-200 text-slate-800';

  return (
    <div className={`flex items-center gap-4 rounded-3xl border-2 p-4 ${toneClass}`}>
      <div className="shrink-0">
        <Mascot mood={mood} size={compact ? 58 : 72} className="animate-float-slow" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold tracking-wide text-sky-700">{title}</p>
        <p className={`${compact ? 'text-sm' : 'text-base'} mt-0.5 font-semibold leading-relaxed`}>
          {message}
        </p>
      </div>
    </div>
  );
};
