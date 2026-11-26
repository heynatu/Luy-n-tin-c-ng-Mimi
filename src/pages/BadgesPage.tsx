import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star, Lock, CheckCircle2 } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { BADGE_DEFINITIONS, getTotalStars } from '../utils/scoring';
import { BadgeMedalSvg } from '../components/svg/ComputerPartsSvg';
import { MascotGuide } from '../components/svg/Mascot';

export const BadgesPage: React.FC = () => {
  const { state } = useProgress();
  const totalStars = getTotalStars(state);
  const unlockedCount = BADGE_DEFINITIONS.filter((b) => b.isUnlocked(state)).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-900"
      >
        <ArrowLeft size={17} />
        Quay lại Bản đồ
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Phòng Trưng Bày Huy Hiệu</h1>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            Học sinh: <strong className="text-slate-900">{state.studentName}</strong> · Kỷ lục Đua Tên Lửa:{' '}
            <strong className="font-mono tabular-nums text-sky-700">{state.bestRocketWpm} WPM</strong>
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border-2 border-amber-200 bg-amber-50 px-5 py-3 text-sm font-extrabold text-amber-900">
          <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
            <Star size={20} className="fill-amber-400 text-amber-500" />
            {totalStars} Sao
          </span>
          <span aria-hidden="true" className="text-amber-300">·</span>
          <span className="font-mono tabular-nums">
            {unlockedCount}/{BADGE_DEFINITIONS.length} Huy hiệu
          </span>
        </div>
      </div>

      <div className="mt-6">
        <MascotGuide
          mood={unlockedCount > 0 ? 'cheering' : 'happy'}
          message={
            unlockedCount === 0
              ? 'Hãy hoàn thành các bài tập ở Lớp 3, Lớp 4 và Lớp 5 để thắp sáng tất cả 8 Huy hiệu lấp lánh này nhé!'
              : `Giỏi quá! ${state.studentName} đã mở khóa ${unlockedCount} trên ${BADGE_DEFINITIONS.length} Huy hiệu rồi. Cố gắng sưu tầm đủ bộ nhé!`
          }
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BADGE_DEFINITIONS.map((badge) => {
          const unlocked = badge.isUnlocked(state);
          return (
            <article
              key={badge.id}
              className={`flex flex-col items-center rounded-3xl border-2 p-5 text-center transition-colors ${
                unlocked
                  ? 'border-amber-300 bg-white shadow-sm'
                  : 'border-slate-200 bg-slate-50/70 opacity-85'
              }`}
            >
              <BadgeMedalSvg
                iconKey={badge.iconKey}
                accentColor={badge.accentColor}
                unlocked={unlocked}
                size={84}
              />

              <p className="mt-3 text-xs font-bold text-slate-500">Khối Lớp {badge.grade}</p>
              <h2 className="mt-1 text-base font-bold text-slate-900">{badge.title}</h2>
              <p className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-600">
                {badge.description}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold">
                {unlocked ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 size={15} />
                    Đã đạt được
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Lock size={14} />
                    Chưa mở khóa
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
