import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Rocket, Trophy } from 'lucide-react';
import type { TypingMethod } from '../../types/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { GRADE5_ROCKET_PASSAGES } from '../../data/typingLessons';
import { applyVietnameseKey } from '../../utils/keyboardMap';
import {
  calculateAccuracy,
  calculateTypingStars,
  calculateWpm,
  getRocketSpeedTier,
} from '../../utils/scoring';
import { RocketSvg } from '../../components/svg/ComputerPartsSvg';
import { MascotGuide } from '../../components/svg/Mascot';
import { DesktopHintBanner } from '../../components/common/DesktopHintBanner';
import { LevelSuccessCard } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playSuccessFanfare,
} from '../../utils/sound';

export const RocketTypingPage: React.FC = () => {
  const { state, recordLessonResult, recordRocketWpm } = useProgress();
  const [passageIdx, setPassageIdx] = useState(0);
  const [method, setMethod] = useState<TypingMethod>('telex');
  const [useBuiltInIme, setUseBuiltInIme] = useState(true);
  const [typedText, setTypedText] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [totalKeys, setTotalKeys] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalWpm, setFinalWpm] = useState(0);
  const [finalAccuracy, setFinalAccuracy] = useState(100);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const passage = GRADE5_ROCKET_PASSAGES[passageIdx];

  // Count longest matching prefix for rocket progress
  let matchedLen = 0;
  while (
    matchedLen < typedText.length &&
    matchedLen < passage.text.length &&
    typedText[matchedLen] === passage.text[matchedLen]
  ) {
    matchedLen++;
  }

  const progressPercent = Math.round((matchedLen / passage.text.length) * 100);
  const liveElapsedMs = startedAt ? Math.max(Date.now() - startedAt, 1000) : 0;
  const liveWpm = startedAt ? calculateWpm(matchedLen, liveElapsedMs) : 0;

  const resetRace = (nextIdx = passageIdx) => {
    setPassageIdx(nextIdx);
    setTypedText('');
    setStartedAt(null);
    setTotalKeys(0);
    setFinished(false);
    setFinalWpm(0);
    setFinalAccuracy(100);
    window.setTimeout(() => inputRef.current?.focus(), 60);
  };

  const evaluateTyped = (nextValue: string, keysIncrement = 1) => {
    if (finished) return;
    const now = Date.now();
    const effectiveStart = startedAt ?? now;
    if (startedAt === null && nextValue.length > 0) {
      setStartedAt(now);
    }

    const nextTotalKeys = totalKeys + keysIncrement;
    setTotalKeys(nextTotalKeys);
    setTypedText(nextValue);

    if (nextValue === passage.text) {
      const wpm = calculateWpm(passage.text.length, Math.max(now - effectiveStart, 1000));
      const acc = calculateAccuracy(passage.text.length, Math.max(nextTotalKeys, passage.text.length));
      const stars = calculateTypingStars(acc, wpm, 18);
      setFinalWpm(wpm);
      setFinalAccuracy(acc);
      setFinished(true);
      playSuccessFanfare();
      recordRocketWpm(wpm);
      recordLessonResult('g5-rocket-1', stars, { wpm, accuracy: acc });
    } else if (passage.text.startsWith(nextValue) && nextValue.length > typedText.length) {
      playCorrectSound();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!useBuiltInIme || finished) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Backspace') {
      e.preventDefault();
      setTypedText((prev) => prev.slice(0, -1));
      return;
    }
    if (e.key.length === 1 && /^[\x20-\x7E]$/.test(e.key)) {
      e.preventDefault();
      const composed = applyVietnameseKey(typedText, e.key, method);
      evaluateTyped(composed, 1);
    }
  };

  const speedTier = getRocketSpeedTier(finalWpm || liveWpm);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <DesktopHintBanner />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-5"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-700 hover:text-cyan-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 5
        </Link>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            resetRace(passageIdx);
          }}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Khởi hành lại
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 5.3: Thử Thách Đua Tên Lửa Gõ Nhanh
      </h1>

      {/* Passage Tabs & Typing Method */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist">
          {GRADE5_ROCKET_PASSAGES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === passageIdx}
              onClick={() => {
                playClickSound();
                resetRace(idx);
              }}
              className={`btn-3d rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-bold whitespace-nowrap ${
                idx === passageIdx
                  ? 'border-cyan-700 bg-cyan-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-cyan-50'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-cyan-200 bg-cyan-50 p-1">
          <button
            type="button"
            onClick={() => setMethod('telex')}
            className={`rounded-xl px-3.5 py-1 text-xs font-bold ${
              method === 'telex' ? 'bg-cyan-600 text-white' : 'text-cyan-900'
            }`}
          >
            Telex
          </button>
          <button
            type="button"
            onClick={() => setMethod('vni')}
            className={`rounded-xl px-3.5 py-1 text-xs font-bold ${
              method === 'vni' ? 'bg-cyan-600 text-white' : 'text-cyan-900'
            }`}
          >
            VNI
          </button>
        </div>
      </div>

      {/* Space Race Track */}
      <div
        className="relative mt-6 overflow-hidden rounded-3xl border-2 border-slate-800 bg-gradient-to-r from-slate-950 via-indigo-950 to-cyan-950 p-6 text-white shadow-sm"
        data-testid="rocket-track"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-cyan-200">
          <span className="inline-flex items-center gap-1.5">
            <Rocket size={16} className="text-amber-400" />
            Tiến độ bay: <span className="font-mono tabular-nums text-white">{progressPercent}%</span>
          </span>
          <span className="inline-flex items-center gap-4">
            <span>
              Tốc độ: <strong className="font-mono tabular-nums text-amber-300">{finished ? finalWpm : liveWpm} WPM</strong>
            </span>
            <span className="inline-flex items-center gap-1">
              <Trophy size={15} className="text-amber-400" />
              Kỷ lục: <strong className="font-mono tabular-nums text-white">{state.bestRocketWpm} WPM</strong>
            </span>
          </span>
        </div>

        {/* Visual Track */}
        <div className="relative mt-6 h-20 w-full rounded-2xl border border-white/15 bg-white/5 px-4">
          {/* Dashed Orbit Line */}
          <div className="absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 border-t-2 border-dashed border-cyan-400/50" />

          {/* Finish Planet */}
          <div
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-amber-950 shadow-[0_0_20px_rgba(251,191,36,0.7)]"
            title="Hành tinh Đích"
          >
            ĐÍCH
          </div>

          {/* Moving Rocket */}
          <div
            style={{ left: `calc(${Math.min(progressPercent, 88)}% + 8px)` }}
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-200"
          >
            <RocketSvg size={72} flying={progressPercent > 0 && !finished} />
          </div>
        </div>
      </div>

      {finished ? (
        <div className="mt-6">
          <LevelSuccessCard
            title={`Hạ cánh thành công! Danh hiệu: ${speedTier.title}`}
            subtitle={speedTier.description}
            stars={calculateTypingStars(finalAccuracy, finalWpm, 18)}
            metrics={[
              { label: 'Tốc độ bay', value: `${finalWpm} WPM` },
              { label: 'Chính xác', value: `${finalAccuracy}%` },
            ]}
            onReplay={() => resetRace(passageIdx)}
            onNext={
              passageIdx < GRADE5_ROCKET_PASSAGES.length - 1
                ? () => resetRace(passageIdx + 1)
                : undefined
            }
            nextLabel="Chặng vũ trụ tiếp theo"
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <div className="rounded-3xl border-2 border-cyan-200 bg-white p-6 shadow-xs">
            <p className="text-xs font-bold text-cyan-800">
              Đoạn văn bản điều khiển tên lửa ({passage.difficulty}):
            </p>
            <div className="mt-3 rounded-2xl bg-slate-50 p-5 text-xl sm:text-2xl font-bold leading-relaxed">
              <span className="text-emerald-600">{passage.text.slice(0, matchedLen)}</span>
              <span className="rounded bg-amber-200 px-0.5 text-slate-900">
                {passage.text.slice(matchedLen, matchedLen + 1)}
              </span>
              <span className="text-slate-400">{passage.text.slice(matchedLen + 1)}</span>
            </div>

            <div className="mt-4">
              <label htmlFor="rocket-typing-input" className="block text-sm font-bold text-slate-700">
                Gõ chính xác đoạn văn trên để tăng tốc cho tên lửa:
              </label>
              <input
                ref={inputRef}
                id="rocket-typing-input"
                type="text"
                autoFocus
                autoComplete="off"
                spellCheck={false}
                value={typedText}
                onKeyDown={handleKeyDown}
                onChange={(e) => {
                  if (!useBuiltInIme || e.target.value !== typedText) {
                    evaluateTyped(e.target.value, 1);
                  }
                }}
                placeholder="Bắt đầu gõ để phóng tên lửa..."
                className="mt-2 w-full rounded-2xl border-2 border-cyan-300 bg-cyan-50/40 px-4 py-3.5 text-lg font-bold text-slate-900 focus:border-cyan-500 focus:bg-white focus:outline-none"
              />
              <label className="mt-2.5 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-600">
                <input
                  type="checkbox"
                  checked={useBuiltInIme}
                  onChange={(e) => setUseBuiltInIme(e.target.checked)}
                  className="h-4 w-4 accent-cyan-600"
                />
                <span>Bật bộ gõ {method.toUpperCase()} tích hợp sẵn trên web</span>
              </label>
            </div>
          </div>

          <MascotGuide
            mood="happy"
            message="Cố lên phi hành gia nhí! Mỗi chữ con gõ đúng sẽ đẩy tên lửa bay nhanh hơn về phía hành tinh Đích đấy!"
            compact
          />
        </div>
      )}
    </div>
  );
};
