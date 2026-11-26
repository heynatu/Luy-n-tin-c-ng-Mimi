import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw, CheckCircle2, Sparkles, Utensils, Palette, Crown } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { MascotGuide } from '../../components/svg/Mascot';
import { MouseVisual, type MouseActionMode } from '../../components/svg/MouseVisual';
import {
  CpuCaseSvg,
  CutePetSvg,
  EggChickSvg,
  KeyboardIconSvg,
  MonitorSvg,
  MouseIconSvg,
  TreasureChestSvg,
} from '../../components/svg/ComputerPartsSvg';
import { LevelSuccessCard, StarRating } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playMistakeSound,
  playSuccessFanfare,
} from '../../utils/sound';

interface MouseLevelMeta {
  id: number;
  lessonKey: string;
  mode: MouseActionMode;
  shortTitle: string;
  title: string;
  instruction: string;
}

const MOUSE_LEVELS: MouseLevelMeta[] = [
  {
    id: 1,
    lessonKey: 'g3-mouse-1',
    mode: 'move',
    shortTitle: 'Cấp 1: Di chuyển',
    title: 'Cấp độ 1 — Di chuyển chuột (Hover)',
    instruction:
      'Đưa mũi tên chuột lướt nhẹ chạm vào tất cả 6 chú đom đóm phát sáng mà không cần bấm nút nhé!',
  },
  {
    id: 2,
    lessonKey: 'g3-mouse-2',
    mode: 'left',
    shortTitle: 'Cấp 2: Nháy trái',
    title: 'Cấp độ 2 — Nháy nút trái chuột (Left Click)',
    instruction:
      'Đưa chuột vào từng quả táo đỏ chín mọng và nháy nút TRÁI chuột 1 lần để hái táo vào giỏ!',
  },
  {
    id: 3,
    lessonKey: 'g3-mouse-3',
    mode: 'double',
    shortTitle: 'Cấp 3: Nháy đúp',
    title: 'Cấp độ 3 — Nháy đúp chuột (Double Click)',
    instruction:
      'Nháy nhanh 2 lần liên tiếp (nháy đúp) vào rương kho báu để mở vàng và vào quả trứng để gà con nở ra!',
  },
  {
    id: 4,
    lessonKey: 'g3-mouse-4',
    mode: 'right',
    shortTitle: 'Cấp 4: Nháy phải',
    title: 'Cấp độ 4 — Nháy nút phải chuột (Right Click)',
    instruction:
      'Nháy nút PHẢI chuột vào chú mèo con để mở bảng chọn phép thuật: Cho ăn, Đổi màu áo và Đội vương miện!',
  },
  {
    id: 5,
    lessonKey: 'g3-mouse-5',
    mode: 'drag',
    shortTitle: 'Cấp 5: Kéo thả',
    title: 'Cấp độ 5 — Kéo thả chuột (Drag & Drop)',
    instruction:
      'Nhấn giữ nút trái chuột để kéo 4 bộ phận cơ bản của máy tính vào đúng ô tên của nó nhé!',
  },
];

const INITIAL_FIREFLIES = [
  { id: 1, x: 14, y: 24, label: 'Đom đóm 1' },
  { id: 2, x: 42, y: 18, label: 'Đom đóm 2' },
  { id: 3, x: 76, y: 22, label: 'Đom đóm 3' },
  { id: 4, x: 24, y: 66, label: 'Đom đóm 4' },
  { id: 5, x: 56, y: 58, label: 'Đom đóm 5' },
  { id: 6, x: 82, y: 68, label: 'Đom đóm 6' },
];

const INITIAL_APPLES = [
  { id: 1, x: 22, y: 26 },
  { id: 2, x: 46, y: 18 },
  { id: 3, x: 68, y: 24 },
  { id: 4, x: 30, y: 52 },
  { id: 5, x: 55, y: 48 },
  { id: 6, x: 74, y: 54 },
];

const DOUBLE_ITEMS = [
  { id: 'chest-1', kind: 'chest' as const, label: 'Rương kho báu 1' },
  { id: 'egg-1', kind: 'egg' as const, label: 'Quả trứng 1' },
  { id: 'chest-2', kind: 'chest' as const, label: 'Rương kho báu 2' },
  { id: 'egg-2', kind: 'egg' as const, label: 'Quả trứng 2' },
];

interface ComputerPartItem {
  id: 'monitor' | 'cpu' | 'keyboard' | 'mouse';
  name: string;
  desc: string;
}

const COMPUTER_PARTS: ComputerPartItem[] = [
  { id: 'monitor', name: 'Màn hình', desc: 'Hiển thị hình ảnh và chữ' },
  { id: 'cpu', name: 'Thân máy', desc: 'Bộ não xử lý thông tin' },
  { id: 'keyboard', name: 'Bàn phím', desc: 'Dùng để gõ chữ và số' },
  { id: 'mouse', name: 'Chuột máy tính', desc: 'Điều khiển con trỏ nhanh' },
];

const PET_COLORS = ['#38BDF8', '#34D399', '#A78BFA', '#F472B6'];

export const MousePracticePage: React.FC = () => {
  const { getLessonProgress, recordLessonResult } = useProgress();
  const [activeLevel, setActiveLevel] = useState<number>(1);
  const [mascotMsg, setMascotMsg] = useState<string>(MOUSE_LEVELS[0].instruction);
  const [mascotMood, setMascotMood] = useState<'happy' | 'cheering' | 'encouraging'>('happy');
  const [completedLevel, setCompletedLevel] = useState<boolean>(false);

  // Level 1 state
  const [caughtFlies, setCaughtFlies] = useState<number[]>([]);
  // Level 2 state
  const [pickedApples, setPickedApples] = useState<number[]>([]);
  // Level 3 state
  const [openedDoubleIds, setOpenedDoubleIds] = useState<string[]>([]);
  // Level 4 state
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number } | null>(null);
  const [petFed, setPetFed] = useState(0);
  const [petColorIdx, setPetColorIdx] = useState(0);
  const [petColorChanged, setPetColorChanged] = useState(false);
  const [petHasCrown, setPetHasCrown] = useState(false);
  // Level 5 state
  const [matchedParts, setMatchedParts] = useState<Record<string, boolean>>({});
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);

  const levelMeta = MOUSE_LEVELS.find((l) => l.id === activeLevel) ?? MOUSE_LEVELS[0];

  const resetCurrentLevel = useCallback(
    (targetLevelId = activeLevel) => {
      const meta = MOUSE_LEVELS.find((l) => l.id === targetLevelId) ?? MOUSE_LEVELS[0];
      setCompletedLevel(false);
      setMascotMsg(meta.instruction);
      setMascotMood('happy');
      setCaughtFlies([]);
      setPickedApples([]);
      setOpenedDoubleIds([]);
      setContextMenuPos(null);
      setPetFed(0);
      setPetColorIdx(0);
      setPetColorChanged(false);
      setPetHasCrown(false);
      setMatchedParts({});
      setSelectedPartId(null);
    },
    [activeLevel],
  );

  const handleSelectLevel = (lvlId: number) => {
    playClickSound();
    setActiveLevel(lvlId);
    resetCurrentLevel(lvlId);
  };

  const finishLevel = (lessonKey: string, winMsg: string) => {
    playSuccessFanfare();
    recordLessonResult(lessonKey, 3);
    setMascotMood('cheering');
    setMascotMsg(winMsg);
    setCompletedLevel(true);
  };

  // Level 1: Hover firefly
  const handleCatchFirefly = (id: number) => {
    if (caughtFlies.includes(id) || completedLevel) return;
    playCorrectSound();
    const next = [...caughtFlies, id];
    setCaughtFlies(next);
    setMascotMood('cheering');
    setMascotMsg(`Tuyệt vời! Con đã chạm được ${next.length}/6 chú đom đóm rồi!`);
    if (next.length === INITIAL_FIREFLIES.length) {
      finishLevel('g3-mouse-1', 'Xuất sắc! Con di chuyển chuột thật khéo léo và nhẹ nhàng!');
    }
  };

  // Level 2: Left click apple
  const handlePickApple = (id: number) => {
    if (pickedApples.includes(id) || completedLevel) return;
    playCorrectSound();
    const next = [...pickedApples, id];
    setPickedApples(next);
    setMascotMood('cheering');
    setMascotMsg(`Giỏi quá! Đã hái được ${next.length}/6 quả táo đỏ vào giỏ!`);
    if (next.length === INITIAL_APPLES.length) {
      finishLevel('g3-mouse-2', 'Hoan hô! Giỏ táo đã đầy ắp rồi, con nháy nút trái rất chuẩn!');
    }
  };

  // Level 3: Double click chest / egg
  const handleSingleClickDoubleHint = (id: string) => {
    if (openedDoubleIds.includes(id) || completedLevel) return;
    setMascotMood('encouraging');
    setMascotMsg('Gần được rồi! Con hãy bấm NHANH 2 lần liên tiếp (nháy đúp) vào mục tiêu nhé!');
  };

  const handleDoubleClickItem = (id: string) => {
    if (openedDoubleIds.includes(id) || completedLevel) return;
    playCorrectSound();
    const next = [...openedDoubleIds, id];
    setOpenedDoubleIds(next);
    setMascotMood('cheering');
    setMascotMsg(`Mở thành công ${next.length}/${DOUBLE_ITEMS.length} điều bất ngờ!`);
    if (next.length === DOUBLE_ITEMS.length) {
      finishLevel('g3-mouse-3', 'Tuyệt đỉnh! Con đã thành thạo kỹ năng nháy đúp chuột!');
    }
  };

  // Level 4: Right click context menu
  const handlePetContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (completedLevel) return;
    playClickSound();
    const rect = e.currentTarget.getBoundingClientRect();
    setContextMenuPos({
      x: Math.min(Math.max(e.clientX - rect.left, 20), Math.max(rect.width - 210, 20)),
      y: Math.min(Math.max(e.clientY - rect.top, 20), Math.max(rect.height - 160, 20)),
    });
    setMascotMood('happy');
    setMascotMsg('Đúng rồi! Bảng chọn phép thuật đã mở, con hãy bấm chọn 1 món quà cho mèo nhé!');
  };

  const handlePetAction = (action: 'feed' | 'color' | 'crown') => {
    playCorrectSound();
    setContextMenuPos(null);
    let nextFed = petFed;
    let nextColorChanged = petColorChanged;
    let nextCrown = petHasCrown;

    if (action === 'feed') {
      nextFed = petFed + 1;
      setPetFed(nextFed);
      setMascotMsg('Mèo con thích dâu tây lắm! Nháy phải chuột tiếp để làm các nhiệm vụ còn lại nhé.');
    } else if (action === 'color') {
      nextColorChanged = true;
      setPetColorChanged(true);
      setPetColorIdx((prev) => (prev + 1) % PET_COLORS.length);
      setMascotMsg('Chiếc áo mới đẹp quá! Hãy thử các phép thuật còn lại bằng nút phải chuột nhé.');
    } else if (action === 'crown') {
      nextCrown = true;
      setPetHasCrown(true);
      setMascotMsg('Mèo con đã có vương miện hoàng gia rồi!');
    }

    setMascotMood('cheering');
    if (nextFed > 0 && nextColorChanged && nextCrown) {
      finishLevel('g3-mouse-4', 'Tuyệt vời! Con đã biết cách nháy nút phải chuột để mở bảng chọn!');
    }
  };

  // Level 5: Drag & Drop Computer Parts
  const handleMatchPart = (draggedId: string, targetSlotId: string) => {
    if (completedLevel || matchedParts[targetSlotId]) return;
    if (draggedId === targetSlotId) {
      playCorrectSound();
      const next = { ...matchedParts, [targetSlotId]: true };
      setMatchedParts(next);
      setSelectedPartId(null);
      const count = Object.keys(next).length;
      setMascotMood('cheering');
      setMascotMsg(`Chính xác! Con đã ghép đúng ${count}/4 bộ phận của máy tính!`);
      if (count === COMPUTER_PARTS.length) {
        finishLevel('g3-mouse-5', 'Xuất sắc! Con vừa làm chủ thao tác Kéo Thả vừa thuộc tên 4 bộ phận máy tính!');
      }
    } else {
      playMistakeSound();
      setMascotMood('encouraging');
      setMascotMsg('Chưa đúng ô rồi, con nhìn kỹ hình minh họa và kéo lại sang ô khác nhé!');
    }
  };

  const renderPartSvg = (id: ComputerPartItem['id']) => {
    if (id === 'monitor') return <MonitorSvg size={64} />;
    if (id === 'cpu') return <CpuCaseSvg size={64} />;
    if (id === 'keyboard') return <KeyboardIconSvg size={64} />;
    return <MouseIconSvg size={64} />;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-3"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 3
        </Link>

        <button
          type="button"
          onClick={() => resetCurrentLevel(activeLevel)}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Chơi lại cấp này
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 3.1: Luyện Thao Tác Chuột (5 Kỹ Năng Chuẩn)
      </h1>

      {/* Level Switcher Bar */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Chọn cấp độ luyện chuột">
        {MOUSE_LEVELS.map((lvl) => {
          const prog = getLessonProgress(lvl.lessonKey);
          const isActive = lvl.id === activeLevel;
          return (
            <button
              key={lvl.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectLevel(lvl.id)}
              className={`btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-bold whitespace-nowrap ${
                isActive
                  ? 'border-sky-700 bg-sky-500 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-sky-50'
              }`}
            >
              <span>{lvl.shortTitle}</span>
              {prog?.completed && <StarRating stars={prog.stars} size={14} />}
            </button>
          );
        })}
      </div>

      {/* Main Two-Zone Educational Layout: Interactive Stage + Side Mouse Visual & Mascot */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {completedLevel ? (
            <LevelSuccessCard
              title={`Hoàn thành ${levelMeta.shortTitle}!`}
              subtitle={mascotMsg}
              stars={3}
              onReplay={() => resetCurrentLevel(activeLevel)}
              onNext={
                activeLevel < 5 ? () => handleSelectLevel(activeLevel + 1) : undefined
              }
            />
          ) : (
            <div className="rounded-3xl border-2 border-sky-200 bg-white p-5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-lg font-bold text-slate-900">{levelMeta.title}</h2>
                <span className="font-mono text-sm font-bold tabular-nums text-sky-700">
                  {activeLevel === 1 && `${caughtFlies.length}/6 đom đóm`}
                  {activeLevel === 2 && `${pickedApples.length}/6 quả táo`}
                  {activeLevel === 3 && `${openedDoubleIds.length}/4 mục tiêu`}
                  {activeLevel === 4 &&
                    `${Number(petFed > 0) + Number(petColorChanged) + Number(petHasCrown)}/3 phép thuật`}
                  {activeLevel === 5 && `${Object.keys(matchedParts).length}/4 bộ phận`}
                </span>
              </div>

              {/* LEVEL 1: HOVER FIREFLIES */}
              {activeLevel === 1 && (
                <div
                  className="relative mt-4 h-[360px] w-full overflow-hidden rounded-2xl border-2 border-indigo-900/20 bg-gradient-to-b from-indigo-950 via-sky-950 to-emerald-950"
                  data-testid="mouse-level-1-stage"
                >
                  <p className="pointer-events-none absolute top-3 left-4 text-xs font-bold text-sky-200">
                    Đưa chuột chạm vào các chú đom đóm phát sáng
                  </p>
                  {INITIAL_FIREFLIES.map((fly) => {
                    const caught = caughtFlies.includes(fly.id);
                    return (
                      <button
                        key={fly.id}
                        type="button"
                        onMouseEnter={() => handleCatchFirefly(fly.id)}
                        onClick={() => handleCatchFirefly(fly.id)}
                        aria-label={fly.label}
                        disabled={caught}
                        style={{ left: `${fly.x}%`, top: `${fly.y}%` }}
                        className={`absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full transition-all duration-300 ${
                          caught
                            ? 'scale-50 opacity-25 bg-emerald-400'
                            : 'bg-amber-300/95 shadow-[0_0_24px_rgba(253,224,71,0.85)] hover:scale-110 animate-float-slow cursor-pointer'
                        }`}
                      >
                        <Sparkles size={24} className="text-amber-900" />
                        <span className="text-[10px] font-extrabold text-amber-950">
                          {caught ? 'Xong' : 'Chạm'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* LEVEL 2: LEFT CLICK APPLES */}
              {activeLevel === 2 && (
                <div
                  className="relative mt-4 h-[360px] w-full overflow-hidden rounded-2xl border-2 border-emerald-200 bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-100"
                  data-testid="mouse-level-2-stage"
                >
                  {/* Simple stylized tree canopy */}
                  <div className="pointer-events-none absolute inset-x-10 top-6 h-56 rounded-[64px] bg-emerald-400/35" />
                  <div className="pointer-events-none absolute bottom-0 left-1/2 h-28 w-16 -translate-x-1/2 rounded-t-xl bg-amber-800/75" />

                  {INITIAL_APPLES.map((apple) => {
                    const picked = pickedApples.includes(apple.id);
                    return (
                      <button
                        key={apple.id}
                        type="button"
                        onClick={() => handlePickApple(apple.id)}
                        disabled={picked}
                        aria-label={`Hái quả táo số ${apple.id}`}
                        style={{ left: `${apple.x}%`, top: `${apple.y}%` }}
                        className={`absolute flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-b-4 transition-all ${
                          picked
                            ? 'scale-0 opacity-0 pointer-events-none'
                            : 'border-rose-700 bg-rose-500 text-white shadow-md hover:scale-110 active:scale-95 cursor-pointer'
                        }`}
                      >
                        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                          <path d="M20 9 C20 5, 25 4, 27 6" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
                          <ellipse cx="24" cy="8" rx="4" ry="2.2" fill="#22C55E" />
                          <circle cx="20" cy="23" r="12" fill="#F43F5E" />
                          <circle cx="16" cy="19" r="3" fill="#FDA4AF" opacity="0.8" />
                        </svg>
                      </button>
                    );
                  })}

                  <div className="absolute right-4 bottom-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-900">
                    Giỏ táo: <span className="font-mono tabular-nums">{pickedApples.length}/6</span>
                  </div>
                </div>
              )}

              {/* LEVEL 3: DOUBLE CLICK CHESTS & EGGS */}
              {activeLevel === 3 && (
                <div
                  className="mt-4 grid grid-cols-2 gap-4 rounded-2xl border-2 border-amber-200 bg-amber-50/60 p-6"
                  data-testid="mouse-level-3-stage"
                >
                  {DOUBLE_ITEMS.map((item) => {
                    const opened = openedDoubleIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSingleClickDoubleHint(item.id)}
                        onDoubleClick={() => handleDoubleClickItem(item.id)}
                        aria-label={`Nháy đúp vào ${item.label}`}
                        className={`btn-3d flex flex-col items-center justify-center rounded-3xl border-2 border-b-4 p-5 transition-colors ${
                          opened
                            ? 'border-emerald-300 bg-emerald-50'
                            : 'border-amber-300 bg-white hover:bg-amber-50'
                        }`}
                      >
                        {item.kind === 'chest' ? (
                          <TreasureChestSvg open={opened} size={82} />
                        ) : (
                          <EggChickSvg hatched={opened} size={82} />
                        )}
                        <span className="mt-2 text-sm font-bold text-slate-800">
                          {opened
                            ? item.kind === 'chest'
                              ? 'Kho báu đã mở!'
                              : 'Gà con chào bạn!'
                            : 'Nháy đúp (2 lần nhanh)'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* LEVEL 4: RIGHT CLICK CONTEXT MENU */}
              {activeLevel === 4 && (
                <div className="mt-4 space-y-4" data-testid="mouse-level-4-stage">
                  <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-700">
                    <span className={petFed > 0 ? 'text-emerald-700' : 'text-slate-500'}>
                      {petFed > 0 ? '✓' : '○'} 1. Cho ăn dâu tây
                    </span>
                    <span className={petColorChanged ? 'text-emerald-700' : 'text-slate-500'}>
                      {petColorChanged ? '✓' : '○'} 2. Đổi màu áo mới
                    </span>
                    <span className={petHasCrown ? 'text-emerald-700' : 'text-slate-500'}>
                      {petHasCrown ? '✓' : '○'} 3. Đội vương miện
                    </span>
                  </div>

                  <div
                    onContextMenu={handlePetContextMenu}
                    onClick={() => setContextMenuPos(null)}
                    className="relative flex h-[310px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-pink-300 bg-gradient-to-b from-pink-50/70 to-sky-50/70 select-none"
                  >
                    <CutePetSvg
                      shirtColor={PET_COLORS[petColorIdx]}
                      hasCrown={petHasCrown}
                      fedCount={petFed}
                      size={164}
                    />
                    <p className="mt-2 text-sm font-bold text-pink-800">
                      Nháy nút PHẢI chuột vào chú mèo con nhé!
                    </p>

                    {contextMenuPos && (
                      <div
                        style={{ left: contextMenuPos.x, top: contextMenuPos.y }}
                        onClick={(e) => e.stopPropagation()}
                        role="menu"
                        aria-label="Bảng chọn phép thuật chuột phải"
                        className="absolute z-20 w-52 rounded-2xl border-2 border-pink-300 bg-white p-2 shadow-xl"
                      >
                        <p className="px-2.5 py-1 text-xs font-extrabold text-pink-600">
                          Bảng chọn phép thuật
                        </p>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handlePetAction('feed')}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-bold text-slate-800 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Utensils size={16} className="text-rose-500" />
                          Cho ăn dâu tây
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handlePetAction('color')}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-bold text-slate-800 hover:bg-sky-50 hover:text-sky-700"
                        >
                          <Palette size={16} className="text-sky-500" />
                          Đổi màu áo mới
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handlePetAction('crown')}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-bold text-slate-800 hover:bg-amber-50 hover:text-amber-700"
                        >
                          <Crown size={16} className="text-amber-500" />
                          Đội vương miện
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* LEVEL 5: DRAG & DROP 4 COMPUTER PARTS */}
              {activeLevel === 5 && (
                <div className="mt-4 space-y-5" data-testid="mouse-level-5-stage">
                  <div>
                    <p className="text-xs font-bold text-slate-600">
                      Bước 1: Nhấn giữ và kéo từng bộ phận (hoặc bấm chọn rồi bấm vào ô tên bên dưới):
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {COMPUTER_PARTS.map((part) => {
                        const isMatched = Boolean(matchedParts[part.id]);
                        const isSelected = selectedPartId === part.id;
                        return (
                          <button
                            key={part.id}
                            type="button"
                            draggable={!isMatched}
                            disabled={isMatched}
                            onDragStart={(e) => {
                              e.dataTransfer.setData('text/plain', part.id);
                              setSelectedPartId(part.id);
                            }}
                            onClick={() => {
                              playClickSound();
                              setSelectedPartId(isSelected ? null : part.id);
                            }}
                            aria-label={`Kéo hình ${part.name}`}
                            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-b-4 p-3 transition-all ${
                              isMatched
                                ? 'border-emerald-200 bg-emerald-50 opacity-45 cursor-default'
                                : isSelected
                                ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300 cursor-grab'
                                : 'border-sky-200 bg-sky-50/50 hover:bg-sky-50 cursor-grab active:cursor-grabbing'
                            }`}
                          >
                            {renderPartSvg(part.id)}
                            <span className="mt-1 text-xs font-bold text-slate-600">
                              {isMatched ? 'Đã ghép' : 'Kéo hình này'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-600">
                      Bước 2: Thả vào đúng ô tên bộ phận máy tính:
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[...COMPUTER_PARTS].reverse().map((slot) => {
                        const isMatched = Boolean(matchedParts[slot.id]);
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.preventDefault();
                              const dragged = e.dataTransfer.getData('text/plain') || selectedPartId;
                              if (dragged) handleMatchPart(dragged, slot.id);
                            }}
                            onClick={() => {
                              if (selectedPartId) handleMatchPart(selectedPartId, slot.id);
                            }}
                            className={`flex items-center gap-3 rounded-2xl border-2 border-dashed p-4 text-left transition-colors ${
                              isMatched
                                ? 'border-emerald-400 bg-emerald-50'
                                : 'border-slate-300 bg-slate-50/70 hover:border-sky-400 hover:bg-sky-50/40'
                            }`}
                          >
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200">
                              {isMatched ? (
                                renderPartSvg(slot.id)
                              ) : (
                                <span className="text-xs font-bold text-slate-400">Thả vào</span>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-base font-bold text-slate-900">
                                  {slot.name}
                                </span>
                                {isMatched && <CheckCircle2 size={17} className="text-emerald-600" />}
                              </div>
                              <p className="text-xs font-semibold text-slate-600">{slot.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Required Mouse SVG Visual + Mascot */}
        <aside className="space-y-4 lg:col-span-4">
          <MouseVisual mode={levelMeta.mode} />
          <MascotGuide message={mascotMsg} mood={mascotMood} compact />
        </aside>
      </div>
    </div>
  );
};
