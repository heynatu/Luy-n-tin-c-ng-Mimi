import React from 'react';
import type { FingerId } from '../../types/curriculum';
import { FINGER_SPECS } from '../../utils/keyboardMap';

interface HandsVisualProps {
  activeFingers: FingerId[];
  className?: string;
}

interface FingerShape {
  id: FingerId;
  x: number;
  y: number;
  w: number;
  h: number;
  rx: number;
  rotate?: number;
  label: string;
}

const LEFT_HAND_FINGERS: FingerShape[] = [
  { id: 'left-pinky', x: 24, y: 44, w: 20, h: 58, rx: 10, label: 'Út' },
  { id: 'left-ring', x: 48, y: 24, w: 22, h: 74, rx: 11, label: 'Áp' },
  { id: 'left-middle', x: 74, y: 14, w: 23, h: 82, rx: 11.5, label: 'Giữa' },
  { id: 'left-index', x: 101, y: 24, w: 23, h: 74, rx: 11.5, label: 'Trỏ' },
  { id: 'thumbs', x: 130, y: 74, w: 24, h: 50, rx: 12, rotate: 32, label: 'Cái' },
];

const RIGHT_HAND_FINGERS: FingerShape[] = [
  { id: 'thumbs', x: 246, y: 74, w: 24, h: 50, rx: 12, rotate: -32, label: 'Cái' },
  { id: 'right-index', x: 276, y: 24, w: 23, h: 74, rx: 11.5, label: 'Trỏ' },
  { id: 'right-middle', x: 303, y: 14, w: 23, h: 82, rx: 11.5, label: 'Giữa' },
  { id: 'right-ring', x: 330, y: 24, w: 22, h: 74, rx: 11, label: 'Áp' },
  { id: 'right-pinky', x: 356, y: 44, w: 20, h: 58, rx: 10, label: 'Út' },
];

/**
 * 10-finger SVG hands synced 100% with the scientific QWERTY color map.
 * Pulses the active finger(s) corresponding to the current target key.
 */
export const HandsVisual: React.FC<HandsVisualProps> = ({ activeFingers, className = '' }) => {
  const renderFinger = (f: FingerShape, idx: number) => {
    const spec = FINGER_SPECS[f.id];
    const isActive = activeFingers.includes(f.id);
    const cx = f.x + f.w / 2;
    const cy = f.y + f.h / 2;
    const transform = f.rotate ? `rotate(${f.rotate} ${cx} ${cy})` : undefined;

    return (
      <g key={`${f.id}-${idx}`} transform={transform}>
        {isActive && (
          <rect
            x={f.x - 4}
            y={f.y - 4}
            width={f.w + 8}
            height={f.h + 8}
            rx={f.rx + 3}
            fill={spec.strokeHex}
            opacity="0.3"
            className="animate-pulse"
          />
        )}
        <rect
          x={f.x}
          y={f.y}
          width={f.w}
          height={f.h}
          rx={f.rx}
          fill={isActive ? spec.strokeHex : spec.fillHex}
          stroke={spec.strokeHex}
          strokeWidth={isActive ? 3.5 : 2}
        />
        {/* Fingernail highlight */}
        <rect
          x={f.x + 4}
          y={f.y + 5}
          width={f.w - 8}
          height={10}
          rx={4}
          fill="#FFFFFF"
          opacity={isActive ? 0.55 : 0.45}
        />
        {/* Finger short label */}
        <text
          x={cx}
          y={f.y + f.h - 10}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill={isActive ? '#FFFFFF' : '#0F172A'}
        >
          {f.label}
        </text>
      </g>
    );
  };

  return (
    <div className={`flex flex-col items-center ${className}`} data-testid="hands-visual">
      <svg
        viewBox="0 0 400 150"
        className="w-full max-w-[320px] h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Minh họa vị trí đặt 10 ngón tay trên bàn phím"
      >
        {/* Left Palm */}
        <rect x="26" y="86" width="102" height="54" rx="22" fill="#FFF7ED" stroke="#CBD5E1" strokeWidth="2.5" />
        <text x="77" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
          Tay trái
        </text>

        {/* Right Palm */}
        <rect x="272" y="86" width="102" height="54" rx="22" fill="#FFF7ED" stroke="#CBD5E1" strokeWidth="2.5" />
        <text x="323" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">
          Tay phải
        </text>

        {LEFT_HAND_FINGERS.map(renderFinger)}
        {RIGHT_HAND_FINGERS.map(renderFinger)}
      </svg>

      {/* Active finger text legend (no hue-only signaling) */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-600">
        {activeFingers.length > 0 ? (
          <span>
            Ngón cần dùng:{' '}
            <strong className="text-slate-900">
              {activeFingers.map((id) => FINGER_SPECS[id].labelVi).join(' + ')}
            </strong>
          </span>
        ) : (
          <span>Đặt hai ngón trỏ nhẹ nhàng lên 2 phím có gai F và J</span>
        )}
      </div>
    </div>
  );
};
