import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Volume2, VolumeX, Star, UserRoundCog, X, RotateCcw } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { getTotalStars } from '../../utils/scoring';
import { Mascot } from '../svg/Mascot';
import { playClickSound } from '../../utils/sound';

export const Navbar: React.FC = () => {
  const { state, toggleSound, setStudentName, resetProgress } = useProgress();
  const [modalOpen, setModalOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.studentName);
  const totalStars = getTotalStars(state);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-sm font-bold transition-colors pb-1 border-b-2 ${
      isActive
        ? 'text-sky-700 border-sky-500'
        : 'text-slate-600 border-transparent hover:text-sky-700 hover:border-sky-300'
    }`;

  const handleOpenModal = () => {
    playClickSound();
    setNameDraft(state.studentName);
    setModalOpen(true);
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setStudentName(nameDraft);
    playClickSound();
    setModalOpen(false);
  };

  const handleResetStudent = () => {
    resetProgress(nameDraft.trim() || 'Bạn Nhỏ');
    setModalOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-amber-200/80 bg-[#FFFDF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-xl font-bold tracking-tight text-sky-900"
          >
            <Mascot mood="happy" size={38} />
            <span className="font-[var(--font-display)]">Tin Học Vui</span>
          </Link>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6"
          >
            <NavLink to="/" end className={navLinkClass}>
              Bản đồ
            </NavLink>
            <NavLink to="/lop-3" className={navLinkClass}>
              Lớp 3
            </NavLink>
            <NavLink to="/lop-4" className={navLinkClass}>
              Lớp 4
            </NavLink>
            <NavLink to="/lop-5" className={navLinkClass}>
              Lớp 5
            </NavLink>
            <NavLink to="/huy-hieu" className={navLinkClass}>
              Huy hiệu
            </NavLink>
          </nav>

          {/* Zone 3: Sound toggle + Stars + Student Switcher */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/huy-hieu"
              title="Tổng số Sao đã đạt được"
              className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 text-sm font-extrabold text-amber-700 whitespace-nowrap shrink-0 hover:text-amber-800"
            >
              <Star size={18} className="fill-amber-400 text-amber-500" />
              <span className="font-mono tabular-nums">{totalStars}</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                toggleSound();
              }}
              aria-label={state.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              title={state.soundEnabled ? 'Đang bật âm thanh' : 'Đang tắt âm thanh'}
              className="btn-3d inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-200 border-b-4 bg-white text-slate-700 hover:bg-sky-50 hover:text-sky-700"
            >
              {state.soundEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>

            <button
              type="button"
              onClick={handleOpenModal}
              className="btn-3d inline-flex items-center gap-2 rounded-2xl border-b-4 border-sky-700 bg-sky-500 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-sky-600 whitespace-nowrap shrink-0"
            >
              <UserRoundCog size={17} />
              <span className="max-w-[96px] truncate">{state.studentName}</span>
            </button>
          </div>
        </div>

        {/* Mobile compact nav row */}
        <nav
          aria-label="Điều hướng di động"
          className="flex md:hidden items-center justify-around border-t border-amber-100 bg-white/90 px-2 py-2 text-xs font-bold"
        >
          <NavLink to="/" end className={navLinkClass}>
            Bản đồ
          </NavLink>
          <NavLink to="/lop-3" className={navLinkClass}>
            Lớp 3
          </NavLink>
          <NavLink to="/lop-4" className={navLinkClass}>
            Lớp 4
          </NavLink>
          <NavLink to="/lop-5" className={navLinkClass}>
            Lớp 5
          </NavLink>
          <NavLink to="/huy-hieu" className={navLinkClass}>
            Huy hiệu
          </NavLink>
        </nav>
      </header>

      {/* Student Profile & School Lab Reset Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-modal-title"
        >
          <div className="w-full max-w-md rounded-3xl border-2 border-sky-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 id="student-modal-title" className="text-xl font-bold text-slate-900">
                Hồ sơ học sinh (Phòng máy)
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Đóng cửa sổ"
                className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveName} className="mt-4 space-y-4">
              <div>
                <label htmlFor="student-name-input" className="block text-sm font-bold text-slate-700">
                  Tên học sinh đang thực hành
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder="Ví dụ: Minh Khôi - 3A"
                  maxLength={32}
                  className="mt-1.5 w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-2.5 text-base font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="submit"
                  className="btn-3d rounded-2xl border-b-4 border-sky-700 bg-sky-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-600"
                >
                  Lưu tên học sinh
                </button>
              </div>
            </form>

            <div className="mt-5 border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold leading-relaxed text-slate-600">
                Dành cho phòng máy tính trường học: Bấm nút bên dưới để xóa toàn bộ sao và tiến độ cũ khi chuyển sang bạn học sinh mới.
              </p>
              <button
                type="button"
                onClick={handleResetStudent}
                className="btn-3d mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-200 border-b-4 border-b-rose-400 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-100"
              >
                <RotateCcw size={17} />
                Xóa tiến độ / Đổi học sinh mới
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
