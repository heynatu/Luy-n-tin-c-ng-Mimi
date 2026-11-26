import React from 'react';

export type MouseActionMode = 'move' | 'left' | 'double' | 'right' | 'drag';

interface MouseVisualProps {
  mode: MouseActionMode;
  className?: string;
}

const MODE_LABELS: Record<MouseActionMode, { title: string; tip: string }> = {
  move: { title: 'Di chuyển chuột', tip: 'Trượt nhẹ chuột để đưa mũi tên tới mục tiêu' },
  left: { title: 'Nháy nút trái (1 lần)', tip: 'Ngón trỏ bấm nhẹ 1 lần vào nút trái' },
  double: { title: 'Nháy đúp (2 lần nhanh)', tip: 'Ngón trỏ bấm nhanh 2 lần liên tiếp nút trái' },
  right: { title: 'Nháy nút phải (1 lần)', tip: 'Ngón giữa bấm 1 lần vào nút phải' },
  drag: { title: 'Giữ nút trái & Kéo thả', tip: 'Nhấn giữ nút trái, di chuyển đến đích rồi thả tay' },
};

/**
 * Interactive SVG computer mouse that automatically illuminates the exact button/gesture
 * needed for the current Grade 3 Mouse Practice level.
 */
export const MouseVisual: React.FC<MouseVisualProps> = ({ mode, className = '' }) => {
  const leftLit = mode === 'left' || mode === 'double' || mode === 'drag';
  const rightLit = mode === 'right';
  const info = MODE_LABELS[mode];

  return (
    <div
      className={`flex items-center gap-4 rounded-3xl border-2 border-sky-200 bg-white p-4 shadow-sm ${className}`}
      data-testid="mouse-visual-guide"
    >
      <svg
        width="76"
        height="96"
        viewBox="0 0 90 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        role="img"
        aria-label={`Minh họa thao tác chuột: ${info.title}`}
      >
        {/* Cable */}
        <path d="M45 14 C45 4, 58 2, 62 6" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />

        {/* Move arrows when mode is move or drag */}
        {(mode === 'move' || mode === 'drag') && (
          <g stroke="#0EA5E9" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 62 L14 56 M8 62 L14 68 M8 62 L19 62" />
            <path d="M82 62 L76 56 M82 62 L76 68 M82 62 L71 62" />
          </g>
        )}

        {/* Mouse Outer Body */}
        <rect x="21" y="14" width="48" height="84" rx="24" fill="#F8FAFC" stroke="#334155" strokeWidth="3" />

        {/* Left Button */}
        <path
          d="M45 15.5 L45 50 L22.5 50 L22.5 38 C22.5 25 32.5 15.5 45 15.5 Z"
          fill={leftLit ? (mode === 'drag' ? '#F59E0B' : '#0EA5E9') : '#E2E8F0'}
          className={leftLit ? 'animate-pulse' : ''}
        />

        {/* Right Button */}
        <path
          d="M45 15.5 C57.5 15.5 67.5 25 67.5 38 L67.5 50 L45 50 L45 15.5 Z"
          fill={rightLit ? '#EC4899' : '#E2E8F0'}
          className={rightLit ? 'animate-pulse' : ''}
        />

        {/* Divider lines */}
        <line x1="45" y1="15" x2="45" y2="50" stroke="#334155" strokeWidth="2.5" />
        <line x1="22" y1="50" x2="68" y2="50" stroke="#334155" strokeWidth="2.5" />

        {/* Scroll Wheel */}
        <rect x="41" y="26" width="8" height="16" rx="4" fill="#475569" />

        {/* Double click x2 badge inside SVG */}
        {mode === 'double' && (
          <g>
            <circle cx="26" cy="24" r="11" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
            <text x="26" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
              x2
            </text>
          </g>
        )}

        {/* Right click indicator */}
        {mode === 'right' && (
          <circle cx="57" cy="34" r="5" fill="#FFFFFF" opacity="0.85" />
        )}
      </svg>

      <div className="min-w-0">
        <p className="text-xs font-bold text-sky-700">Mô hình chuột</p>
        <p className="text-sm font-extrabold text-slate-900">{info.title}</p>
        <p className="mt-1 text-xs font-medium leading-snug text-slate-600">{info.tip}</p>
      </div>
    </div>
  );
};
