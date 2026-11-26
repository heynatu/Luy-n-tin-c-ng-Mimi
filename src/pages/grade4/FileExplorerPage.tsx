import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Folder,
  FolderPlus,
  FileText,
  Image as ImageIcon,
  Trash2,
  Pencil,
  RotateCcw,
  CheckCircle2,
  Circle,
  FolderOpen,
  ArrowUpLeft,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { MascotGuide } from '../../components/svg/Mascot';
import { LevelSuccessCard } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playMistakeSound,
  playSuccessFanfare,
} from '../../utils/sound';

interface SimFolder {
  id: string;
  name: string;
  isSystemSubject?: boolean;
}

interface SimFile {
  id: string;
  name: string;
  kind: 'doc' | 'image' | 'trash';
  folderId: string | null; // null = root folder
  expectedFolderMatch?: 'toan' | 'tieng-viet' | 'tin-hoc';
  deleted?: boolean;
}

const INITIAL_FOLDERS: SimFolder[] = [
  { id: 'folder-toan', name: 'Toán', isSystemSubject: true },
  { id: 'folder-tv', name: 'Tiếng Việt', isSystemSubject: true },
];

const INITIAL_FILES: SimFile[] = [
  {
    id: 'f-toan',
    name: 'Bai_tap_phep_nhan.docx',
    kind: 'doc',
    folderId: null,
    expectedFolderMatch: 'toan',
  },
  {
    id: 'f-tv',
    name: 'Tap_lam_van_ta_cay.docx',
    kind: 'doc',
    folderId: null,
    expectedFolderMatch: 'tieng-viet',
  },
  {
    id: 'f-tin',
    name: 'Hinh_chu_meo_ve_Paint.png',
    kind: 'image',
    folderId: null,
    expectedFolderMatch: 'tin-hoc',
  },
  {
    id: 'f-trash-1',
    name: 'rac_tam_thoi.tmp',
    kind: 'trash',
    folderId: null,
  },
  {
    id: 'f-trash-2',
    name: 'ban_nhap_loi.txt',
    kind: 'trash',
    folderId: null,
  },
];

function isTinHocFolderName(name: string): boolean {
  const normalized = name
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return normalized === 'tin hoc' || normalized === 'tinhoc';
}

export const FileExplorerPage: React.FC = () => {
  const { recordLessonResult } = useProgress();
  const [folders, setFolders] = useState<SimFolder[]>(INITIAL_FOLDERS);
  const [files, setFiles] = useState<SimFile[]>(INITIAL_FILES);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [renamingFolderId, setRenamingFolderId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [createdFolderDone, setCreatedFolderDone] = useState(false);
  const [finished, setFinished] = useState(false);
  const [mascotMsg, setMascotMsg] = useState(
    'Hãy làm theo 4 nhiệm vụ bên phải: Tạo thư mục mới, đổi tên thành "Tin học", kéo các tệp vào đúng thư mục môn học và xóa 2 tệp rác nhé!',
  );
  const [mascotMood, setMascotMood] = useState<'happy' | 'cheering' | 'encouraging'>('happy');

  const tinHocFolder = folders.find((f) => isTinHocFolderName(f.name));
  const renamedDone = Boolean(tinHocFolder);

  const checkAllDone = (
    nextFolders: SimFolder[],
    nextFiles: SimFile[],
    createdFlag: boolean,
  ) => {
    const tinFolder = nextFolders.find((f) => isTinHocFolderName(f.name));
    const toanOk = nextFiles.find((f) => f.id === 'f-toan')?.folderId === 'folder-toan';
    const tvOk = nextFiles.find((f) => f.id === 'f-tv')?.folderId === 'folder-tv';
    const tinOk = Boolean(tinFolder) && nextFiles.find((f) => f.id === 'f-tin')?.folderId === tinFolder?.id;
    const trashOk = nextFiles
      .filter((f) => f.kind === 'trash')
      .every((f) => f.deleted);

    if (createdFlag && tinFolder && toanOk && tvOk && tinOk && trashOk) {
      playSuccessFanfare();
      recordLessonResult('g4-files-1', 3);
      setFinished(true);
      setMascotMood('cheering');
      setMascotMsg('Xuất sắc! Thư mục học tập của con gọn gàng ngăn nắp như chuyên gia vậy!');
    }
  };

  const resetExplorer = () => {
    playClickSound();
    setFolders(INITIAL_FOLDERS);
    setFiles(INITIAL_FILES);
    setCurrentFolderId(null);
    setRenamingFolderId(null);
    setSelectedFileId(null);
    setCreatedFolderDone(false);
    setFinished(false);
    setMascotMood('happy');
    setMascotMsg(
      'Bắt đầu lại từ đầu! Bước 1: Bấm nút "Tạo thư mục mới" để tạo một thư mục nhé.',
    );
  };

  const handleCreateFolder = () => {
    if (currentFolderId !== null) {
      setCurrentFolderId(null);
    }
    const newId = `folder-new-${Date.now()}`;
    const newFolder: SimFolder = { id: newId, name: 'Thư mục mới' };
    const nextFolders = [...folders, newFolder];
    setFolders(nextFolders);
    setCreatedFolderDone(true);
    setRenamingFolderId(newId);
    setRenameDraft('Thư mục mới');
    playCorrectSound();
    setMascotMood('cheering');
    setMascotMsg(
      'Tuyệt vời! Con đã tạo được thư mục mới. Bây giờ hãy đổi tên nó thành "Tin học" rồi bấm Lưu nhé!',
    );
  };

  const handleConfirmRename = (folderId: string) => {
    const clean = renameDraft.trim();
    if (!clean) return;
    const nextFolders = folders.map((f) => (f.id === folderId ? { ...f, name: clean } : f));
    setFolders(nextFolders);
    setRenamingFolderId(null);
    if (isTinHocFolderName(clean)) {
      playCorrectSound();
      setMascotMood('cheering');
      setMascotMsg(
        'Chuẩn luôn! Giờ con hãy kéo thả (hoặc chọn tệp rồi bấm Chuyển vào thư mục) để xếp 3 tệp bài học vào đúng môn nhé!',
      );
    } else {
      playClickSound();
      setMascotMood('encouraging');
      setMascotMsg('Tên đã được đổi, nhưng nhiệm vụ cần đặt tên thư mục là "Tin học" nhé!');
    }
    checkAllDone(nextFolders, files, createdFolderDone);
  };

  const handleMoveFileToFolder = (fileId: string, targetFolderId: string) => {
    const file = files.find((f) => f.id === fileId);
    const folder = folders.find((f) => f.id === targetFolderId);
    if (!file || !folder) return;

    if (file.kind === 'trash') {
      playMistakeSound();
      setMascotMood('encouraging');
      setMascotMsg('Đây là tệp rác! Con đừng cất vào thư mục học tập, hãy bấm nút Xóa (Thùng rác) nhé.');
      return;
    }

    const isRightTarget =
      (file.expectedFolderMatch === 'toan' && targetFolderId === 'folder-toan') ||
      (file.expectedFolderMatch === 'tieng-viet' && targetFolderId === 'folder-tv') ||
      (file.expectedFolderMatch === 'tin-hoc' && isTinHocFolderName(folder.name));

    if (!isRightTarget) {
      playMistakeSound();
      setMascotMood('encouraging');
      setMascotMsg(
        `Tệp "${file.name}" chưa hợp với thư mục "${folder.name}". Con xem lại tên tệp xem thuộc môn nào nhé!`,
      );
      return;
    }

    playCorrectSound();
    const nextFiles = files.map((f) =>
      f.id === fileId ? { ...f, folderId: targetFolderId } : f,
    );
    setFiles(nextFiles);
    setSelectedFileId(null);
    setMascotMood('cheering');
    setMascotMsg(`Giỏi lắm! Đã xếp "${file.name}" vào thư mục "${folder.name}"!`);
    checkAllDone(folders, nextFiles, createdFolderDone);
  };

  const handleDeleteFile = (fileId: string) => {
    const file = files.find((f) => f.id === fileId);
    if (!file) return;

    if (file.kind !== 'trash') {
      playMistakeSound();
      setMascotMood('encouraging');
      setMascotMsg(
        `Khoan đã! "${file.name}" là tệp bài học quan trọng, đừng xóa mà hãy xếp vào thư mục môn học nhé!`,
      );
      return;
    }

    playCorrectSound();
    const nextFiles = files.map((f) => (f.id === fileId ? { ...f, deleted: true } : f));
    setFiles(nextFiles);
    setSelectedFileId(null);
    setMascotMood('cheering');
    setMascotMsg(`Đã dọn sạch tệp rác "${file.name}" vào Thùng rác!`);
    checkAllDone(folders, nextFiles, createdFolderDone);
  };

  // Mission completion flags
  const toanSorted = files.find((f) => f.id === 'f-toan')?.folderId === 'folder-toan';
  const tvSorted = files.find((f) => f.id === 'f-tv')?.folderId === 'folder-tv';
  const tinSorted = Boolean(tinHocFolder) && files.find((f) => f.id === 'f-tin')?.folderId === tinHocFolder?.id;
  const allFilesSorted = toanSorted && tvSorted && tinSorted;
  const trashCleaned = files.filter((f) => f.kind === 'trash').every((f) => f.deleted);

  const visibleFiles = files.filter((f) => !f.deleted && f.folderId === currentFolderId);
  const currentFolderObj = folders.find((f) => f.id === currentFolderId) ?? null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-4"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-700 hover:text-orange-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 4
        </Link>

        <button
          type="button"
          onClick={resetExplorer}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Làm lại từ đầu
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 4.2: Mô Phỏng Quản Lý Tệp & Thư Mục
      </h1>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Mini File Explorer Window */}
        <div className="lg:col-span-8">
          {finished ? (
            <LevelSuccessCard
              title="Hoàn thành nhiệm vụ Quản lý Tệp & Thư mục!"
              subtitle="Con đã thành thạo kỹ năng tạo thư mục, đổi tên, sắp xếp tệp và dọn rác thật ngăn nắp!"
              stars={3}
              onReplay={resetExplorer}
            />
          ) : (
            <div
              className="overflow-hidden rounded-3xl border-2 border-orange-200 bg-white shadow-sm"
              data-testid="mini-file-explorer"
            >
              {/* Window Titlebar & Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 bg-orange-50/80 px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-orange-950">
                  <FolderOpen size={20} className="text-orange-500" />
                  <span>
                    Máy tính của em &gt; Thư mục Học tập
                    {currentFolderObj ? ` > ${currentFolderObj.name}` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {currentFolderId !== null && (
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setCurrentFolderId(null);
                      }}
                      className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <ArrowUpLeft size={15} />
                      Quay ra ngoài
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCreateFolder}
                    className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-b-4 border-orange-700 bg-orange-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-orange-600"
                  >
                    <FolderPlus size={16} />
                    Tạo thư mục mới
                  </button>
                </div>
              </div>

              {/* Explorer Workspace */}
              <div className="p-5 space-y-6">
                {/* Folders Row (only at root) */}
                {currentFolderId === null && (
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      Thư mục (Kéo tệp thả vào thư mục, hoặc nháy đúp để mở xem bên trong):
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {folders.map((folder) => {
                        const isRenaming = renamingFolderId === folder.id;
                        const fileCount = files.filter(
                          (f) => !f.deleted && f.folderId === folder.id,
                        ).length;

                        return (
                          <div
                            key={folder.id}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.preventDefault();
                              const draggedFileId =
                                e.dataTransfer.getData('text/plain') || selectedFileId;
                              if (draggedFileId) handleMoveFileToFolder(draggedFileId, folder.id);
                            }}
                            onDoubleClick={() => {
                              if (!isRenaming) {
                                playClickSound();
                                setCurrentFolderId(folder.id);
                              }
                            }}
                            className={`rounded-2xl border-2 p-3.5 transition-colors ${
                              selectedFileId
                                ? 'border-dashed border-sky-400 bg-sky-50/50 hover:bg-sky-100/60'
                                : 'border-amber-200 bg-amber-50/40 hover:bg-amber-50'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Folder size={34} className="shrink-0 fill-amber-300 text-amber-600" />
                                <div className="min-w-0">
                                  {isRenaming ? (
                                    <form
                                      onSubmit={(e) => {
                                        e.preventDefault();
                                        handleConfirmRename(folder.id);
                                      }}
                                      className="flex items-center gap-1"
                                    >
                                      <input
                                        type="text"
                                        autoFocus
                                        aria-label="Nhập tên mới cho thư mục"
                                        value={renameDraft}
                                        onChange={(e) => setRenameDraft(e.target.value)}
                                        className="w-28 rounded-lg border-2 border-sky-400 bg-white px-2 py-1 text-xs font-bold text-slate-900 focus:outline-none"
                                      />
                                      <button
                                        type="submit"
                                        className="rounded-lg bg-sky-500 px-2 py-1 text-xs font-bold text-white hover:bg-sky-600"
                                      >
                                        Lưu
                                      </button>
                                    </form>
                                  ) : (
                                    <>
                                      <p className="truncate text-sm font-extrabold text-slate-900">
                                        {folder.name}
                                      </p>
                                      <p className="text-xs font-semibold text-slate-500 font-mono tabular-nums">
                                        {fileCount} tệp
                                      </p>
                                    </>
                                  )}
                                </div>
                              </div>

                              {!folder.isSystemSubject && !isRenaming && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    playClickSound();
                                    setRenamingFolderId(folder.id);
                                    setRenameDraft(folder.name);
                                  }}
                                  aria-label={`Đổi tên thư mục ${folder.name}`}
                                  title="Đổi tên thư mục"
                                  className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-sky-700"
                                >
                                  <Pencil size={15} />
                                </button>
                              )}
                            </div>

                            {selectedFileId && !isRenaming && (
                              <button
                                type="button"
                                onClick={() => handleMoveFileToFolder(selectedFileId, folder.id)}
                                className="mt-2.5 w-full rounded-xl bg-sky-500 py-1.5 text-xs font-bold text-white hover:bg-sky-600"
                              >
                                Chuyển tệp vào "{folder.name}"
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Files List */}
                <div>
                  <p className="text-xs font-bold text-slate-500">
                    {currentFolderId === null
                      ? 'Các tệp đang nằm ngoài (Kéo vào thư mục hoặc bấm chọn tệp để chuyển):'
                      : `Các tệp bên trong thư mục "${currentFolderObj?.name}":`}
                  </p>

                  {visibleFiles.length === 0 ? (
                    <div className="mt-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm font-bold text-slate-500">
                      {currentFolderId === null
                        ? 'Tuyệt vời! Không còn tệp nào nằm bừa bộn bên ngoài!'
                        : 'Thư mục này chưa có tệp nào. Hãy quay ra ngoài để chuyển tệp vào nhé!'}
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2.5">
                      {visibleFiles.map((file) => {
                        const isSelected = selectedFileId === file.id;
                        return (
                          <div
                            key={file.id}
                            draggable={currentFolderId === null}
                            onDragStart={(e) => {
                              e.dataTransfer.setData('text/plain', file.id);
                              setSelectedFileId(file.id);
                            }}
                            className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 transition-colors ${
                              isSelected
                                ? 'border-sky-500 bg-sky-50'
                                : 'border-slate-200 bg-white hover:bg-slate-50'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (currentFolderId !== null) return;
                                playClickSound();
                                setSelectedFileId(isSelected ? null : file.id);
                              }}
                              className="flex items-center gap-3 text-left min-w-0 flex-1"
                            >
                              {file.kind === 'image' ? (
                                <ImageIcon size={24} className="shrink-0 text-emerald-600" />
                              ) : file.kind === 'trash' ? (
                                <FileText size={24} className="shrink-0 text-slate-400" />
                              ) : (
                                <FileText size={24} className="shrink-0 text-sky-600" />
                              )}
                              <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-slate-900">
                                  {file.name}
                                </p>
                                <p className="text-xs font-semibold text-slate-500">
                                  {file.kind === 'trash'
                                    ? 'Tệp rác tạm thời'
                                    : file.kind === 'image'
                                    ? 'Tệp hình ảnh'
                                    : 'Tệp văn bản bài học'}
                                </p>
                              </div>
                            </button>

                            {currentFolderId === null && (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    playClickSound();
                                    setSelectedFileId(isSelected ? null : file.id);
                                  }}
                                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                                    isSelected
                                      ? 'bg-sky-600 text-white'
                                      : 'bg-sky-100 text-sky-800 hover:bg-sky-200'
                                  }`}
                                >
                                  {isSelected ? 'Đang chọn...' : 'Di chuyển'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteFile(file.id)}
                                  aria-label={`Xóa tệp ${file.name}`}
                                  className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                                >
                                  <Trash2 size={14} />
                                  Xóa
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Mission Checklist & Mascot */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border-2 border-orange-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">Danh sách 4 nhiệm vụ</h2>
            <ul className="mt-3 space-y-3 text-sm font-bold">
              <li className={`flex items-start gap-2.5 ${createdFolderDone ? 'text-emerald-700' : 'text-slate-700'}`}>
                {createdFolderDone ? <CheckCircle2 size={19} className="shrink-0 mt-0.5 text-emerald-500" /> : <Circle size={19} className="shrink-0 mt-0.5 text-slate-300" />}
                <span>1. Bấm "Tạo thư mục mới"</span>
              </li>
              <li className={`flex items-start gap-2.5 ${renamedDone ? 'text-emerald-700' : 'text-slate-700'}`}>
                {renamedDone ? <CheckCircle2 size={19} className="shrink-0 mt-0.5 text-emerald-500" /> : <Circle size={19} className="shrink-0 mt-0.5 text-slate-300" />}
                <span>2. Đổi tên thư mục mới thành "Tin học"</span>
              </li>
              <li className={`flex items-start gap-2.5 ${allFilesSorted ? 'text-emerald-700' : 'text-slate-700'}`}>
                {allFilesSorted ? <CheckCircle2 size={19} className="shrink-0 mt-0.5 text-emerald-500" /> : <Circle size={19} className="shrink-0 mt-0.5 text-slate-300" />}
                <span>3. Xếp 3 tệp bài học vào đúng thư mục Toán, Tiếng Việt, Tin học</span>
              </li>
              <li className={`flex items-start gap-2.5 ${trashCleaned ? 'text-emerald-700' : 'text-slate-700'}`}>
                {trashCleaned ? <CheckCircle2 size={19} className="shrink-0 mt-0.5 text-emerald-500" /> : <Circle size={19} className="shrink-0 mt-0.5 text-slate-300" />}
                <span>4. Xóa sạch 2 tệp rác (.tmp và .txt)</span>
              </li>
            </ul>
          </div>

          <MascotGuide message={mascotMsg} mood={mascotMood} compact />
        </aside>
      </div>
    </div>
  );
};
