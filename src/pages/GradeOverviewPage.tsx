import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import type { GradeId } from '../types/curriculum';
import { useProgress } from '../context/ProgressContext';
import { ALL_MODULES, getGradeStats } from '../utils/scoring';
import { MascotGuide } from '../components/svg/Mascot';

interface GradeOverviewPageProps {
  grade: GradeId;
}

const GRADE_COPY: Record<
  GradeId,
  { heading: string; mascotMsg: string; accentBar: string; buttonClass: string }
> = {
  3: {
    heading: 'Khối Lớp 3 — Làm quen & Thao tác nền tảng',
    mascotMsg:
      'Chào các bạn Lớp 3! Hãy bắt đầu từ 5 kỹ năng chuột máy tính rồi chinh phục bàn phím 10 ngón chuẩn khoa học nhé!',
    accentBar: 'bg-sky-500',
    buttonClass: 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white',
  },
  4: {
    heading: 'Khối Lớp 4 — Thành thạo & Khám phá',
    mascotMsg:
      'Các bạn Lớp 4 ơi! Cùng tập gõ tiếng Việt có dấu Telex/VNI, dọn dẹp thư mục thật gọn và học quy tắc an toàn trên mạng nhé!',
    accentBar: 'bg-amber-500',
    buttonClass: 'bg-amber-500 hover:bg-amber-600 border-amber-700 text-white',
  },
  5: {
    heading: 'Khối Lớp 5 — Tư duy & Ứng dụng',
    mascotMsg:
      'Chào mừng các nhà lập trình nhí Lớp 5! Hãy trổ tài soạn thảo văn bản, giải 5 màn mê cung kéo-thả và lái tên lửa gõ tốc độ!',
    accentBar: 'bg-violet-500',
    buttonClass: 'bg-violet-500 hover:bg-violet-600 border-violet-700 text-white',
  },
};

export const GradeOverviewPage: React.FC<GradeOverviewPageProps> = ({ grade }) => {
  const { state } = useProgress();
  const copy = GRADE_COPY[grade];
  const stats = getGradeStats(state, grade);
  const modules = ALL_MODULES.filter((m) => m.grade === grade);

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
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{copy.heading}</h1>
        <div className="flex items-center gap-4 text-sm font-bold text-slate-700">
          <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-700">
            <Star size={18} className="fill-amber-400 text-amber-500" />
            {stats.earnedStars}/{stats.maxStars} Sao
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-mono tabular-nums">
            {stats.completedLessons}/{stats.totalLessons} cấp độ
          </span>
        </div>
      </div>

      {/* Overall Grade Progress Bar */}
      <div className="mt-3 h-3 w-full overflow-hidden rounded-full border border-slate-200 bg-white">
        <div
          className={`h-full rounded-full transition-all duration-300 ${copy.accentBar}`}
          style={{ width: `${stats.percent}%` }}
        />
      </div>

      <div className="mt-6">
        <MascotGuide message={copy.mascotMsg} mood="happy" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {modules.map((mod) => {
          const doneCount = mod.lessonKeys.filter((k) => state.lessons[k]?.completed).length;
          const modStars = mod.lessonKeys.reduce(
            (sum, k) => sum + (state.lessons[k]?.stars ?? 0),
            0,
          );
          const maxModStars = mod.lessonKeys.length * 3;

          return (
            <article
              key={mod.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <span>{mod.code}</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-700">
                    <Star size={15} className="fill-amber-400 text-amber-500" />
                    {modStars}/{maxModStars}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">{mod.title}</h2>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-slate-600">
                  {mod.subtitle}
                </p>

                <p className="mt-4 text-xs font-bold text-slate-500">
                  Đã hoàn thành:{' '}
                  <span className="font-mono tabular-nums text-slate-900">
                    {doneCount}/{mod.lessonKeys.length}
                  </span>{' '}
                  cấp độ
                </p>
              </div>

              <Link
                to={mod.path}
                className={`btn-3d mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 text-sm font-bold whitespace-nowrap ${copy.buttonClass}`}
              >
                Vào thực hành ngay
                <ArrowRight size={18} />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
};
