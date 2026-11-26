import React from 'react';
import { FINGER_SPECS, KEYBOARD_ROWS } from '../../utils/keyboardMap';

interface VirtualKeyboardProps {
  activeKeyIds: string[];
  wrongKeyId?: string | null;
  onVirtualKeyClick?: (keyId: string) => void;
}

/**
 * Full QWERTY Virtual Keyboard synced 100% with the 10-finger color map.
 * Marks tactile home-row bumps clearly on F and J.
 */
export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  activeKeyIds,
  wrongKeyId = null,
  onVirtualKeyClick,
}) => {
  const activeSet = new Set(activeKeyIds.map((k) => k.toLowerCase()));
  const wrongLower = wrongKeyId?.toLowerCase() ?? null;

  return (
    <div
      className="w-full overflow-x-auto rounded-3xl border-2 border-slate-200 bg-slate-100/90 p-2.5 sm:p-3"
      data-testid="virtual-keyboard"
    >
      <div className="mx-auto flex min-w-[660px] max-w-[780px] flex-col gap-1">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center justify-center gap-1.5">
            {row.map((keyDef) => {
              const spec = FINGER_SPECS[keyDef.finger];
              const isTarget = activeSet.has(keyDef.id.toLowerCase());
              const isWrong = wrongLower === keyDef.id.toLowerCase();

              return (
                <button
                  key={keyDef.id}
                  type="button"
                  onClick={() => onVirtualKeyClick?.(keyDef.id)}
                  tabIndex={-1}
                  aria-label={`Phím ${keyDef.label}`}
                  className={`relative flex h-9.5 flex-col items-center justify-center rounded-xl border-2 border-b-4 font-mono text-xs sm:text-sm font-bold transition-transform select-none ${
                    keyDef.widthClass ?? 'w-11'
                  } ${
                    isWrong
                      ? 'bg-rose-500 text-white border-rose-700 scale-95'
                      : isTarget
                      ? `${spec.activeBgClass} scale-105 ring-4 ring-sky-300/70 animate-pulse-soft`
                      : `${spec.bgClass} ${spec.borderClass} ${spec.textClass} hover:brightness-95`
                  }`}
                >
                  {keyDef.shiftLabel && (
                    <span className="text-[9px] leading-none opacity-75">{keyDef.shiftLabel}</span>
                  )}
                  <span className="leading-tight">{keyDef.label}</span>

                  {/* Raised tactile home-row bump indicator on F and J */}
                  {keyDef.isHomeBump && (
                    <span
                      title="Phím có gai (đặt ngón trỏ)"
                      className={`mt-0.5 h-1 w-4 rounded-full ${
                        isTarget ? 'bg-white' : 'bg-slate-800/75'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-1.5 text-center text-xs font-semibold text-slate-600">
        Ghi nhớ: Phím <strong className="font-mono text-slate-900">F</strong> và{' '}
        <strong className="font-mono text-slate-900">J</strong> có gạch nổi (gai) để đặt hai ngón trỏ!
      </p>
    </div>
  );
};
