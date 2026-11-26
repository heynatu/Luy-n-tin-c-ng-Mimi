import React from 'react';
import type { BadgeDefinition } from '../../types/curriculum';

export const MonitorSvg: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <rect x="8" y="12" width="64" height="44" rx="6" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />
    <rect x="14" y="18" width="52" height="32" rx="3" fill="#E0F2FE" />
    <path d="M22 40 L33 30 L42 37 L51 27 L58 40 Z" fill="#0EA5E9" opacity="0.55" />
    <rect x="34" y="56" width="12" height="9" fill="#64748B" />
    <rect x="24" y="64" width="32" height="6" rx="3" fill="#475569" />
  </svg>
);

export const CpuCaseSvg: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <rect x="20" y="10" width="40" height="60" rx="6" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
    <rect x="26" y="17" width="28" height="7" rx="2" fill="#64748B" />
    <rect x="26" y="28" width="28" height="7" rx="2" fill="#94A3B8" />
    <circle cx="40" cy="48" r="6" fill="#10B981" stroke="#065F46" strokeWidth="2" />
    <rect x="28" y="60" width="24" height="3" rx="1.5" fill="#64748B" />
  </svg>
);

export const KeyboardIconSvg: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <rect x="6" y="24" width="68" height="34" rx="7" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
    {[14, 24, 34, 44, 54, 62].map((x) => (
      <rect key={`r1-${x}`} x={x} y="31" width="6" height="6" rx="1.5" fill="#F59E0B" />
    ))}
    {[16, 26, 36, 46, 56].map((x) => (
      <rect key={`r2-${x}`} x={x} y="40" width="6" height="6" rx="1.5" fill="#F59E0B" />
    ))}
    <rect x="24" y="49" width="32" height="5" rx="2" fill="#D97706" />
  </svg>
);

export const MouseIconSvg: React.FC<{ size?: number }> = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <path d="M40 16 C40 9, 49 8, 53 11" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
    <rect x="24" y="16" width="32" height="52" rx="16" fill="#FCE7F3" stroke="#DB2777" strokeWidth="3" />
    <line x1="40" y1="16" x2="40" y2="39" stroke="#DB2777" strokeWidth="2.5" />
    <line x1="25" y1="39" x2="55" y2="39" stroke="#DB2777" strokeWidth="2.5" />
    <rect x="37.5" y="24" width="5" height="9" rx="2.5" fill="#DB2777" />
  </svg>
);

export const RocketSvg: React.FC<{ size?: number; flying?: boolean }> = ({
  size = 76,
  flying = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 96 64" fill="none" aria-hidden="true">
    {/* Flame */}
    <path
      d={flying ? 'M6 32 L24 23 L19 32 L24 41 Z' : 'M14 32 L24 26 L21 32 L24 38 Z'}
      fill="#F97316"
      className={flying ? 'animate-pulse' : ''}
    />
    <path d="M14 32 L24 28 L24 36 Z" fill="#FDE047" />
    {/* Fins */}
    <path d="M26 20 L18 10 L38 18 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
    <path d="M26 44 L18 54 L38 46 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
    {/* Body */}
    <path
      d="M24 20 H60 C72 20 84 26 90 32 C84 38 72 44 60 44 H24 Z"
      fill="#F8FAFC"
      stroke="#1E293B"
      strokeWidth="3"
    />
    {/* Nose cone */}
    <path d="M68 22 C76 24 84 28 88 32 C84 36 76 40 68 42 Z" fill="#EF4444" />
    {/* Window */}
    <circle cx="52" cy="32" r="7.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
    <circle cx="54" cy="30" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const TreasureChestSvg: React.FC<{ open: boolean; size?: number }> = ({
  open,
  size = 76,
}) => (
  <svg width={size} height={size} viewBox="0 0 88 80" fill="none" aria-hidden="true">
    {open && (
      <g>
        <circle cx="34" cy="24" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        <circle cx="46" cy="20" r="7" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        <circle cx="56" cy="25" r="6" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        <path d="M44 6 L46 11 L51 12 L47 15 L48 20 L44 17 L40 20 L41 15 L37 12 L42 11 Z" fill="#F59E0B" />
      </g>
    )}
    {/* Lid */}
    <path
      d={
        open
          ? 'M14 28 C14 14 74 14 74 28 L74 36 L14 36 Z'
          : 'M14 38 C14 22 74 22 74 38 L74 44 L14 44 Z'
      }
      fill="#B45309"
      stroke="#78350F"
      strokeWidth="3"
    />
    {/* Chest Base */}
    <rect x="14" y="42" width="60" height="28" rx="5" fill="#D97706" stroke="#78350F" strokeWidth="3" />
    <rect x="14" y="42" width="60" height="7" fill="#F59E0B" />
    {/* Lock */}
    <rect x="38" y="40" width="12" height="14" rx="3" fill="#FDE047" stroke="#92400E" strokeWidth="2.5" />
    <circle cx="44" cy="47" r="2.2" fill="#78350F" />
  </svg>
);

export const EggChickSvg: React.FC<{ hatched: boolean; size?: number }> = ({
  hatched,
  size = 76,
}) => (
  <svg width={size} height={size} viewBox="0 0 80 84" fill="none" aria-hidden="true">
    {hatched ? (
      <g>
        {/* Cute yellow chick */}
        <circle cx="40" cy="36" r="19" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
        <circle cx="33" cy="33" r="3" fill="#1E293B" />
        <circle cx="47" cy="33" r="3" fill="#1E293B" />
        <path d="M36 39 L44 39 L40 44 Z" fill="#F97316" />
        {/* Cracked bottom shell */}
        <path
          d="M18 48 L26 54 L34 47 L42 54 L50 47 L58 53 L62 48 C62 66 52 74 40 74 C28 74 18 66 18 48 Z"
          fill="#FEF9C3"
          stroke="#A16207"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>
    ) : (
      <g>
        <path
          d="M40 12 C56 12 64 36 64 52 C64 66 54 74 40 74 C26 74 16 66 16 52 C16 36 24 12 40 12 Z"
          fill="#FEF3C7"
          stroke="#B45309"
          strokeWidth="3"
        />
        <circle cx="31" cy="38" r="4" fill="#FCD34D" />
        <circle cx="49" cy="48" r="5" fill="#FCD34D" />
        <circle cx="34" cy="58" r="3.5" fill="#FCD34D" />
      </g>
    )}
  </svg>
);

export const CutePetSvg: React.FC<{
  shirtColor: string;
  hasCrown: boolean;
  fedCount: number;
  size?: number;
}> = ({ shirtColor, hasCrown, fedCount, size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 140 140" fill="none" aria-hidden="true">
    {/* Crown */}
    {hasCrown && (
      <path
        d="M48 34 L54 16 L65 26 L70 12 L75 26 L86 16 L92 34 Z"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    )}
    {/* Cat Ears */}
    <path d="M40 48 L36 26 L56 38 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
    <path d="M100 48 L104 26 L84 38 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
    {/* Head */}
    <circle cx="70" cy="60" r="28" fill="#FED7AA" stroke="#9A3412" strokeWidth="3" />
    {/* Eyes */}
    <circle cx="59" cy="56" r="4" fill="#1E293B" />
    <circle cx="81" cy="56" r="4" fill="#1E293B" />
    <circle cx="60.5" cy="54.5" r="1.4" fill="#FFFFFF" />
    <circle cx="82.5" cy="54.5" r="1.4" fill="#FFFFFF" />
    {/* Nose & Smile */}
    <path d="M67 63 L73 63 L70 67 Z" fill="#FB7185" />
    <path d="M62 71 Q70 77 78 71" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    {/* Shirt / Body */}
    <path
      d="M42 94 C42 84 98 84 98 94 L104 126 C104 130 96 132 70 132 C44 132 36 130 36 126 Z"
      fill={shirtColor}
      stroke="#1E293B"
      strokeWidth="3"
    />
    {/* Heart when fed */}
    {fedCount > 0 && (
      <path
        d="M78 106 C78 102, 72 100, 70 104 C68 100, 62 102, 62 106 C62 111, 70 116, 70 116 C70 116, 78 111, 78 106 Z"
        fill="#FFFFFF"
      />
    )}
  </svg>
);

export const BadgeMedalSvg: React.FC<{
  iconKey: BadgeDefinition['iconKey'];
  accentColor: string;
  unlocked: boolean;
  size?: number;
}> = ({ iconKey, accentColor, unlocked, size = 76 }) => {
  const fill = unlocked ? accentColor : '#CBD5E1';
  const ring = unlocked ? '#FDE047' : '#94A3B8';

  return (
    <svg width={size} height={size} viewBox="0 0 84 84" fill="none" aria-hidden="true">
      {/* Ribbons */}
      <path d="M28 56 L22 78 L34 72 L40 78 L42 58" fill={unlocked ? '#F59E0B' : '#CBD5E1'} />
      <path d="M56 56 L62 78 L50 72 L44 78 L42 58" fill={unlocked ? '#D97706' : '#94A3B8'} />
      {/* Medal Outer Ring */}
      <circle cx="42" cy="38" r="28" fill={ring} stroke={unlocked ? '#B45309' : '#64748B'} strokeWidth="3" />
      <circle cx="42" cy="38" r="22" fill={fill} />

      {/* Center Glyph */}
      {iconKey === 'mouse' && (
        <rect x="35" y="26" width="14" height="24" rx="7" fill="#FFFFFF" />
      )}
      {iconKey === 'keyboard' && (
        <rect x="28" y="31" width="28" height="14" rx="3" fill="#FFFFFF" />
      )}
      {iconKey === 'vietnamese' && (
        <text x="42" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          Ă
        </text>
      )}
      {iconKey === 'folder' && (
        <path d="M29 31 H38 L41 34 H55 V47 H29 Z" fill="#FFFFFF" />
      )}
      {iconKey === 'shield' && (
        <path d="M42 24 L54 29 V39 C54 46 48 50 42 53 C36 50 30 46 30 39 V29 Z" fill="#FFFFFF" />
      )}
      {iconKey === 'editor' && (
        <text x="42" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          B
        </text>
      )}
      {iconKey === 'robot' && (
        <g fill="#FFFFFF">
          <rect x="32" y="30" width="20" height="16" rx="4" />
          <circle cx="38" cy="38" r="2.2" fill={fill} />
          <circle cx="46" cy="38" r="2.2" fill={fill} />
        </g>
      )}
      {iconKey === 'rocket' && (
        <path d="M42 24 C48 28 50 36 50 44 L42 50 L34 44 C34 36 36 28 42 24 Z" fill="#FFFFFF" />
      )}
    </svg>
  );
};
