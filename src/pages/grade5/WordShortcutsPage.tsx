import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  RotateCcw,
  CheckCircle2,
  Circle,
  Zap,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { MascotGuide } from '../../components/svg/Mascot';
import { DesktopHintBanner } from '../../components/common/DesktopHintBanner';
import { LevelSuccessCard, StarRating } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playMistakeSound,
  playSuccessFanfare,
} from '../../utils/sound';

interface LineFormat {
  id: string;
  label: string;
  text: string;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  align: 'left' | 'center';
  color: 'slate' | 'rose' | 'sky' | 'emerald';
}

const INITIAL_LINES: LineFormat[] = [
  {
    id: 'title',
    label: 'Tiêu đề',
    text: 'BÀI THƠ MÙA XUÂN',
    bold: false,
    italic: false,
    underline: false,
    align: 'left',
    color: 'slate',
  },
  {
    id: 'line1',
    label: 'Dòng 1',
    text: 'Mùa xuân đến rồi hoa đào nở thắm,',
    bold: false,
    italic: false,
    underline: false,
    align: 'left',
    color: 'slate',
  },
  {
    id: 'line2',
    label: 'Dòng 2',
    text: 'Chim én rộn ràng bay lượn trên cao,',
    bold: false,
    italic: false,
    underline: false,
    align: 'left',
    color: 'slate',
  },
  {
    id: 'line3',
    label: 'Dòng 3',
    text: 'Em chăm chỉ học tập thật ngoan.',
    bold: false,
    italic: false,
    underline: false,
    align: 'left',
    color: 'slate',
  },
];

const COLOR_CLASS: Record<LineFormat['color'], string> = {
  slate: 'text-slate-900',
  rose: 'text-rose-600',
  sky: 'text-sky-600',
  emerald: 'text-emerald-600',
};

interface ShortcutChallenge {
  id: string;
  actionName: string;
  description: string;
  keyChar: string; // 'c' | 'v' | 'z' | 's' | 'b' | 'i'
  display: string;
}

const SHORTCUT_CHALLENGES: ShortcutChallenge[] = [
  { id: 'copy', actionName: 'Sao chép (Copy)', description: 'Sao chép đoạn văn bản đã bôi đen', keyChar: 'c', display: 'Ctrl + C' },
  { id: 'paste', actionName: 'Dán (Paste)', description: 'Dán đoạn văn bản vừa sao chép', keyChar: 'v', display: 'Ctrl + V' },
  { id: 'undo', actionName: 'Hoàn tác (Undo)', description: 'Quay lại bước trước khi lỡ tay xóa nhầm', keyChar: 'z', display: 'Ctrl + Z' },
  { id: 'save', actionName: 'Lưu bài (Save)', description: 'Lưu tài liệu vào máy tính để không bị mất', keyChar: 's', display: 'Ctrl + S' },
  { id: 'bold', actionName: 'In đậm (Bold)', description: 'Làm chữ đậm nổi bật cho tiêu đề', keyChar: 'b', display: 'Ctrl + B' },
  { id: 'italic', actionName: 'In nghiêng (Italic)', description: 'Làm chữ nghiêng mềm mại', keyChar: 'i', display: 'Ctrl + I' },
];

export const WordShortcutsPage: React.FC = () => {
  const { getLessonProgress, recordLessonResult } = useProgress();
  const [activeTab, setActiveTab] = useState<'editor' | 'shortcuts'>('editor');

  // Part 1: Mini Word Editor state
  const [lines, setLines] = useState<LineFormat[]>(INITIAL_LINES);
  const [selectedId, setSelectedId] = useState<string>('title');
  const [editorWon, setEditorWon] = useState(false);

  // Part 2: Shortcut Reflex Game state
  const [shortcutIdx, setShortcutIdx] = useState(0);
  const [shortcutCorrect, setShortcutCorrect] = useState(0);
  const [shortcutWon, setShortcutWon] = useState(false);
  const [shortcutMsg, setShortcutMsg] = useState(
    'Hãy nhấn tổ hợp phím Ctrl + phím tương ứng trên bàn phím (hoặc bấm thẻ tổ hợp phím bên dưới) nhé!',
  );
  const [shortcutMood, setShortcutMood] = useState<'happy' | 'cheering' | 'encouraging'>('happy');

  const selectedLine = lines.find((l) => l.id === selectedId) ?? lines[0];

  const titleLine = lines[0];
  const line1 = lines[1];
  const line2 = lines[2];
  const line3 = lines[3];

  const checks = [
    {
      id: 'title-bold-center',
      label: 'Tiêu đề: In đậm (Ctrl+B) và Căn giữa',
      ok: titleLine.bold && titleLine.align === 'center',
    },
    {
      id: 'title-color',
      label: 'Tiêu đề: Đổi sang màu Đỏ',
      ok: titleLine.color === 'rose',
    },
    {
      id: 'line1-italic',
      label: 'Dòng 1: Áp dụng In nghiêng (Ctrl+I)',
      ok: line1.italic,
    },
    {
      id: 'line2-underline',
      label: 'Dòng 2: Áp dụng Gạch chân (Ctrl+U)',
      ok: line2.underline,
    },
    {
      id: 'line3-color',
      label: 'Dòng 3: Đổi sang màu Xanh dương',
      ok: line3.color === 'sky',
    },
  ];

  const evaluateEditorWin = useCallback(
    (nextLines: LineFormat[]) => {
      const allPass =
        nextLines[0].bold &&
        nextLines[0].align === 'center' &&
        nextLines[0].color === 'rose' &&
        nextLines[1].italic &&
        nextLines[2].underline &&
        nextLines[3].color === 'sky';

      if (allPass && !editorWon) {
        setEditorWon(true);
        playSuccessFanfare();
        recordLessonResult('g5-editor-1', 3);
      }
    },
    [editorWon, recordLessonResult],
  );

  const updateSelected = useCallback(
    (updater: (line: LineFormat) => LineFormat) => {
      playClickSound();
      setLines((prev) => {
        const next = prev.map((l) => (l.id === selectedId ? updater(l) : l));
        evaluateEditorWin(next);
        return next;
      });
    },
    [selectedId, evaluateEditorWin],
  );

  const handleShortcutAttempt = useCallback(
    (pressedKey: string) => {
      if (shortcutWon) return;
      const current = SHORTCUT_CHALLENGES[shortcutIdx];
      if (!current) return;

      if (pressedKey.toLowerCase() === current.keyChar) {
        playCorrectSound();
        const nextCorrect = shortcutCorrect + 1;
        setShortcutCorrect(nextCorrect);
        setShortcutMood('cheering');
        setShortcutMsg(`Chuẩn xác! ${current.display} dùng để ${current.actionName}!`);

        if (shortcutIdx + 1 >= SHORTCUT_CHALLENGES.length) {
          setShortcutWon(true);
          playSuccessFanfare();
          recordLessonResult('g5-shortcuts-1', 3);
        } else {
          setShortcutIdx(shortcutIdx + 1);
        }
      } else {
        playMistakeSound();
        setShortcutMood('encouraging');
        setShortcutMsg(
          `Chưa đúng phím tắt cho "${current.actionName}" rồi! Gợi ý: chữ cái đầu tiếng Anh của lệnh đó nhé!`,
        );
      }
    },
    [shortcutWon, shortcutIdx, shortcutCorrect, recordLessonResult],
  );

  // Global keyboard listener for Ctrl+B/I/U in editor AND Ctrl+C/V/Z/S/B/I in shortcuts game
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();

      if (activeTab === 'editor' && !editorWon) {
        if (key === 'b') {
          e.preventDefault();
          updateSelected((l) => ({ ...l, bold: !l.bold }));
        } else if (key === 'i') {
          e.preventDefault();
          updateSelected((l) => ({ ...l, italic: !l.italic }));
        } else if (key === 'u') {
          e.preventDefault();
          updateSelected((l) => ({ ...l, underline: !l.underline }));
        }
      } else if (activeTab === 'shortcuts' && !shortcutWon) {
        if (['c', 'v', 'z', 's', 'b', 'i'].includes(key)) {
          e.preventDefault();
          handleShortcutAttempt(key);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, editorWon, shortcutWon, updateSelected, handleShortcutAttempt]);

  const resetEditor = () => {
    playClickSound();
    setLines(INITIAL_LINES);
    setSelectedId('title');
    setEditorWon(false);
  };

  const resetShortcuts = () => {
    playClickSound();
    setShortcutIdx(0);
    setShortcutCorrect(0);
    setShortcutWon(false);
    setShortcutMood('happy');
    setShortcutMsg(
      'Hãy nhấn tổ hợp phím Ctrl + phím tương ứng trên bàn phím (hoặc bấm thẻ tổ hợp phím bên dưới) nhé!',
    );
  };

  const editorProg = getLessonProgress('g5-editor-1');
  const shortcutProg = getLessonProgress('g5-shortcuts-1');

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <DesktopHintBanner />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-5"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 5
        </Link>

        <button
          type="button"
          onClick={activeTab === 'editor' ? resetEditor : resetShortcuts}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Làm lại phần này
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 5.1: Soạn Thảo Văn Bản & Phím Tắt Thông Dụng
      </h1>

      {/* Mode Switcher */}
      <div className="mt-4 flex flex-wrap gap-2" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'editor'}
          onClick={() => {
            playClickSound();
            setActiveTab('editor');
          }}
          className={`btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-bold whitespace-nowrap ${
            activeTab === 'editor'
              ? 'border-indigo-700 bg-indigo-500 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-indigo-50'
          }`}
        >
          <span>Phần 1: Trình soạn thảo mini</span>
          {editorProg?.completed && <StarRating stars={editorProg.stars} size={14} />}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'shortcuts'}
          onClick={() => {
            playClickSound();
            setActiveTab('shortcuts');
          }}
          className={`btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-bold whitespace-nowrap ${
            activeTab === 'shortcuts'
              ? 'border-indigo-700 bg-indigo-500 text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-indigo-50'
          }`}
        >
          <Zap size={16} />
          <span>Phần 2: Phản xạ phím tắt (Ctrl+C/V/Z/S)</span>
          {shortcutProg?.completed && <StarRating stars={shortcutProg.stars} size={14} />}
        </button>
      </div>

      {/* PART 1: MINI WORD EDITOR */}
      {activeTab === 'editor' && (
        <div className="mt-6">
          {editorWon ? (
            <LevelSuccessCard
              title="Trình bày văn bản đẹp xuất sắc!"
              subtitle="Con đã định dạng đúng tất cả 5 yêu cầu bằng thanh công cụ và phím tắt Ctrl+B/I/U!"
              stars={3}
              onReplay={resetEditor}
              onNext={() => setActiveTab('shortcuts')}
              nextLabel="Sang Phần 2: Phản xạ phím tắt"
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left: Target Sample + Automated Grading Checklist */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-3xl border-2 border-indigo-200 bg-indigo-50/50 p-5">
                  <p className="text-xs font-extrabold text-indigo-800">Đề bài mẫu cần trình bày giống hệt:</p>
                  <div className="mt-3 rounded-2xl border border-indigo-200 bg-white p-4 space-y-2 text-base">
                    <p className="text-center font-bold text-rose-600">BÀI THƠ MÙA XUÂN</p>
                    <p className="italic text-slate-900">Mùa xuân đến rồi hoa đào nở thắm,</p>
                    <p className="underline text-slate-900">Chim én rộn ràng bay lượn trên cao,</p>
                    <p className="text-sky-600">Em chăm chỉ học tập thật ngoan.</p>
                  </div>
                </div>

                <div className="rounded-3xl border-2 border-slate-200 bg-white p-5">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Chấm điểm tự động ({checks.filter((c) => c.ok).length}/{checks.length})
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm font-bold">
                    {checks.map((c) => (
                      <li
                        key={c.id}
                        className={`flex items-start gap-2 ${c.ok ? 'text-emerald-700' : 'text-slate-600'}`}
                      >
                        {c.ok ? (
                          <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-500" />
                        ) : (
                          <Circle size={18} className="shrink-0 mt-0.5 text-slate-300" />
                        )}
                        <span>{c.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Interactive Mini Word Processor */}
              <div className="lg:col-span-7">
                <div
                  className="overflow-hidden rounded-3xl border-2 border-indigo-200 bg-white shadow-xs"
                  data-testid="mini-word-editor"
                >
                  {/* Toolbar */}
                  <div className="flex flex-wrap items-center gap-1.5 border-b border-indigo-100 bg-indigo-50/70 px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => updateSelected((l) => ({ ...l, bold: !l.bold }))}
                      aria-label="In đậm Ctrl+B"
                      title="In đậm (Ctrl+B)"
                      className={`inline-flex h-9 items-center gap-1 rounded-xl border-2 px-2.5 text-xs font-bold whitespace-nowrap ${
                        selectedLine.bold
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-indigo-50'
                      }`}
                    >
                      <Bold size={15} />
                      <span>Đậm</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateSelected((l) => ({ ...l, italic: !l.italic }))}
                      aria-label="In nghiêng Ctrl+I"
                      title="In nghiêng (Ctrl+I)"
                      className={`inline-flex h-9 items-center gap-1 rounded-xl border-2 px-2.5 text-xs font-bold whitespace-nowrap ${
                        selectedLine.italic
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-indigo-50'
                      }`}
                    >
                      <Italic size={15} />
                      <span>Nghiêng</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateSelected((l) => ({ ...l, underline: !l.underline }))}
                      aria-label="Gạch chân Ctrl+U"
                      title="Gạch chân (Ctrl+U)"
                      className={`inline-flex h-9 items-center gap-1 rounded-xl border-2 px-2.5 text-xs font-bold whitespace-nowrap ${
                        selectedLine.underline
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-indigo-50'
                      }`}
                    >
                      <Underline size={15} />
                      <span>Gạch chân</span>
                    </button>

                    <div className="mx-0.5 h-5 w-px bg-indigo-200" aria-hidden="true" />

                    <button
                      type="button"
                      onClick={() => updateSelected((l) => ({ ...l, align: 'left' }))}
                      aria-label="Căn trái"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 ${
                        selectedLine.align === 'left'
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      <AlignLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSelected((l) => ({ ...l, align: 'center' }))}
                      aria-label="Căn giữa"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 ${
                        selectedLine.align === 'center'
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      <AlignCenter size={16} />
                    </button>

                    <div className="mx-0.5 h-5 w-px bg-indigo-200" aria-hidden="true" />

                    {/* Text colors */}
                    {(
                      [
                        { id: 'slate', label: 'Đen', dot: 'bg-slate-800' },
                        { id: 'rose', label: 'Đỏ', dot: 'bg-rose-600' },
                        { id: 'sky', label: 'Xanh', dot: 'bg-sky-600' },
                        { id: 'emerald', label: 'Lá', dot: 'bg-emerald-600' },
                      ] as const
                    ).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => updateSelected((l) => ({ ...l, color: c.id }))}
                        aria-label={`Đổi màu chữ ${c.label}`}
                        title={`Màu chữ ${c.label}`}
                        className={`inline-flex h-9 items-center gap-1 rounded-xl border-2 px-2 text-xs font-bold whitespace-nowrap ${
                          selectedLine.color === c.id
                            ? 'border-indigo-600 bg-white ring-2 ring-indigo-200'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <span className={`h-3 w-3 rounded-full ${c.dot}`} />
                        <span>{c.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Selectable Document Paper */}
                  <div className="p-6">
                    <p className="mb-3 text-xs font-bold text-slate-500">
                      Bước 1: Bấm chọn dòng muốn sửa (đang chọn:{' '}
                      <strong className="text-indigo-700">{selectedLine.label}</strong>) · Bước 2: Bấm nút định dạng hoặc phím tắt Ctrl+B / Ctrl+I / Ctrl+U.
                    </p>

                    <div className="space-y-3 rounded-2xl border-2 border-slate-200 bg-[#FFFDF7] p-5">
                      {lines.map((line) => {
                        const isSelected = line.id === selectedId;
                        return (
                          <button
                            key={line.id}
                            type="button"
                            onClick={() => {
                              playClickSound();
                              setSelectedId(line.id);
                            }}
                            className={`block w-full rounded-xl border-2 px-4 py-3 text-lg transition-colors ${
                              line.align === 'center' ? 'text-center' : 'text-left'
                            } ${line.bold ? 'font-extrabold' : 'font-medium'} ${
                              line.italic ? 'italic' : ''
                            } ${line.underline ? 'underline underline-offset-4' : ''} ${
                              COLOR_CLASS[line.color]
                            } ${
                              isSelected
                                ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-200'
                                : 'border-transparent hover:border-slate-200 hover:bg-white'
                            }`}
                          >
                            {line.text}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PART 2: SHORTCUT REFLEX MINI-GAME */}
      {activeTab === 'shortcuts' && (
        <div className="mt-6 space-y-5">
          {shortcutWon ? (
            <LevelSuccessCard
              title="Cao Thủ Phím Tắt!"
              subtitle="Con đã phản xạ chính xác tất cả các tổ hợp phím Ctrl thông dụng nhất!"
              stars={3}
              metrics={[
                { label: 'Phím tắt đã thuộc', value: `${SHORTCUT_CHALLENGES.length}/${SHORTCUT_CHALLENGES.length}` },
              ]}
              onReplay={resetShortcuts}
            />
          ) : (
            <>
              <div className="rounded-3xl border-2 border-indigo-200 bg-white p-6 text-center shadow-xs">
                <p className="text-sm font-bold text-indigo-700">
                  Câu hỏi {shortcutIdx + 1}/{SHORTCUT_CHALLENGES.length}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {SHORTCUT_CHALLENGES[shortcutIdx].actionName}
                </h2>
                <p className="mt-2 text-base font-semibold text-slate-600">
                  {SHORTCUT_CHALLENGES[shortcutIdx].description}
                </p>

                <p className="mt-5 text-xs font-bold text-slate-500">
                  Nhấn tổ hợp phím trên bàn phím thật HOẶC bấm chọn nút phím tắt đúng bên dưới:
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {SHORTCUT_CHALLENGES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleShortcutAttempt(item.keyChar)}
                      className="btn-3d rounded-2xl border-2 border-indigo-200 border-b-4 bg-indigo-50/60 px-4 py-4 font-mono text-lg font-extrabold text-indigo-900 hover:bg-indigo-100"
                    >
                      {item.display}
                    </button>
                  ))}
                </div>
              </div>

              <MascotGuide message={shortcutMsg} mood={shortcutMood} compact />
            </>
          )}
        </div>
      )}
    </div>
  );
};
