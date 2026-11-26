import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, CheckCircle2, Keyboard } from 'lucide-react';
import type { TypingMethod } from '../../types/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { GRADE4_VN_LEVELS } from '../../data/typingLessons';
import { applyVietnameseKey, VIETNAMESE_RULES } from '../../utils/keyboardMap';
import { MascotGuide } from '../../components/svg/Mascot';
import { DesktopHintBanner } from '../../components/common/DesktopHintBanner';
import { LevelSuccessCard, StarRating } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playSuccessFanfare,
} from '../../utils/sound';

export const VietnameseTypingPage: React.FC = () => {
  const { getLessonProgress, recordLessonResult } = useProgress();
  const [method, setMethod] = useState<TypingMethod>('telex');
  const [useBuiltInIme, setUseBuiltInIme] = useState<boolean>(true);
  const [levelIdx, setLevelIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [typedValue, setTypedValue] = useState('');
  const [completedItems, setCompletedItems] = useState(0);
  const [finished, setFinished] = useState(false);
  const [mascotMsg, setMascotMsg] = useState(
    'Chọn kiểu gõ Telex hoặc VNI rồi gõ chữ mẫu bên dưới. Xem bảng gợi ý bỏ dấu bên phải nhé!',
  );
  const [mascotMood, setMascotMood] = useState<'happy' | 'cheering' | 'encouraging'>('happy');

  const inputRef = useRef<HTMLInputElement | null>(null);
  const level = GRADE4_VN_LEVELS[levelIdx];
  const currentItem = level.items[itemIdx];
  const rules = VIETNAMESE_RULES[method];

  const resetLevel = (nextIdx: number) => {
    setLevelIdx(nextIdx);
    setItemIdx(0);
    setTypedValue('');
    setCompletedItems(0);
    setFinished(false);
    setMascotMood('happy');
    setMascotMsg(GRADE4_VN_LEVELS[nextIdx].description);
    window.setTimeout(() => inputRef.current?.focus(), 60);
  };

  const evaluateValue = (nextVal: string) => {
    setTypedValue(nextVal);
    if (!currentItem) return;

    if (nextVal.trim() === currentItem.target) {
      playCorrectSound();
      const nextCompleted = completedItems + 1;
      setCompletedItems(nextCompleted);

      if (itemIdx + 1 >= level.items.length) {
        playSuccessFanfare();
        recordLessonResult(level.lessonKey, 3);
        setFinished(true);
        setMascotMood('cheering');
        setMascotMsg(`Tuyệt vời! Con đã hoàn thành trọn vẹn ${level.title}!`);
      } else {
        setItemIdx(itemIdx + 1);
        setTypedValue('');
        setMascotMood('cheering');
        setMascotMsg(`Chính xác từ "${currentItem.target}"! Tiếp tục từ tiếp theo nhé!`);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!useBuiltInIme) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      evaluateValue(typedValue.slice(0, -1));
      return;
    }
    if (e.key.length === 1) {
      // Only intercept ASCII characters so OS IME (if user has Unikey turned on anyway) still works!
      if (/^[\x20-\x7E]$/.test(e.key)) {
        e.preventDefault();
        const composed = applyVietnameseKey(typedValue, e.key, method);
        evaluateValue(composed);
      }
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <DesktopHintBanner />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-4"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 4
        </Link>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            resetLevel(levelIdx);
          }}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Làm lại bài này
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 4.1: Luyện Gõ Tiếng Việt Có Dấu (Telex & VNI)
      </h1>

      {/* Controls: Level tabs + Telex/VNI switcher */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chọn cấp độ gõ tiếng Việt">
          {GRADE4_VN_LEVELS.map((lvl, idx) => {
            const prog = getLessonProgress(lvl.lessonKey);
            const isActive = idx === levelIdx;
            return (
              <button
                key={lvl.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playClickSound();
                  resetLevel(idx);
                }}
                className={`btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-bold whitespace-nowrap ${
                  isActive
                    ? 'border-amber-700 bg-amber-500 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-amber-50'
                }`}
              >
                <span>Cấp {lvl.id}: {lvl.shortTitle}</span>
                {prog?.completed && <StarRating stars={prog.stars} size={14} />}
              </button>
            );
          })}
        </div>

        {/* Typing Method Segmented Control */}
        <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-1">
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setMethod('telex');
              setTypedValue('');
            }}
            className={`rounded-xl px-4 py-1.5 text-sm font-bold transition-colors whitespace-nowrap ${
              method === 'telex'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            Kiểu gõ Telex
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setMethod('vni');
              setTypedValue('');
            }}
            className={`rounded-xl px-4 py-1.5 text-sm font-bold transition-colors whitespace-nowrap ${
              method === 'vni'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            Kiểu gõ VNI
          </button>
        </div>
      </div>

      {/* Main Split Stage: Typing Workspace + Dynamic Cheat Sheet */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {finished ? (
            <LevelSuccessCard
              title={`Hoàn thành ${level.title}!`}
              subtitle={`Con đã gõ tiếng Việt có dấu kiểu ${method.toUpperCase()} thật chính xác!`}
              stars={3}
              onReplay={() => resetLevel(levelIdx)}
              onNext={
                levelIdx < GRADE4_VN_LEVELS.length - 1
                  ? () => resetLevel(levelIdx + 1)
                  : undefined
              }
            />
          ) : (
            <div className="rounded-3xl border-2 border-amber-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-lg font-bold text-slate-900">{level.title}</h2>
                <span className="font-mono text-sm font-bold tabular-nums text-amber-700">
                  Câu {itemIdx + 1}/{level.items.length}
                </span>
              </div>

              {/* Target Display */}
              <div className="mt-5 rounded-2xl bg-amber-50/70 p-6 text-center">
                <p className="text-xs font-bold text-amber-800">Hãy gõ chính xác dòng chữ sau:</p>
                <p
                  className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-wide text-slate-900"
                  data-testid="vn-target-text"
                >
                  {currentItem.target}
                </p>
                <p className="mt-3 text-sm font-bold text-amber-800">
                  Gợi ý phím bấm ({method.toUpperCase()}):{' '}
                  <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-amber-900 border border-amber-200">
                    {method === 'telex' ? currentItem.telexHint : currentItem.vniHint}
                  </span>
                </p>
              </div>

              {/* Input Box */}
              <div className="mt-5">
                <label htmlFor="vn-typing-input" className="block text-sm font-bold text-slate-700">
                  Ô thực hành gõ tiếng Việt
                </label>
                <input
                  ref={inputRef}
                  id="vn-typing-input"
                  type="text"
                  autoFocus
                  autoComplete="off"
                  spellCheck={false}
                  value={typedValue}
                  onKeyDown={handleKeyDown}
                  onChange={(e) => {
                    if (!useBuiltInIme) {
                      evaluateValue(e.target.value);
                    } else if (e.target.value !== typedValue) {
                      // Handles paste or native OS IME composition
                      evaluateValue(e.target.value);
                    }
                  }}
                  placeholder={`Gõ "${currentItem.target}" tại đây...`}
                  className="mt-2 w-full rounded-2xl border-2 border-sky-300 bg-sky-50/40 px-5 py-4 text-2xl font-bold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={useBuiltInIme}
                      onChange={(e) => setUseBuiltInIme(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-amber-500"
                    />
                    <span>Bật bộ gõ {method.toUpperCase()} tích hợp sẵn (không cần Unikey)</span>
                  </label>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                    <CheckCircle2 size={15} />
                    Đã hoàn thành: {completedItems}/{level.items.length}
                  </span>
                </div>
              </div>

              {/* Word Progress Dots */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {level.items.map((item, idx) => (
                  <span
                    key={item.target}
                    className={`rounded-xl px-3 py-1 text-xs font-bold ${
                      idx < itemIdx
                        ? 'bg-emerald-100 text-emerald-800'
                        : idx === itemIdx
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {item.target}
                  </span>
                ))}
              </div>
            </div>
          )}

          <MascotGuide message={mascotMsg} mood={mascotMood} compact />
        </div>

        {/* Right Side: Always-Visible Dynamic Telex / VNI Rule Cheat Sheet */}
        <aside
          className="rounded-3xl border-2 border-amber-200 bg-white p-5 shadow-xs lg:col-span-4"
          data-testid="vn-cheat-sheet"
        >
          <div className="flex items-center gap-2 border-b border-amber-100 pb-3">
            <Keyboard size={20} className="text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">
              Bảng quy tắc gõ {method.toUpperCase()}
            </h2>
          </div>

          <div className="mt-4">
            <h3 className="text-xs font-extrabold text-amber-800">1. Quy tắc bỏ dấu thanh</h3>
            <div className="mt-2 space-y-1.5">
              {rules.tones.map((rule) => (
                <div
                  key={rule.code}
                  className="flex items-center justify-between rounded-xl bg-amber-50/70 px-3 py-2 text-xs font-bold"
                >
                  <span className="text-slate-800">{rule.result}</span>
                  <span className="font-mono text-amber-900">
                    phím <strong className="rounded bg-white px-1.5 py-0.5 border border-amber-200">{rule.code}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-xs font-extrabold text-sky-800">2. Quy tắc chữ có mũ & chữ đ</h3>
            <div className="mt-2 space-y-1.5">
              {rules.letters.map((rule) => (
                <div
                  key={rule.code}
                  className="flex items-center justify-between rounded-xl bg-sky-50/70 px-3 py-2 text-xs font-bold"
                >
                  <span className="text-slate-800">{rule.result}</span>
                  <span className="font-mono text-sky-900">
                    <strong className="rounded bg-white px-1.5 py-0.5 border border-sky-200">{rule.code}</strong>{' '}
                    <span className="text-slate-500">({rule.example})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
