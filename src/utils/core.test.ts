import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyVietnameseKey,
  getKeyHighlightInfo,
  KEYBOARD_ROWS,
  FINGER_SPECS,
} from './keyboardMap';
import {
  calculateAccuracy,
  calculateTypingStars,
  calculateWpm,
  getGradeStats,
  BADGE_DEFINITIONS,
} from './scoring';
import { executeMazeProgram, MAZE_LEVELS, type ProgramBlock } from './blockMazeEngine';
import { ensureWritableFetch, isExtensionScriptError } from './safeWindow';
import type { StudentProgressState } from '../types/curriculum';

test('ensureWritableFetch adds a safe setter when fetch is getter-only and preserves non-getter descriptors', () => {
  const originalFetch = () => 'native-fetch';
  const getterOnlyTarget: Record<string, unknown> = {};
  Object.defineProperty(getterOnlyTarget, 'fetch', {
    configurable: true,
    enumerable: true,
    get: () => originalFetch,
  });

  ensureWritableFetch(getterOnlyTarget);
  assert.equal(getterOnlyTarget.fetch, originalFetch);

  const patchedFetch = () => 'patched-fetch';
  getterOnlyTarget.fetch = patchedFetch;
  assert.equal(getterOnlyTarget.fetch, patchedFetch);

  // Prototype getter-only fetch case
  const proto = {};
  Object.defineProperty(proto, 'fetch', {
    configurable: true,
    enumerable: true,
    get: () => originalFetch,
  });
  const childTarget = Object.create(proto) as Record<string, unknown>;
  ensureWritableFetch(childTarget);
  assert.equal(childTarget.fetch, originalFetch);
  childTarget.fetch = patchedFetch;
  assert.equal(childTarget.fetch, patchedFetch);

  // Extension error detection
  assert.equal(isExtensionScriptError('chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/executors/200.js'), true);
  assert.equal(isExtensionScriptError('http://localhost:3000/src/main.tsx'), false);
});

test('10-finger scientific keyboard map assigns F and J bumps and opposite Shift finger', () => {
  const fInfo = getKeyHighlightInfo('f');
  assert.deepEqual(fInfo.fingers, ['left-index']);
  assert.equal(fInfo.needsShift, false);

  const jInfo = getKeyHighlightInfo('j');
  assert.deepEqual(jInfo.fingers, ['right-index']);

  // Uppercase 'A' (left pinky) must highlight right-pinky ShiftRight
  const upperA = getKeyHighlightInfo('A');
  assert.equal(upperA.needsShift, true);
  assert.ok(upperA.keyIds.includes('a'));
  assert.ok(upperA.keyIds.includes('ShiftRight'));
  assert.ok(upperA.fingers.includes('left-pinky'));
  assert.ok(upperA.fingers.includes('right-pinky'));

  // Uppercase 'P' (right pinky) must highlight left-pinky ShiftLeft
  const upperP = getKeyHighlightInfo('P');
  assert.ok(upperP.keyIds.includes('ShiftLeft'));
  assert.ok(upperP.fingers.includes('left-pinky'));

  // Space uses thumbs
  const spaceInfo = getKeyHighlightInfo(' ');
  assert.deepEqual(spaceInfo.fingers, ['thumbs']);

  // Verify F and J keys have isHomeBump = true
  const allKeys = KEYBOARD_ROWS.flat();
  const bumpKeys = allKeys.filter((k) => k.isHomeBump).map((k) => k.id);
  assert.deepEqual(bumpKeys.sort(), ['f', 'j']);
  assert.equal(Object.keys(FINGER_SPECS).length, 9);
});

test('Telex Vietnamese typing composer builds accented words cleanly', () => {
  const typeWord = (seq: string) =>
    seq.split('').reduce((acc, ch) => applyVietnameseKey(acc, ch, 'telex'), '');

  assert.equal(typeWord('cas'), 'cá');
  assert.equal(typeWord('baf'), 'bà');
  assert.equal(typeWord('cor'), 'cỏ');
  assert.equal(typeWord('ngax'), 'ngã');
  assert.equal(typeWord('mej'), 'mẹ');
  assert.equal(typeWord('ddi'), 'đi');
  assert.equal(typeWord('Vieetj Nam'), 'Việt Nam');
  assert.equal(typeWord('truowngf'), 'trường');
  assert.equal(typeWord('awn'), 'ăn');
});

test('VNI Vietnamese typing composer builds accented words cleanly', () => {
  const typeWord = (seq: string) =>
    seq.split('').reduce((acc, ch) => applyVietnameseKey(acc, ch, 'vni'), '');

  assert.equal(typeWord('ca1'), 'cá');
  assert.equal(typeWord('ba2'), 'bà');
  assert.equal(typeWord('co3'), 'cỏ');
  assert.equal(typeWord('nga4'), 'ngã');
  assert.equal(typeWord('me5'), 'mẹ');
  assert.equal(typeWord('d9i'), 'đi');
  assert.equal(typeWord('Vie65t'), 'Việt');
  assert.equal(typeWord('a8n'), 'ăn');
  assert.equal(typeWord('mu7a'), 'mưa');
});

test('Scoring calculations and badge unlock rules behave deterministically', () => {
  assert.equal(calculateWpm(100, 60000), 20);
  assert.equal(calculateAccuracy(19, 20), 95);
  assert.equal(calculateTypingStars(95, 18, 12), 3);
  assert.equal(calculateTypingStars(85, 10, 12), 2);
  assert.equal(calculateTypingStars(60, 8, 12), 1);

  const progress: StudentProgressState = {
    studentName: 'Bé An',
    soundEnabled: true,
    bestRocketWpm: 25,
    lessons: {
      'g3-mouse-1': { completed: true, stars: 3 },
      'g3-mouse-2': { completed: true, stars: 3 },
      'g3-mouse-3': { completed: true, stars: 3 },
      'g3-mouse-4': { completed: true, stars: 3 },
      'g3-mouse-5': { completed: true, stars: 3 },
    },
  };

  const g3Stats = getGradeStats(progress, 3);
  assert.equal(g3Stats.completedLessons, 5);
  assert.equal(g3Stats.earnedStars, 15);
  assert.equal(g3Stats.percent, 50);

  const mouseBadge = BADGE_DEFINITIONS.find((b) => b.id === 'mouse-wizard');
  assert.equal(mouseBadge?.isUnlocked(progress), true);
  const codingBadge = BADGE_DEFINITIONS.find((b) => b.id === 'young-coder');
  assert.equal(codingBadge?.isUnlocked(progress), false);
});

test('All 5 Block Coding Maze levels are solvable and detect obstacle collisions', () => {
  const mk = (type: ProgramBlock['type'], innerAction?: ProgramBlock['innerAction']): ProgramBlock => ({
    id: Math.random().toString(36).slice(2),
    type,
    innerAction,
  });

  // Level 1: 3x forward
  const r1 = executeMazeProgram(MAZE_LEVELS[0], [mk('forward'), mk('forward'), mk('forward')]);
  assert.equal(r1.won, true);

  // Level 2: 2x forward, turnRight, 2x forward
  const r2 = executeMazeProgram(MAZE_LEVELS[1], [
    mk('forward'),
    mk('forward'),
    mk('turnRight'),
    mk('forward'),
    mk('forward'),
  ]);
  assert.equal(r2.won, true);

  // Level 3: 2x forward, turnLeft, 2x forward, turnRight, forward
  const r3 = executeMazeProgram(MAZE_LEVELS[2], [
    mk('forward'),
    mk('forward'),
    mk('turnLeft'),
    mk('forward'),
    mk('forward'),
    mk('turnRight'),
    mk('forward'),
  ]);
  assert.equal(r3.won, true);

  // Level 4: repeat3(forward), turnLeft, repeat2(forward)
  const r4 = executeMazeProgram(MAZE_LEVELS[3], [
    mk('repeat3', 'forward'),
    mk('turnLeft'),
    mk('repeat2', 'forward'),
  ]);
  assert.equal(r4.won, true);

  // Level 5: repeat3(forward), turnRight, repeat3(forward), turnRight, repeat2(forward)
  const r5 = executeMazeProgram(MAZE_LEVELS[4], [
    mk('repeat3', 'forward'),
    mk('turnRight'),
    mk('repeat3', 'forward'),
    mk('turnRight'),
    mk('repeat2', 'forward'),
  ]);
  assert.equal(r5.won, true);

  // Collision test on Level 1 (turnLeft -> forward into obstacle at 1,0? wait obstacle is at 1,1; forward then turnLeft then forward hits 1,1)
  const crashRes = executeMazeProgram(MAZE_LEVELS[0], [
    mk('forward'),
    mk('turnLeft'),
    mk('forward'),
  ]);
  assert.equal(crashRes.crashed, true);
  assert.equal(crashRes.won, false);
});
