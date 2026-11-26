export type Direction = 'N' | 'E' | 'S' | 'W';

export type CommandBlockType = 'forward' | 'turnLeft' | 'turnRight' | 'repeat2' | 'repeat3';

export interface ProgramBlock {
  id: string;
  type: CommandBlockType;
  /** For repeat2 / repeat3 blocks: inner command(s) repeated */
  innerAction?: 'forward' | 'turnLeft' | 'turnRight';
}

export interface GridPoint {
  row: number; // 0..4
  col: number; // 0..4
}

export interface MazeLevel {
  id: number;
  lessonKey: string;
  title: string;
  concept: string;
  hint: string;
  start: GridPoint;
  startDir: Direction;
  goal: GridPoint;
  obstacles: GridPoint[];
  optimalBlocks: number;
  allowLoops: boolean;
}

export interface MazeStepFrame {
  row: number;
  col: number;
  dir: Direction;
  blockId: string;
  status: 'moving' | 'won' | 'crashed';
  message: string;
}

export interface MazeExecutionResult {
  frames: MazeStepFrame[];
  won: boolean;
  crashed: boolean;
  finalMessage: string;
}

export const MAZE_LEVELS: MazeLevel[] = [
  {
    id: 1,
    lessonKey: 'g5-maze-1',
    title: 'Màn 1: Đường Thẳng Diệu Kỳ',
    concept: 'Lệnh tuần tự',
    hint: 'Robot đang nhìn sang phải. Hãy ghép 3 lệnh "Đi thẳng" để chạm ngôi sao nhé!',
    start: { row: 2, col: 0 },
    startDir: 'E',
    goal: { row: 2, col: 3 },
    obstacles: [
      { row: 1, col: 1 },
      { row: 1, col: 2 },
      { row: 3, col: 1 },
      { row: 3, col: 2 },
    ],
    optimalBlocks: 3,
    allowLoops: false,
  },
  {
    id: 2,
    lessonKey: 'g5-maze-2',
    title: 'Màn 2: Khúc Cua Rẽ Phải',
    concept: 'Tuần tự & Rẽ hướng',
    hint: 'Đi thẳng 2 bước, sau đó Rẽ phải rồi Đi thẳng 2 bước xuống ngôi sao.',
    start: { row: 1, col: 1 },
    startDir: 'E',
    goal: { row: 3, col: 3 },
    obstacles: [
      { row: 2, col: 1 },
      { row: 2, col: 2 },
      { row: 1, col: 4 },
    ],
    optimalBlocks: 5,
    allowLoops: false,
  },
  {
    id: 3,
    lessonKey: 'g5-maze-3',
    title: 'Màn 3: Con Đường Zích-Zắc',
    concept: 'Kết hợp Rẽ trái & Rẽ phải',
    hint: 'Đi thẳng 2 ô → Rẽ trái → Đi thẳng 2 ô → Rẽ phải → Đi thẳng 1 ô!',
    start: { row: 3, col: 1 },
    startDir: 'E',
    goal: { row: 1, col: 4 },
    obstacles: [
      { row: 3, col: 4 },
      { row: 2, col: 1 },
      { row: 2, col: 2 },
      { row: 0, col: 3 },
    ],
    optimalBlocks: 7,
    allowLoops: false,
  },
  {
    id: 4,
    lessonKey: 'g5-maze-4',
    title: 'Màn 4: Phép Màu Vòng Lặp',
    concept: 'Vòng lặp 3 lần',
    hint: 'Dùng khối "Lặp lại 3 lần (Đi thẳng)", rồi "Rẽ trái", rồi "Lặp lại 2 lần (Đi thẳng)"!',
    start: { row: 3, col: 0 },
    startDir: 'E',
    goal: { row: 1, col: 3 },
    obstacles: [
      { row: 2, col: 0 },
      { row: 2, col: 1 },
      { row: 2, col: 2 },
      { row: 3, col: 4 },
    ],
    optimalBlocks: 3,
    allowLoops: true,
  },
  {
    id: 5,
    lessonKey: 'g5-maze-5',
    title: 'Màn 5: Chinh Phục Mê Cung',
    concept: 'Vòng lặp nâng cao',
    hint: 'Đi thẳng 3 bước (Lặp 3) → Rẽ phải → Đi thẳng 3 bước (Lặp 3) → Rẽ phải → Đi thẳng 2 bước (Lặp 2)!',
    start: { row: 0, col: 0 },
    startDir: 'E',
    goal: { row: 3, col: 1 },
    obstacles: [
      { row: 1, col: 0 },
      { row: 1, col: 1 },
      { row: 1, col: 2 },
      { row: 2, col: 2 },
      { row: 0, col: 4 },
    ],
    optimalBlocks: 5,
    allowLoops: true,
  },
];

const TURN_RIGHT: Record<Direction, Direction> = { N: 'E', E: 'S', S: 'W', W: 'N' };
const TURN_LEFT: Record<Direction, Direction> = { N: 'W', W: 'S', S: 'E', E: 'N' };

const DIR_DELTA: Record<Direction, { dr: number; dc: number }> = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 },
};

export function expandProgram(
  blocks: ProgramBlock[],
): Array<{ blockId: string; action: 'forward' | 'turnLeft' | 'turnRight' }> {
  const expanded: Array<{ blockId: string; action: 'forward' | 'turnLeft' | 'turnRight' }> = [];
  for (const block of blocks) {
    if (block.type === 'repeat2' || block.type === 'repeat3') {
      const count = block.type === 'repeat2' ? 2 : 3;
      const inner = block.innerAction ?? 'forward';
      for (let i = 0; i < count; i++) {
        expanded.push({ blockId: block.id, action: inner });
      }
    } else {
      expanded.push({ blockId: block.id, action: block.type });
    }
  }
  return expanded;
}

export function executeMazeProgram(level: MazeLevel, blocks: ProgramBlock[]): MazeExecutionResult {
  const steps = expandProgram(blocks);
  const frames: MazeStepFrame[] = [];

  let row = level.start.row;
  let col = level.start.col;
  let dir = level.startDir;

  if (steps.length === 0) {
    return {
      frames: [],
      won: false,
      crashed: false,
      finalMessage: 'Con hãy ghép ít nhất một khối lệnh trước khi bấm Chạy nhé!',
    };
  }

  const obstacleSet = new Set(level.obstacles.map((o) => `${o.row},${o.col}`));

  for (const step of steps) {
    if (step.action === 'turnLeft') {
      dir = TURN_LEFT[dir];
      frames.push({
        row,
        col,
        dir,
        blockId: step.blockId,
        status: 'moving',
        message: 'Robot xoay sang trái',
      });
    } else if (step.action === 'turnRight') {
      dir = TURN_RIGHT[dir];
      frames.push({
        row,
        col,
        dir,
        blockId: step.blockId,
        status: 'moving',
        message: 'Robot xoay sang phải',
      });
    } else {
      const nextRow = row + DIR_DELTA[dir].dr;
      const nextCol = col + DIR_DELTA[dir].dc;

      if (nextRow < 0 || nextRow > 4 || nextCol < 0 || nextCol > 4) {
        frames.push({
          row,
          col,
          dir,
          blockId: step.blockId,
          status: 'crashed',
          message: 'Ôi, Robot chạm mép bản đồ rồi! Hãy thử chỉnh lại hướng đi nhé.',
        });
        return {
          frames,
          won: false,
          crashed: true,
          finalMessage: 'Robot chạm mép bản đồ rồi. Con kiểm tra lại số bước đi nhé!',
        };
      }

      if (obstacleSet.has(`${nextRow},${nextCol}`)) {
        frames.push({
          row,
          col,
          dir,
          blockId: step.blockId,
          status: 'crashed',
          message: 'Cẩn thận, có chướng ngại vật phía trước!',
        });
        return {
          frames,
          won: false,
          crashed: true,
          finalMessage: 'Có chướng ngại vật phía trước! Con thử rẽ hướng khác xem sao nhé.',
        };
      }

      row = nextRow;
      col = nextCol;

      if (row === level.goal.row && col === level.goal.col) {
        frames.push({
          row,
          col,
          dir,
          blockId: step.blockId,
          status: 'won',
          message: 'Tuyệt vời! Robot đã chạm tới ngôi sao!',
        });
        return {
          frames,
          won: true,
          crashed: false,
          finalMessage: 'Hoan hô! Con đã lập trình đưa Robot tới đích thành công!',
        };
      }

      frames.push({
        row,
        col,
        dir,
        blockId: step.blockId,
        status: 'moving',
        message: 'Robot tiến thêm 1 bước',
      });
    }
  }

  return {
    frames,
    won: false,
    crashed: false,
    finalMessage: 'Robot sắp tới ngôi sao rồi! Con thử thêm vài lệnh nữa nhé.',
  };
}
