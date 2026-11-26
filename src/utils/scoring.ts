import type { BadgeDefinition, GradeId, ModuleCardMeta, StudentProgressState } from '../types/curriculum';

export function calculateWpm(correctChars: number, elapsedMs: number): number {
  if (correctChars <= 0 || elapsedMs <= 0) return 0;
  const minutes = Math.max(elapsedMs / 60000, 1 / 60); // minimum 1 second denominator to avoid spikes
  return Math.round(correctChars / 5 / minutes);
}

export function calculateAccuracy(correctPresses: number, totalPresses: number): number {
  if (totalPresses <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((correctPresses / totalPresses) * 100)));
}

export function calculateTypingStars(accuracy: number, wpm: number, minWpmForThree = 12): number {
  if (accuracy >= 92 && wpm >= minWpmForThree) return 3;
  if (accuracy >= 80) return 2;
  return 1;
}

export function calculateQuizStars(correctCount: number, totalCount: number): number {
  if (totalCount <= 0) return 1;
  const ratio = correctCount / totalCount;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.65) return 2;
  return 1;
}

export const ALL_MODULES: ModuleCardMeta[] = [
  // Khối Lớp 3
  {
    id: 'g3-mouse',
    grade: 3,
    code: 'Bài 3.1',
    title: 'Luyện Thao Tác Chuột',
    subtitle: '5 kỹ năng chuẩn: Di chuyển, Nháy trái, Nháy đúp, Nháy phải và Kéo thả.',
    path: '/lop-3/chuot',
    lessonKeys: ['g3-mouse-1', 'g3-mouse-2', 'g3-mouse-3', 'g3-mouse-4', 'g3-mouse-5'],
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-200',
    accentText: 'text-sky-800',
  },
  {
    id: 'g3-typing',
    grade: 3,
    code: 'Bài 3.2',
    title: 'Luyện Gõ 10 Ngón Khoa Học',
    subtitle: 'Bàn phím ảo đồng bộ màu 10 ngón tay từ hàng cơ sở đến gõ câu ngắn.',
    path: '/lop-3/ban-phim',
    lessonKeys: ['g3-typing-1', 'g3-typing-2', 'g3-typing-3', 'g3-typing-4', 'g3-typing-5'],
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    accentText: 'text-emerald-800',
  },
  // Khối Lớp 4
  {
    id: 'g4-vietnamese',
    grade: 4,
    code: 'Bài 4.1',
    title: 'Gõ Tiếng Việt Có Dấu',
    subtitle: 'Thực hành kiểu gõ Telex & VNI từ từng chữ đơn đến ca dao, tục ngữ.',
    path: '/lop-4/tieng-viet',
    lessonKeys: ['g4-vn-1', 'g4-vn-2', 'g4-vn-3'],
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200',
    accentText: 'text-amber-800',
  },
  {
    id: 'g4-files',
    grade: 4,
    code: 'Bài 4.2',
    title: 'Quản Lý Tệp & Thư Mục',
    subtitle: 'Tạo thư mục mới, đổi tên, sắp xếp bài học đúng chỗ và dọn tệp rác.',
    path: '/lop-4/tep-thu-muc',
    lessonKeys: ['g4-files-1'],
    accentBg: 'bg-orange-50',
    accentBorder: 'border-orange-200',
    accentText: 'text-orange-800',
  },
  {
    id: 'g4-safety',
    grade: 4,
    code: 'Bài 4.3',
    title: 'An Toàn Trên Internet',
    subtitle: 'Xử lý tình huống thông minh để bảo vệ tài khoản và ứng xử văn minh.',
    path: '/lop-4/an-toan-mang',
    lessonKeys: ['g4-safety-1'],
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-200',
    accentText: 'text-rose-800',
  },
  // Khối Lớp 5
  {
    id: 'g5-editor',
    grade: 5,
    code: 'Bài 5.1',
    title: 'Soạn Thảo & Phím Tắt',
    subtitle: 'Định dạng văn bản (In đậm, Nghiêng, Gạch chân, Căn giữa) & phản xạ Ctrl+C/V/Z/S.',
    path: '/lop-5/soan-thao',
    lessonKeys: ['g5-editor-1', 'g5-shortcuts-1'],
    accentBg: 'bg-indigo-50',
    accentBorder: 'border-indigo-200',
    accentText: 'text-indigo-800',
  },
  {
    id: 'g5-coding',
    grade: 5,
    code: 'Bài 5.2',
    title: 'Lập Trình Kéo-Thả Mê Cung',
    subtitle: 'Ghép khối lệnh tuần tự và vòng lặp dẫn Robot vượt mê cung 5×5.',
    path: '/lop-5/lap-trinh',
    lessonKeys: ['g5-maze-1', 'g5-maze-2', 'g5-maze-3', 'g5-maze-4', 'g5-maze-5'],
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-200',
    accentText: 'text-violet-800',
  },
  {
    id: 'g5-rocket',
    grade: 5,
    code: 'Bài 5.3',
    title: 'Thử Thách Đua Tên Lửa',
    subtitle: 'Gõ nhanh đoạn văn tiếng Việt đưa tên lửa bay qua vũ trụ về đích.',
    path: '/lop-5/dua-ten-lua',
    lessonKeys: ['g5-rocket-1'],
    accentBg: 'bg-cyan-50',
    accentBorder: 'border-cyan-200',
    accentText: 'text-cyan-800',
  },
];

export function getGradeStats(state: StudentProgressState, grade: GradeId): {
  completedLessons: number;
  totalLessons: number;
  earnedStars: number;
  maxStars: number;
  percent: number;
} {
  const gradeModules = ALL_MODULES.filter((m) => m.grade === grade);
  const keys = gradeModules.flatMap((m) => m.lessonKeys);
  const completedLessons = keys.filter((k) => state.lessons[k]?.completed).length;
  const earnedStars = keys.reduce((sum, k) => sum + (state.lessons[k]?.stars ?? 0), 0);
  const totalLessons = keys.length;
  const maxStars = totalLessons * 3;
  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
  return { completedLessons, totalLessons, earnedStars, maxStars, percent };
}

export function getTotalStars(state: StudentProgressState): number {
  return Object.values(state.lessons).reduce((sum, item) => sum + (item.stars ?? 0), 0);
}

export function getRocketSpeedTier(wpm: number): {
  title: string;
  description: string;
} {
  if (wpm >= 35) {
    return {
      title: 'Tên Lửa Ánh Sáng',
      description: 'Tốc độ siêu đỉnh! Con gõ nhanh như phi hành gia chuyên nghiệp.',
    };
  }
  if (wpm >= 20) {
    return {
      title: 'Tên Lửa Siêu Thanh',
      description: 'Tuyệt vời! Ngón tay con lướt trên bàn phím rất nhịp nhàng.',
    };
  }
  return {
    title: 'Tàu Vũ Trụ Khám Phá',
    description: 'Hoàn thành xuất sắc chuyến bay đầu tiên! Luyện thêm để bay nhanh hơn nhé.',
  };
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'mouse-wizard',
    title: 'Phù Thủy Chuột',
    description: 'Hoàn thành cả 5 cấp độ luyện thao tác chuột Lớp 3.',
    grade: 3,
    accentColor: '#0284C7',
    iconKey: 'mouse',
    isUnlocked: (s) =>
      ['g3-mouse-1', 'g3-mouse-2', 'g3-mouse-3', 'g3-mouse-4', 'g3-mouse-5'].every(
        (k) => s.lessons[k]?.completed,
      ),
  },
  {
    id: 'keyboard-king',
    title: 'Vua Bàn Phím',
    description: 'Hoàn thành từ 3 cấp độ gõ 10 ngón trở lên ở Lớp 3.',
    grade: 3,
    accentColor: '#059669',
    iconKey: 'keyboard',
    isUnlocked: (s) =>
      ['g3-typing-1', 'g3-typing-2', 'g3-typing-3', 'g3-typing-4', 'g3-typing-5'].filter(
        (k) => s.lessons[k]?.completed,
      ).length >= 3,
  },
  {
    id: 'vietnamese-master',
    title: 'Bậc Thầy Tiếng Việt',
    description: 'Hoàn thành bài gõ tiếng Việt có dấu Telex/VNI ở Lớp 4.',
    grade: 4,
    accentColor: '#D97706',
    iconKey: 'vietnamese',
    isUnlocked: (s) =>
      ['g4-vn-1', 'g4-vn-2', 'g4-vn-3'].some((k) => s.lessons[k]?.completed),
  },
  {
    id: 'folder-keeper',
    title: 'Nhà Quản Lý Tệp',
    description: 'Hoàn thành xuất sắc nhiệm vụ sắp xếp tệp và thư mục Lớp 4.',
    grade: 4,
    accentColor: '#EA580C',
    iconKey: 'folder',
    isUnlocked: (s) => Boolean(s.lessons['g4-files-1']?.completed),
  },
  {
    id: 'cyber-knight',
    title: 'Hiệp Sĩ An Toàn Mạng',
    description: 'Vượt qua thử thách An toàn trên Internet Lớp 4.',
    grade: 4,
    accentColor: '#E11D48',
    iconKey: 'shield',
    isUnlocked: (s) => Boolean(s.lessons['g4-safety-1']?.completed),
  },
  {
    id: 'young-editor',
    title: 'Biên Tập Viên Nhí',
    description: 'Hoàn thành cả bài Soạn thảo văn bản và Phản xạ phím tắt Lớp 5.',
    grade: 5,
    accentColor: '#4F46E5',
    iconKey: 'editor',
    isUnlocked: (s) =>
      Boolean(s.lessons['g5-editor-1']?.completed && s.lessons['g5-shortcuts-1']?.completed),
  },
  {
    id: 'young-coder',
    title: 'Lập Trình Viên Nhí',
    description: 'Giải thành công ít nhất 3 màn mê cung lập trình kéo-thả Lớp 5.',
    grade: 5,
    accentColor: '#7C3AED',
    iconKey: 'robot',
    isUnlocked: (s) =>
      ['g5-maze-1', 'g5-maze-2', 'g5-maze-3', 'g5-maze-4', 'g5-maze-5'].filter(
        (k) => s.lessons[k]?.completed,
      ).length >= 3,
  },
  {
    id: 'rocket-astronaut',
    title: 'Phi Hành Gia Tốc Độ',
    description: 'Hoàn thành chuyến bay Đua Tên Lửa gõ nhanh ở Lớp 5.',
    grade: 5,
    accentColor: '#0891B2',
    iconKey: 'rocket',
    isUnlocked: (s) => Boolean(s.lessons['g5-rocket-1']?.completed),
  },
];
