import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Star, RotateCcw, ArrowRight } from 'lucide-react';
import { Mascot } from '../svg/Mascot';

export function triggerCelebrationConfetti(): void {
  try {
    confetti({
      particleCount: 70,
      spread: 68,
      origin: { y: 0.62 },
      colors: ['#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6'],
    });
  } catch {
    // Ignore in headless environments without canvas support
  }
}

interface StarRatingProps {
  stars: number;
  maxStars?: number;
  size?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({ stars, maxStars = 3, size = 20 }) => {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`Đạt ${stars} trên ${maxStars} sao`}>
      {Array.from({ length: maxStars }).map((_, idx) => {
        const filled = idx < stars;
        return (
          <Star
            key={idx}
            size={size}
            className={filled ? 'fill-amber-400 text-amber-500' : 'fill-slate-200 text-slate-300'}
          />
        );
      })}
    </span>
  );
};

interface LevelSuccessCardProps {
  title: string;
  subtitle: string;
  stars: number;
  metrics?: Array<{ label: string; value: string }>;
  onReplay: () => void;
  onNext?: () => void;
  nextLabel?: string;
}

export const LevelSuccessCard: React.FC<LevelSuccessCardProps> = ({
  title,
  subtitle,
  stars,
  metrics,
  onReplay,
  onNext,
  nextLabel = 'Cấp độ tiếp theo',
}) => {
  useEffect(() => {
    triggerCelebrationConfetti();
  }, []);

  return (
    <div
      className="rounded-3xl border-2 border-emerald-300 bg-emerald-50/90 p-6 text-center shadow-sm"
      data-testid="level-success-card"
    >
      <div className="mx-auto flex justify-center">
        <Mascot mood="cheering" size={88} />
      </div>
      <div className="mt-3 flex justify-center">
        <StarRating stars={stars} size={34} />
      </div>
      <h3 className="mt-3 text-2xl font-bold text-emerald-950">{title}</h3>
      <p className="mt-1 text-base font-semibold text-emerald-800">{subtitle}</p>

      {metrics && metrics.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-slate-700">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-2xl bg-white px-4 py-2 border border-emerald-200">
              <span className="text-slate-500">{m.label}: </span>
              <span className="font-mono tabular-nums text-emerald-700">{m.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReplay}
          className="btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 border-b-4 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
        >
          <RotateCcw size={18} />
          Làm lại
        </button>
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="btn-3d inline-flex items-center gap-2 rounded-2xl border-b-4 border-emerald-700 bg-emerald-500 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-600 whitespace-nowrap"
          >
            {nextLabel}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};
