export type GradeId = 3 | 4 | 5;

export type FingerId =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'thumbs'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export type TypingMethod = 'telex' | 'vni';

export interface LessonProgress {
  completed: boolean;
  stars: number; // 0 to 3
  bestWpm?: number;
  bestAccuracy?: number;
  completedAt?: string;
}

export interface StudentProgressState {
  studentName: string;
  soundEnabled: boolean;
  lessons: Record<string, LessonProgress>;
  bestRocketWpm: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  grade: GradeId;
  accentColor: string;
  iconKey:
    | 'mouse'
    | 'keyboard'
    | 'vietnamese'
    | 'folder'
    | 'shield'
    | 'editor'
    | 'robot'
    | 'rocket';
  isUnlocked: (state: StudentProgressState) => boolean;
}

export interface ModuleCardMeta {
  id: string;
  grade: GradeId;
  code: string;
  title: string;
  subtitle: string;
  path: string;
  lessonKeys: string[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
}

export type MascotMood = 'happy' | 'cheering' | 'thinking' | 'encouraging';
