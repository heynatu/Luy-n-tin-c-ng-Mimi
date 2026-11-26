import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, Flame } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { GRADE3_TYPING_LEVELS } from '../../data/typingLessons';
import { getKeyHighlightInfo } from '../../utils/keyboardMap';
import { calculateAccuracy, calculateTypingStars, calculateWpm } from '../../utils/scoring';
import { VirtualKeyboard } from '../../components/svg/VirtualKeyboard';
import { HandsVisual } from '../../components/svg/HandsVisual';
import { MascotGuide } from '../../components/svg/Mascot';
import { DesktopHintBanner } from '../../components/common/DesktopHintBanner';
import { LevelSuccessCard, StarRating } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playMistakeSound,
  playSuccessFanfare,
} from '../../utils/sound';

export const Typing10FingersPage: React.FC = () => {
  const { getLessonProgress, recordLessonResult } = useProgress();
  const [levelIdx, setLevelIdx] = useState(0);
  const level = GRADE3_TYPING_LEVELS[levelIdx];

  const [cursor, setCursor] = useState(0);
  const [totalPresses, setTotalPresses] = useState(0);
  const [correctPresses, setCorrectPresses] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [wrongKeyId, setWrongKeyId] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [liveWpm, setLiveWpm] = useState(0);
  const [finished, setFinished] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const [mascotMsg, setMascotMsg] = useState(level.instruction);
  const [mascotMood, setMascotMood] = useState<'happy' | 'cheering' | 'encouraging'>('happy');

  const wrongTimeoutRef = useRef<number | null>(null);

  const resetLesson = useCallback((idx: number) => {
    const nextLvl = GRADE3_TYPING_LEVELS[idx];
    setLevelIdx(idx);
    setCursor(0);
    setTotalPresses(0);
    setCorrectPresses(0);
    setCombo(0);
    setMaxCombo(0);
    setWrongKeyId(null);
    setStartedAt(null);
    setLiveWpm(0);
    setFinished(false);
    setMascotMsg(nextLvl.instruction);
    setMascotMood('happy');
  }, []);

  const targetChar = finished ? '' : level.text[cursor] ?? '';
  const highlight = getKeyHighlightInfo(targetChar);
  const accuracy = calculateAccuracy(correctPresses, totalPresses);

  const handleCharacterInput = useCallback(
    (pressedChar: string) => {
      if (finished) return;
      const expected = level.text[cursor];
      if (!expected) return;

      const now = Date.now();
      const effectiveStart = startedAt ?? now;
      if (startedAt === null) {
        setStartedAt(now);
      }

      const nextTotal = totalPresses + 1;
      setTotalPresses(nextTotal);

      if (pressedChar === expected) {
        playCorrectSound();
        const nextCorrect = correctPresses + 1;
        const nextCursor = cursor + 1;
        const nextCombo = combo + 1;
        const nextMaxCombo = Math.max(maxCombo, nextCombo);
        const wpm = calculateWpm(nextCorrect, Math.max(now - effectiveStart, 1000));

        setCorrectPresses(nextCorrect);
        setCursor(nextCursor);
        setCombo(nextCombo);
        setMaxCombo(nextMaxCombo);
        setLiveWpm(wpm);
        setWrongKeyId(null);

        if (nextCombo >= 10 && nextCombo % 10 === 0) {
          setMascotMood('cheering');
          setMascotMsg(`Siêu đỉnh! Chuỗi gõ đúng liên tiếp ${nextCombo} phím rồi!`);
        }

        if (nextCursor >= level.text.length) {
          const finalAcc = calculateAccuracy(nextCorrect, nextTotal);
          const stars = calculateTypingStars(finalAcc, wpm, 10);
          setEarnedStars(stars);
          setFinished(true);
          setMascotMood('cheering');
          setMascotMsg('Hoan hô! Con đã hoàn thành xuất sắc bài gõ 10 ngón này!');
          playSuccessFanfare();
          recordLessonResult(level.lessonKey, stars, { wpm, accuracy: finalAcc });
        }
      } else {
        playMistakeSound();
        setCombo(0);
        setWrongKeyId(pressedChar);
        setMascotMood('encouraging');
        setMascotMsg(
          `Không sao đâu! Hãy nhìn phím đang nhấp nháy trên bàn phím ảo để gõ "${
            expected === ' ' ? 'Phím cách (Space)' : expected
          }" nhé!`,
        );
        if (wrongTimeoutRef.current) window.clearTimeout(wrongTimeoutRef.current);
        wrongTimeoutRef.current = window.setTimeout(() => setWrongKeyId(null), 350);
      }
    },
    [finished, level, cursor, startedAt, totalPresses, correctPresses, combo, maxCombo, recordLessonResult],
  );

  // Listen to physical keyboard events cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished) return;
      // Ignore shortcuts or modifier-only keys
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (['Shift', 'CapsLock', 'Tab', 'Escape', 'Backspace', 'Enter'].includes(e.key)) return;
      if (e.key.length === 1) {
        if (e.key === ' ') e.preventDefault();
        handleCharacterInput(e.key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, handleCharacterInput]);

  // Allow clicking on virtual keyboard keys too (great for accessibility & tablets)
  const handleVirtualKeyClick = (keyId: string) => {
    if (keyId.length === 1) {
      const charToSend = highlight.needsShift ? keyId.toUpperCase() : keyId;
      handleCharacterInput(charToSend);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
      <DesktopHintBanner />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/lop-3"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-900"
          >
            <ArrowLeft size={17} />
            Khối Lớp 3
          </Link>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Bài 3.2: Luyện Gõ 10 Ngón Chuẩn Khoa Học
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            resetLesson(levelIdx);
          }}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Gõ lại bài này
        </button>
      </div>

      {/* Level Selector Tabs + Inline Compact Stats */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chọn cấp độ luyện gõ 10 ngón">
          {GRADE3_TYPING_LEVELS.map((lvl, idx) => {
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
                  resetLesson(idx);
                }}
                className={`btn-3d inline-flex items-center gap-1.5 rounded-2xl border-2 border-b-4 px-3 py-1.5 text-xs sm:text-sm font-bold whitespace-nowrap ${
                  isActive
                    ? 'border-emerald-700 bg-emerald-500 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-emerald-50'
                }`}
              >
                <span>Cấp {lvl.id}: {lvl.shortTitle}</span>
                {prog?.completed && <StarRating stars={prog.stars} size={13} />}
              </button>
            );
          })}
        </div>

        {/* Live Stats Inline Strip */}
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-1.5 text-xs sm:text-sm font-bold">
          <span className="text-slate-500">
            Tốc độ: <strong className="font-mono tabular-nums text-sky-700">{liveWpm} WPM</strong>
          </span>
          <span aria-hidden="true" className="text-slate-200">|</span>
          <span className="text-slate-500">
            Chính xác: <strong className="font-mono tabular-nums text-emerald-700">{accuracy}%</strong>
          </span>
          <span aria-hidden="true" className="text-slate-200">|</span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Flame size={15} className={combo >= 5 ? 'fill-amber-400 text-amber-500' : 'text-slate-300'} />
            <strong className="font-mono tabular-nums text-amber-600">{combo}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-200">|</span>
          <span className="font-mono tabular-nums text-slate-700">
            {cursor}/{level.text.length}
          </span>
        </div>
      </div>

      {finished ? (
        <div className="mt-6">
          <LevelSuccessCard
            title={`Hoàn thành ${level.title}!`}
            subtitle="Ngón tay con đang ngày càng dẻo dai và chính xác hơn rồi!"
            stars={earnedStars}
            metrics={[
              { label: 'Tốc độ', value: `${liveWpm} WPM` },
              { label: 'Chính xác', value: `${accuracy}%` },
              { label: 'Combo cao nhất', value: `${maxCombo}` },
            ]}
            onReplay={() => resetLesson(levelIdx)}
            onNext={
              levelIdx < GRADE3_TYPING_LEVELS.length - 1
                ? () => resetLesson(levelIdx + 1)
                : undefined
            }
          />
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          {/* Typing Prompt Box */}
          <div
            className="rounded-3xl border-2 border-emerald-200 bg-white px-5 py-3.5 shadow-xs"
            data-testid="typing-prompt-box"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
              <span>{level.title}</span>
              <span className="text-emerald-700">{highlight.hintText}</span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-y-1.5 rounded-2xl bg-slate-50 px-4 py-3 font-mono text-xl sm:text-2xl font-bold leading-snug tracking-wide select-none">
              {level.text.split('').map((ch, idx) => {
                const isDone = idx < cursor;
                const isCurrent = idx === cursor;
                const displayChar = ch === ' ' ? '␣' : ch;
                return (
                  <span
                    key={idx}
                    className={`inline-block rounded-lg px-1 transition-colors ${
                      isDone
                        ? 'text-emerald-600'
                        : isCurrent
                        ? 'bg-sky-500 text-white shadow-sm ring-4 ring-sky-200'
                        : 'text-slate-400'
                    }`}
                  >
                    {displayChar}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Synced Virtual Keyboard + 10-Finger Hands SVG */}
          <VirtualKeyboard
            activeKeyIds={highlight.keyIds}
            wrongKeyId={wrongKeyId}
            onVirtualKeyClick={handleVirtualKeyClick}
          />

          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
            <div className="rounded-3xl border-2 border-slate-200 bg-white px-4 py-2.5 lg:col-span-7">
              <HandsVisual activeFingers={highlight.fingers} />
            </div>
            <div className="lg:col-span-5">
              <MascotGuide message={mascotMsg} mood={mascotMood} compact />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
