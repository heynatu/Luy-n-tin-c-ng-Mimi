import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  RotateCcw,
  Trash2,
  ArrowUp,
  CornerUpLeft,
  CornerUpRight,
  Repeat,
  Star,
  Trees,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import {
  executeMazeProgram,
  MAZE_LEVELS,
  type CommandBlockType,
  type Direction,
  type ProgramBlock,
} from '../../utils/blockMazeEngine';
import { MascotGuide } from '../../components/svg/Mascot';
import { LevelSuccessCard, StarRating } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playMistakeSound,
  playSuccessFanfare,
} from '../../utils/sound';

const DIR_ROTATION: Record<Direction, number> = {
  N: -90,
  E: 0,
  S: 90,
  W: 180,
};

interface PaletteDef {
  type: CommandBlockType;
  label: string;
  innerAction?: 'forward';
  bgClass: string;
  borderClass: string;
  requiresLoops?: boolean;
}

const PALETTE_BLOCKS: PaletteDef[] = [
  {
    type: 'forward',
    label: 'Đi thẳng 1 bước',
    bgClass: 'bg-sky-500 hover:bg-sky-600 text-white',
    borderClass: 'border-sky-700',
  },
  {
    type: 'turnLeft',
    label: 'Rẽ trái',
    bgClass: 'bg-amber-500 hover:bg-amber-600 text-white',
    borderClass: 'border-amber-700',
  },
  {
    type: 'turnRight',
    label: 'Rẽ phải',
    bgClass: 'bg-orange-500 hover:bg-orange-600 text-white',
    borderClass: 'border-orange-700',
  },
  {
    type: 'repeat2',
    label: 'Lặp lại 2 lần: Đi thẳng',
    innerAction: 'forward',
    bgClass: 'bg-violet-500 hover:bg-violet-600 text-white',
    borderClass: 'border-violet-700',
    requiresLoops: true,
  },
  {
    type: 'repeat3',
    label: 'Lặp lại 3 lần: Đi thẳng',
    innerAction: 'forward',
    bgClass: 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white',
    borderClass: 'border-fuchsia-800',
    requiresLoops: true,
  },
];

export const BlockCodingPage: React.FC = () => {
  const { getLessonProgress, recordLessonResult } = useProgress();
  const [levelIdx, setLevelIdx] = useState(0);
  const level = MAZE_LEVELS[levelIdx];

  const [program, setProgram] = useState<ProgramBlock[]>([]);
  const [robotPos, setRobotPos] = useState(level.start);
  const [robotDir, setRobotDir] = useState<Direction>(level.startDir);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [won, setWon] = useState(false);
  const [mascotMsg, setMascotMsg] = useState(level.hint);
  const [mascotMood, setMascotMood] = useState<'happy' | 'cheering' | 'encouraging'>('happy');

  const timerIdsRef = useRef<number[]>([]);

  const clearTimers = () => {
    timerIdsRef.current.forEach((id) => window.clearTimeout(id));
    timerIdsRef.current = [];
  };

  const selectLevel = (idx: number) => {
    clearTimers();
    const nextLvl = MAZE_LEVELS[idx];
    setLevelIdx(idx);
    setProgram([]);
    setRobotPos(nextLvl.start);
    setRobotDir(nextLvl.startDir);
    setActiveBlockId(null);
    setIsRunning(false);
    setWon(false);
    setMascotMsg(nextLvl.hint);
    setMascotMood('happy');
  };

  const resetPositionOnly = () => {
    clearTimers();
    setRobotPos(level.start);
    setRobotDir(level.startDir);
    setActiveBlockId(null);
    setIsRunning(false);
    setWon(false);
  };

  const addBlock = (def: PaletteDef) => {
    if (isRunning) return;
    playClickSound();
    resetPositionOnly();
    setProgram((prev) => [
      ...prev,
      {
        id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: def.type,
        innerAction: def.innerAction,
      },
    ]);
  };

  const removeBlock = (id: string) => {
    if (isRunning) return;
    playClickSound();
    resetPositionOnly();
    setProgram((prev) => prev.filter((b) => b.id !== id));
  };

  const handleRun = () => {
    if (isRunning) return;
    resetPositionOnly();
    const result = executeMazeProgram(level, program);

    if (result.frames.length === 0) {
      playMistakeSound();
      setMascotMood('encouraging');
      setMascotMsg(result.finalMessage);
      return;
    }

    setIsRunning(true);
    setMascotMood('happy');
    setMascotMsg('Robot Tí Hon đang chạy theo các khối lệnh của con...');

    result.frames.forEach((frame, stepIndex) => {
      const id = window.setTimeout(() => {
        setRobotPos({ row: frame.row, col: frame.col });
        setRobotDir(frame.dir);
        setActiveBlockId(frame.blockId);

        if (frame.status === 'crashed') {
          playMistakeSound();
        } else {
          playClickSound();
        }

        if (stepIndex === result.frames.length - 1) {
          setIsRunning(false);
          setActiveBlockId(null);
          if (result.won) {
            const stars = program.length <= level.optimalBlocks + 2 ? 3 : 2;
            playSuccessFanfare();
            recordLessonResult(level.lessonKey, stars);
            setWon(true);
            setMascotMood('cheering');
            setMascotMsg(result.finalMessage);
          } else {
            playMistakeSound();
            setMascotMood('encouraging');
            setMascotMsg(result.finalMessage);
          }
        }
      }, (stepIndex + 1) * 420);
      timerIdsRef.current.push(id);
    });
  };

  const renderBlockIcon = (type: CommandBlockType) => {
    if (type === 'forward') return <ArrowUp size={16} />;
    if (type === 'turnLeft') return <CornerUpLeft size={16} />;
    if (type === 'turnRight') return <CornerUpRight size={16} />;
    return <Repeat size={16} />;
  };

  const getPaletteDef = (type: CommandBlockType) =>
    PALETTE_BLOCKS.find((p) => p.type === type) ?? PALETTE_BLOCKS[0];

  const obstacleSet = new Set(level.obstacles.map((o) => `${o.row},${o.col}`));

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-5"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 hover:text-violet-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 5
        </Link>

        <button
          type="button"
          onClick={() => {
            playClickSound();
            selectLevel(levelIdx);
          }}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Làm lại màn này
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 5.2: Tư Duy Lập Trình Kéo-Thả (Mê Cung 5×5)
      </h1>

      {/* Level Switcher */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Chọn màn mê cung lập trình">
        {MAZE_LEVELS.map((lvl, idx) => {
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
                selectLevel(idx);
              }}
              className={`btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-bold whitespace-nowrap ${
                isActive
                  ? 'border-violet-700 bg-violet-500 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-violet-50'
              }`}
            >
              <span>Màn {lvl.id}</span>
              {prog?.completed && <StarRating stars={prog.stars} size={14} />}
            </button>
          );
        })}
      </div>

      {won ? (
        <div className="mt-6">
          <LevelSuccessCard
            title={`Chinh phục thành công ${level.title}!`}
            subtitle={`Con đã giải màn chơi bằng ${program.length} khối lệnh (${level.concept}).`}
            stars={program.length <= level.optimalBlocks + 2 ? 3 : 2}
            onReplay={() => selectLevel(levelIdx)}
            onNext={
              levelIdx < MAZE_LEVELS.length - 1 ? () => selectLevel(levelIdx + 1) : undefined
            }
            nextLabel="Sang màn tiếp theo"
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 5x5 Maze Stage */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-3xl border-2 border-violet-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{level.title}</h2>
                  <p className="text-xs font-bold text-violet-700">Chủ đề: {level.concept}</p>
                </div>
                <span className="font-mono text-xs font-bold text-slate-500">
                  Mục tiêu: ~{level.optimalBlocks} khối
                </span>
              </div>

              {/* 5x5 Grid */}
              <div
                className="mx-auto mt-4 grid aspect-square max-w-[380px] grid-cols-5 gap-2 rounded-2xl bg-emerald-100/70 p-3 border-2 border-emerald-200"
                data-testid="maze-grid"
              >
                {Array.from({ length: 25 }).map((_, idx) => {
                  const r = Math.floor(idx / 5);
                  const c = idx % 5;
                  const isRobot = robotPos.row === r && robotPos.col === c;
                  const isGoal = level.goal.row === r && level.goal.col === c;
                  const isObstacle = obstacleSet.has(`${r},${c}`);

                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`relative flex items-center justify-center rounded-xl border-2 transition-colors ${
                        isObstacle
                          ? 'border-emerald-400 bg-emerald-200/80'
                          : isGoal
                          ? 'border-amber-300 bg-amber-50'
                          : 'border-white bg-white/95'
                      }`}
                    >
                      {isObstacle && <Trees size={26} className="text-emerald-700" />}
                      {isGoal && !isRobot && (
                        <Star size={30} className="fill-amber-400 text-amber-500 animate-pulse-soft" />
                      )}
                      {isRobot && (
                        <div
                          data-testid="maze-robot"
                          data-pos={`${r},${c}`}
                          style={{ transform: `rotate(${DIR_ROTATION[robotDir]}deg)` }}
                          className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500 text-white shadow-md transition-transform duration-300"
                          title="Robot Tí Hon"
                        >
                          {/* Cute Robot SVG facing East (0 deg) */}
                          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                            <rect x="4" y="6" width="22" height="24" rx="6" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="2.5" />
                            <circle cx="18" cy="14" r="2.5" fill="#FEF08A" />
                            <circle cx="18" cy="22" r="2.5" fill="#FEF08A" />
                            {/* Direction Pointer Arrow on front */}
                            <path d="M27 12 L34 18 L27 24 Z" fill="#FACC15" />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <MascotGuide message={mascotMsg} mood={mascotMood} compact />
          </div>

          {/* Right: Block Palette + Program Queue */}
          <div className="space-y-4 lg:col-span-6">
            {/* Command Palette */}
            <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-sm font-extrabold text-slate-900">
                1. Kho khối lệnh (Bấm hoặc kéo vào danh sách bên dưới)
              </h2>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {PALETTE_BLOCKS.filter((b) => !b.requiresLoops || level.allowLoops).map((def) => (
                  <button
                    key={def.type}
                    type="button"
                    draggable={!isRunning}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', def.type)}
                    onClick={() => addBlock(def)}
                    disabled={isRunning}
                    className={`btn-3d inline-flex items-center gap-2 rounded-2xl border-b-4 px-4 py-2.5 text-sm font-bold whitespace-nowrap ${def.bgClass} ${def.borderClass}`}
                  >
                    {renderBlockIcon(def.type)}
                    <span>{def.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Program Drop Zone */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const type = e.dataTransfer.getData('text/plain') as CommandBlockType;
                const def = PALETTE_BLOCKS.find((p) => p.type === type);
                if (def) addBlock(def);
              }}
              className="rounded-3xl border-2 border-violet-200 bg-violet-50/40 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-slate-900">
                  2. Chương trình của con ({program.length} khối)
                </h2>
                {program.length > 0 && !isRunning && (
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      resetPositionOnly();
                      setProgram([]);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-800"
                  >
                    <Trash2 size={14} />
                    Xóa hết
                  </button>
                )}
              </div>

              <div className="mt-3 min-h-[180px] space-y-2 rounded-2xl border-2 border-dashed border-violet-200 bg-white p-3">
                {program.length === 0 ? (
                  <p className="py-12 text-center text-sm font-bold text-slate-400">
                    Chưa có khối lệnh nào. Bấm vào các khối màu ở trên để ghép lệnh cho Robot nhé!
                  </p>
                ) : (
                  program.map((blk, idx) => {
                    const def = getPaletteDef(blk.type);
                    const isActive = activeBlockId === blk.id;
                    return (
                      <div
                        key={blk.id}
                        className={`flex items-center justify-between rounded-xl border-b-4 px-3.5 py-2 text-sm font-bold transition-transform ${
                          def.bgClass
                        } ${def.borderClass} ${isActive ? 'scale-[1.03] ring-4 ring-amber-300' : ''}`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span className="font-mono text-xs opacity-80">{idx + 1}.</span>
                          {renderBlockIcon(blk.type)}
                          <span>{def.label}</span>
                        </span>
                        <button
                          type="button"
                          disabled={isRunning}
                          onClick={() => removeBlock(blk.id)}
                          aria-label={`Xóa lệnh số ${idx + 1}`}
                          className="rounded-lg bg-black/15 p-1 hover:bg-black/25"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Action Controls */}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={isRunning}
                  className="btn-3d inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-b-4 border-emerald-700 bg-emerald-500 px-6 py-3 text-base font-bold text-white hover:bg-emerald-600 disabled:opacity-60"
                >
                  <Play size={20} className="fill-white" />
                  {isRunning ? 'Đang chạy...' : 'Chạy (Run)'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    resetPositionOnly();
                  }}
                  className="btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-slate-300 border-b-4 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw size={17} />
                  Đặt lại Robot
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
