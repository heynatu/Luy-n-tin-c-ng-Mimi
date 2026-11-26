import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Star, CheckCircle2 } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ALL_MODULES, BADGE_DEFINITIONS, getGradeStats, getTotalStars } from '../utils/scoring';
import { Mascot } from '../components/svg/Mascot';
import type { GradeId } from '../types/curriculum';

interface GradeCardConfig {
  grade: GradeId;
  title: string;
  themeLabel: string;
  description: string;
  path: string;
  headerBg: string;
  barColor: string;
  btnClass: string;
}

const GRADE_ISLANDS: GradeCardConfig[] = [
  {
    grade: 3,
    title: 'Khối Lớp 3',
    themeLabel: 'Làm quen & Thao tác nền tảng',
    description:
      'Làm chủ 5 kỹ năng chuột máy tính và gõ 10 ngón chuẩn khoa học theo màu sắc từng ngón tay.',
    path: '/lop-3',
    headerBg: 'bg-sky-50',
    barColor: 'bg-sky-500',
    btnClass: 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white',
  },
  {
    grade: 4,
    title: 'Khối Lớp 4',
    themeLabel: 'Thành thạo & Khám phá',
    description:
      'Gõ tiếng Việt có dấu Telex/VNI, sắp xếp tệp và thư mục ngăn nắp, bảo vệ bản thân an toàn trên mạng.',
    path: '/lop-4',
    headerBg: 'bg-amber-50',
    barColor: 'bg-amber-500',
    btnClass: 'bg-amber-500 hover:bg-amber-600 border-amber-700 text-white',
  },
  {
    grade: 5,
    title: 'Khối Lớp 5',
    themeLabel: 'Tư duy & Ứng dụng',
    description:
      'Soạn thảo định dạng văn bản, phản xạ phím tắt nhanh, lập trình kéo-thả mê cung và đua tên lửa gõ tốc độ.',
    path: '/lop-5',
    headerBg: 'bg-violet-50',
    barColor: 'bg-violet-500',
    btnClass: 'bg-violet-500 hover:bg-violet-600 border-violet-700 text-white',
  },
];

export const HomePage: React.FC = () => {
  const { state } = useProgress();
  const totalStars = getTotalStars(state);
  const unlockedBadges = BADGE_DEFINITIONS.filter((b) => b.isUnlocked(state)).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      {/* Hero Adventure Banner */}
      <section className="rounded-3xl border-2 border-sky-200 bg-gradient-to-br from-sky-50 via-[#FFFDF7] to-amber-50 p-5 sm:p-6">
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs sm:text-sm font-bold text-sky-700">
              Chương trình GDPT 2018 · Thực hành trực tiếp trên trình duyệt
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold leading-tight text-slate-900">
              Chào mừng {state.studentName} đến với Bản Đồ Tin Học Vui!
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base font-semibold leading-relaxed text-slate-600">
              Chọn hòn đảo Khối Lớp bên dưới để cùng Cú Mèo Bíp luyện chuột, gõ 10 ngón, gõ tiếng Việt có dấu và lập trình mê cung thật vui nhé.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Link
                to="/lop-3"
                className="btn-3d inline-flex items-center gap-2 rounded-2xl border-b-4 border-sky-700 bg-sky-500 px-5 py-2.5 text-sm sm:text-base font-bold text-white hover:bg-sky-600 whitespace-nowrap"
              >
                Bắt đầu phiêu lưu ngay
                <ArrowRight size={19} />
              </Link>
              <Link
                to="/huy-hieu"
                className="btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-amber-300 border-b-4 bg-white px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50 whitespace-nowrap"
              >
                <Award size={18} className="text-amber-500" />
                Bộ sưu tập Huy hiệu ({unlockedBadges}/{BADGE_DEFINITIONS.length})
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl border border-sky-200/80 bg-white/90 p-4 text-center lg:col-span-4">
            <Mascot mood={totalStars > 0 ? 'cheering' : 'happy'} size={86} className="animate-float-slow" />
            <div className="mt-2 flex items-center gap-4 text-sm font-bold text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <Star size={17} className="fill-amber-400 text-amber-500" />
                <span className="font-mono tabular-nums">{totalStars}</span> Sao
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>
                <span className="font-mono tabular-nums">{unlockedBadges}</span> Huy hiệu
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              Tiến độ tự động lưu trên máy tính này
            </p>
          </div>
        </div>
      </section>

      {/* Adventure Map — 3 Grade Islands */}
      <section className="mt-6" aria-labelledby="adventure-map-heading">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="adventure-map-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
              Bản đồ 3 Chặng Phiêu Lưu
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-slate-600">
              Học sinh và giáo viên có thể chọn bất kỳ khối lớp hoặc bài thực hành nào để luyện ngay.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {GRADE_ISLANDS.map((island) => {
            const stats = getGradeStats(state, island.grade);
            const modules = ALL_MODULES.filter((m) => m.grade === island.grade);

            return (
              <article
                key={island.grade}
                className="flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className={`rounded-2xl p-4 ${island.headerBg}`}>
                    <p className="text-xs font-bold text-slate-600">{island.themeLabel}</p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <h3 className="text-2xl font-bold text-slate-900">{island.title}</h3>
                      <span className="inline-flex items-center gap-1 text-sm font-extrabold text-amber-700 font-mono tabular-nums">
                        <Star size={16} className="fill-amber-400 text-amber-500" />
                        {stats.earnedStars}/{stats.maxStars}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                        <span>Tiến độ hoàn thành</span>
                        <span className="font-mono tabular-nums">{stats.percent}%</span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-white/90 border border-slate-200/70">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${island.barColor}`}
                          style={{ width: `${stats.percent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-600">
                    {island.description}
                  </p>

                  {/* Quick module checklist */}
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {modules.map((mod) => {
                      const doneCount = mod.lessonKeys.filter(
                        (k) => state.lessons[k]?.completed,
                      ).length;
                      const allDone = doneCount === mod.lessonKeys.length;
                      return (
                        <li key={mod.id}>
                          <Link
                            to={mod.path}
                            className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-sky-700 transition-colors"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <CheckCircle2
                                size={17}
                                className={
                                  allDone
                                    ? 'shrink-0 text-emerald-500'
                                    : 'shrink-0 text-slate-300'
                                }
                              />
                              <span className="truncate">{mod.title}</span>
                            </span>
                            <span className="shrink-0 font-mono text-xs tabular-nums text-slate-500">
                              {doneCount}/{mod.lessonKeys.length}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <Link
                  to={island.path}
                  className={`btn-3d mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 text-sm font-bold whitespace-nowrap ${island.btnClass}`}
                >
                  Vào học {island.title}
                  <ArrowRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
