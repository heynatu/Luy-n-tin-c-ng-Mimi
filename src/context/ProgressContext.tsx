import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { LessonProgress, StudentProgressState } from '../types/curriculum';
import { setGlobalSoundEnabled } from '../utils/sound';

const STORAGE_KEY = 'tin_hoc_vui_progress_v1';

const DEFAULT_STATE: StudentProgressState = {
  studentName: 'Bạn Nhỏ',
  soundEnabled: true,
  lessons: {},
  bestRocketWpm: 0,
};

function loadInitialState(): StudentProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    return {
      studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim() ? parsed.studentName : DEFAULT_STATE.studentName,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      lessons: parsed.lessons && typeof parsed.lessons === 'object' ? parsed.lessons : {},
      bestRocketWpm: typeof parsed.bestRocketWpm === 'number' ? parsed.bestRocketWpm : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface ProgressContextValue {
  state: StudentProgressState;
  toggleSound: () => void;
  setStudentName: (name: string) => void;
  recordLessonResult: (
    lessonKey: string,
    stars: number,
    metrics?: { wpm?: number; accuracy?: number },
  ) => void;
  recordRocketWpm: (wpm: number) => void;
  resetProgress: (newStudentName?: string) => void;
  getLessonProgress: (lessonKey: string) => LessonProgress | undefined;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudentProgressState>(loadInitialState);

  useEffect(() => {
    setGlobalSoundEnabled(state.soundEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const setStudentName = useCallback((name: string) => {
    const clean = name.trim() || 'Bạn Nhỏ';
    setState((prev) => ({ ...prev, studentName: clean }));
  }, []);

  const recordLessonResult = useCallback(
    (lessonKey: string, stars: number, metrics?: { wpm?: number; accuracy?: number }) => {
      const clampedStars = Math.max(1, Math.min(3, Math.round(stars)));
      setState((prev) => {
        const existing = prev.lessons[lessonKey];
        const nextEntry: LessonProgress = {
          completed: true,
          stars: Math.max(existing?.stars ?? 0, clampedStars),
          bestWpm:
            metrics?.wpm !== undefined
              ? Math.max(existing?.bestWpm ?? 0, metrics.wpm)
              : existing?.bestWpm,
          bestAccuracy:
            metrics?.accuracy !== undefined
              ? Math.max(existing?.bestAccuracy ?? 0, metrics.accuracy)
              : existing?.bestAccuracy,
          completedAt: new Date().toISOString(),
        };
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [lessonKey]: nextEntry,
          },
        };
      });
    },
    [],
  );

  const recordRocketWpm = useCallback((wpm: number) => {
    setState((prev) => ({
      ...prev,
      bestRocketWpm: Math.max(prev.bestRocketWpm, wpm),
    }));
  }, []);

  const resetProgress = useCallback((newStudentName?: string) => {
    const nextState: StudentProgressState = {
      studentName: newStudentName?.trim() || 'Bạn Nhỏ',
      soundEnabled: true,
      lessons: {},
      bestRocketWpm: 0,
    };
    setState(nextState);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore
    }
  }, []);

  const getLessonProgress = useCallback(
    (lessonKey: string) => state.lessons[lessonKey],
    [state.lessons],
  );

  return (
    <ProgressContext.Provider
      value={{
        state,
        toggleSound,
        setStudentName,
        recordLessonResult,
        recordRocketWpm,
        resetProgress,
        getLessonProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
