import type { FingerId, TypingMethod } from '../types/curriculum';

export interface FingerColorSpec {
  id: FingerId;
  labelVi: string;
  hand: 'left' | 'right' | 'both';
  fillHex: string;
  strokeHex: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  activeBgClass: string;
}

/**
 * 100% synced scientific color map between the QWERTY Virtual Keyboard and 10-Finger SVG Hands:
 * - Ngón út trái (hồng): Q, A, Z, 1, Shift trái
 * - Ngón áp út trái (cam): W, S, X, 2
 * - Ngón giữa trái (vàng): E, D, C, 3
 * - Ngón trỏ trái (xanh lá): R, T, F, G, V, B, 4, 5
 * - Hai ngón cái (xanh dương nhạt): Space
 * - Ngón trỏ phải (xanh ngọc): Y, U, H, J, N, M, 6, 7
 * - Ngón giữa phải (xanh lam): I, K, ,, 8
 * - Ngón áp út phải (tím nhạt): O, L, ., 9
 * - Ngón út phải (tím đậm): P, ;, /, 0, -, =, Shift phải, Enter
 */
export const FINGER_SPECS: Record<FingerId, FingerColorSpec> = {
  'left-pinky': {
    id: 'left-pinky',
    labelVi: 'Ngón út trái',
    hand: 'left',
    fillHex: '#F9A8D4',
    strokeHex: '#DB2777',
    bgClass: 'bg-pink-200',
    borderClass: 'border-pink-400',
    textClass: 'text-pink-950',
    activeBgClass: 'bg-pink-500 text-white border-pink-700',
  },
  'left-ring': {
    id: 'left-ring',
    labelVi: 'Ngón áp út trái',
    hand: 'left',
    fillHex: '#FDBA74',
    strokeHex: '#EA580C',
    bgClass: 'bg-orange-200',
    borderClass: 'border-orange-400',
    textClass: 'text-orange-950',
    activeBgClass: 'bg-orange-500 text-white border-orange-700',
  },
  'left-middle': {
    id: 'left-middle',
    labelVi: 'Ngón giữa trái',
    hand: 'left',
    fillHex: '#FDE047',
    strokeHex: '#CA8A04',
    bgClass: 'bg-yellow-200',
    borderClass: 'border-yellow-400',
    textClass: 'text-yellow-950',
    activeBgClass: 'bg-yellow-500 text-slate-950 border-yellow-700',
  },
  'left-index': {
    id: 'left-index',
    labelVi: 'Ngón trỏ trái',
    hand: 'left',
    fillHex: '#86EFAC',
    strokeHex: '#16A34A',
    bgClass: 'bg-green-200',
    borderClass: 'border-green-400',
    textClass: 'text-green-950',
    activeBgClass: 'bg-green-600 text-white border-green-800',
  },
  thumbs: {
    id: 'thumbs',
    labelVi: 'Hai ngón cái',
    hand: 'both',
    fillHex: '#7DD3FC',
    strokeHex: '#0284C7',
    bgClass: 'bg-sky-200',
    borderClass: 'border-sky-400',
    textClass: 'text-sky-950',
    activeBgClass: 'bg-sky-500 text-white border-sky-700',
  },
  'right-index': {
    id: 'right-index',
    labelVi: 'Ngón trỏ phải',
    hand: 'right',
    fillHex: '#5EEAD4',
    strokeHex: '#0D9488',
    bgClass: 'bg-teal-200',
    borderClass: 'border-teal-400',
    textClass: 'text-teal-950',
    activeBgClass: 'bg-teal-600 text-white border-teal-800',
  },
  'right-middle': {
    id: 'right-middle',
    labelVi: 'Ngón giữa phải',
    hand: 'right',
    fillHex: '#93C5FD',
    strokeHex: '#2563EB',
    bgClass: 'bg-blue-200',
    borderClass: 'border-blue-400',
    textClass: 'text-blue-950',
    activeBgClass: 'bg-blue-600 text-white border-blue-800',
  },
  'right-ring': {
    id: 'right-ring',
    labelVi: 'Ngón áp út phải',
    hand: 'right',
    fillHex: '#D8B4FE',
    strokeHex: '#9333EA',
    bgClass: 'bg-purple-200',
    borderClass: 'border-purple-400',
    textClass: 'text-purple-950',
    activeBgClass: 'bg-purple-500 text-white border-purple-700',
  },
  'right-pinky': {
    id: 'right-pinky',
    labelVi: 'Ngón út phải',
    hand: 'right',
    fillHex: '#C084FC',
    strokeHex: '#6B21A8',
    bgClass: 'bg-violet-300',
    borderClass: 'border-violet-500',
    textClass: 'text-violet-950',
    activeBgClass: 'bg-violet-700 text-white border-violet-900',
  },
};

export interface VirtualKeyDef {
  id: string;
  label: string;
  shiftLabel?: string;
  finger: FingerId;
  widthClass?: string;
  isHomeBump?: boolean;
}

export const KEYBOARD_ROWS: VirtualKeyDef[][] = [
  [
    { id: '`', label: '`', shiftLabel: '~', finger: 'left-pinky' },
    { id: '1', label: '1', shiftLabel: '!', finger: 'left-pinky' },
    { id: '2', label: '2', shiftLabel: '@', finger: 'left-ring' },
    { id: '3', label: '3', shiftLabel: '#', finger: 'left-middle' },
    { id: '4', label: '4', shiftLabel: '$', finger: 'left-index' },
    { id: '5', label: '5', shiftLabel: '%', finger: 'left-index' },
    { id: '6', label: '6', shiftLabel: '^', finger: 'right-index' },
    { id: '7', label: '7', shiftLabel: '&', finger: 'right-index' },
    { id: '8', label: '8', shiftLabel: '*', finger: 'right-middle' },
    { id: '9', label: '9', shiftLabel: '(', finger: 'right-ring' },
    { id: '0', label: '0', shiftLabel: ')', finger: 'right-pinky' },
    { id: '-', label: '-', shiftLabel: '_', finger: 'right-pinky' },
    { id: '=', label: '=', shiftLabel: '+', finger: 'right-pinky' },
    { id: 'Backspace', label: '⌫', finger: 'right-pinky', widthClass: 'w-16' },
  ],
  [
    { id: 'Tab', label: 'Tab', finger: 'left-pinky', widthClass: 'w-14' },
    { id: 'q', label: 'Q', finger: 'left-pinky' },
    { id: 'w', label: 'W', finger: 'left-ring' },
    { id: 'e', label: 'E', finger: 'left-middle' },
    { id: 'r', label: 'R', finger: 'left-index' },
    { id: 't', label: 'T', finger: 'left-index' },
    { id: 'y', label: 'Y', finger: 'right-index' },
    { id: 'u', label: 'U', finger: 'right-index' },
    { id: 'i', label: 'I', finger: 'right-middle' },
    { id: 'o', label: 'O', finger: 'right-ring' },
    { id: 'p', label: 'P', finger: 'right-pinky' },
    { id: '[', label: '[', shiftLabel: '{', finger: 'right-pinky' },
    { id: ']', label: ']', shiftLabel: '}', finger: 'right-pinky' },
    { id: '\\', label: '\\', shiftLabel: '|', finger: 'right-pinky', widthClass: 'w-12' },
  ],
  [
    { id: 'CapsLock', label: 'Caps', finger: 'left-pinky', widthClass: 'w-16' },
    { id: 'a', label: 'A', finger: 'left-pinky' },
    { id: 's', label: 'S', finger: 'left-ring' },
    { id: 'd', label: 'D', finger: 'left-middle' },
    { id: 'f', label: 'F', finger: 'left-index', isHomeBump: true },
    { id: 'g', label: 'G', finger: 'left-index' },
    { id: 'h', label: 'H', finger: 'right-index' },
    { id: 'j', label: 'J', finger: 'right-index', isHomeBump: true },
    { id: 'k', label: 'K', finger: 'right-middle' },
    { id: 'l', label: 'L', finger: 'right-ring' },
    { id: ';', label: ';', shiftLabel: ':', finger: 'right-pinky' },
    { id: "'", label: "'", shiftLabel: '"', finger: 'right-pinky' },
    { id: 'Enter', label: 'Enter', finger: 'right-pinky', widthClass: 'w-20' },
  ],
  [
    { id: 'ShiftLeft', label: 'Shift', finger: 'left-pinky', widthClass: 'w-20' },
    { id: 'z', label: 'Z', finger: 'left-pinky' },
    { id: 'x', label: 'X', finger: 'left-ring' },
    { id: 'c', label: 'C', finger: 'left-middle' },
    { id: 'v', label: 'V', finger: 'left-index' },
    { id: 'b', label: 'B', finger: 'left-index' },
    { id: 'n', label: 'N', finger: 'right-index' },
    { id: 'm', label: 'M', finger: 'right-index' },
    { id: ',', label: ',', shiftLabel: '<', finger: 'right-middle' },
    { id: '.', label: '.', shiftLabel: '>', finger: 'right-ring' },
    { id: '/', label: '/', shiftLabel: '?', finger: 'right-pinky' },
    { id: 'ShiftRight', label: 'Shift', finger: 'right-pinky', widthClass: 'w-24' },
  ],
  [
    { id: ' ', label: 'Phím cách (Space)', finger: 'thumbs', widthClass: 'w-72' },
  ],
];

const KEY_TO_FINGER: Record<string, FingerId> = {};
for (const row of KEYBOARD_ROWS) {
  for (const key of row) {
    KEY_TO_FINGER[key.id.toLowerCase()] = key.finger;
    if (key.shiftLabel) {
      KEY_TO_FINGER[key.shiftLabel] = key.finger;
    }
  }
}

const SHIFT_SYMBOL_TO_BASE: Record<string, string> = {
  '~': '`',
  '!': '1',
  '@': '2',
  '#': '3',
  '$': '4',
  '%': '5',
  '^': '6',
  '&': '7',
  '*': '8',
  '(': '9',
  ')': '0',
  '_': '-',
  '+': '=',
  '{': '[',
  '}': ']',
  '|': '\\',
  ':': ';',
  '"': "'",
  '<': ',',
  '>': '.',
  '?': '/',
};

/** Strip Vietnamese diacritics to find the base QWERTY key for visual finger guidance */
export function stripVietnameseBaseChar(ch: string): string {
  if (!ch) return '';
  if (ch === 'đ') return 'd';
  if (ch === 'Đ') return 'D';
  return ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export interface KeyHighlightInfo {
  keyIds: string[];
  fingers: FingerId[];
  needsShift: boolean;
  primaryFinger: FingerId | null;
  hintText: string;
}

/**
 * Given any target character (ASCII or Vietnamese), returns which virtual key(s)
 * and which finger(s) should glow on the keyboard and 10-finger SVG hands.
 */
export function getKeyHighlightInfo(targetChar: string): KeyHighlightInfo {
  if (!targetChar) {
    return { keyIds: [], fingers: [], needsShift: false, primaryFinger: null, hintText: '' };
  }

  if (targetChar === ' ') {
    return {
      keyIds: [' '],
      fingers: ['thumbs'],
      needsShift: false,
      primaryFinger: 'thumbs',
      hintText: 'Dùng ngón cái gõ phím cách (Space)',
    };
  }

  if (targetChar === '\n') {
    return {
      keyIds: ['Enter'],
      fingers: ['right-pinky'],
      needsShift: false,
      primaryFinger: 'right-pinky',
      hintText: 'Dùng ngón út phải bấm Enter',
    };
  }

  const base = stripVietnameseBaseChar(targetChar);
  const isUpperLetter = base >= 'A' && base <= 'Z';
  const isShiftSymbol = base in SHIFT_SYMBOL_TO_BASE;
  const needsShift = isUpperLetter || isShiftSymbol;

  const baseKeyId = isShiftSymbol ? SHIFT_SYMBOL_TO_BASE[base] : base.toLowerCase();
  const primaryFinger = KEY_TO_FINGER[baseKeyId] ?? null;

  if (!primaryFinger) {
    return { keyIds: [], fingers: [], needsShift: false, primaryFinger: null, hintText: '' };
  }

  const keyIds = [baseKeyId];
  const fingers: FingerId[] = [primaryFinger];

  if (needsShift) {
    // Scientific rule: use the OPPOSITE pinky to hold Shift
    const primaryHand = FINGER_SPECS[primaryFinger].hand;
    if (primaryHand === 'left') {
      keyIds.push('ShiftRight');
      fingers.push('right-pinky');
    } else {
      keyIds.push('ShiftLeft');
      fingers.push('left-pinky');
    }
  }

  const fingerName = FINGER_SPECS[primaryFinger].labelVi;
  const shiftNote = needsShift
    ? ` + giữ ${FINGER_SPECS[primaryFinger].hand === 'left' ? 'Shift phải (ngón út phải)' : 'Shift trái (ngón út trái)'}`
    : '';

  return {
    keyIds,
    fingers,
    needsShift,
    primaryFinger,
    hintText: `Dùng ${fingerName}${shiftNote} để gõ "${targetChar}"`,
  };
}

// ============================================================================
// Built-in Vietnamese Telex & VNI Typing Composer (works without OS Unikey!)
// ============================================================================

type ToneIndex = 0 | 1 | 2 | 3 | 4 | 5; // 0: none, 1: sắc, 2: huyền, 3: hỏi, 4: ngã, 5: nặng

const VOWEL_FAMILIES: Record<string, [string, string, string, string, string, string]> = {
  a: ['a', 'á', 'à', 'ả', 'ã', 'ạ'],
  ă: ['ă', 'ắ', 'ằ', 'ẳ', 'ẵ', 'ặ'],
  â: ['â', 'ấ', 'ầ', 'ẩ', 'ẫ', 'ậ'],
  e: ['e', 'é', 'è', 'ẻ', 'ẽ', 'ẹ'],
  ê: ['ê', 'ế', 'ề', 'ể', 'ễ', 'ệ'],
  i: ['i', 'í', 'ì', 'ỉ', 'ĩ', 'ị'],
  o: ['o', 'ó', 'ò', 'ỏ', 'õ', 'ọ'],
  ô: ['ô', 'ố', 'ồ', 'ổ', 'ỗ', 'ộ'],
  ơ: ['ơ', 'ớ', 'ờ', 'ở', 'ỡ', 'ợ'],
  u: ['u', 'ú', 'ù', 'ủ', 'ũ', 'ụ'],
  ư: ['ư', 'ứ', 'ừ', 'ử', 'ữ', 'ự'],
  y: ['y', 'ý', 'ỳ', 'ỷ', 'ỹ', 'ỵ'],
};

const CHAR_TO_VOWEL_META: Record<string, { family: string; tone: ToneIndex; isUpper: boolean }> = {};
for (const [family, forms] of Object.entries(VOWEL_FAMILIES)) {
  forms.forEach((char, idx) => {
    CHAR_TO_VOWEL_META[char] = { family, tone: idx as ToneIndex, isUpper: false };
    CHAR_TO_VOWEL_META[char.toUpperCase()] = {
      family,
      tone: idx as ToneIndex,
      isUpper: true,
    };
  });
}

function buildVowel(family: string, tone: ToneIndex, isUpper: boolean): string {
  const form = VOWEL_FAMILIES[family]?.[tone] ?? family;
  return isUpper ? form.toUpperCase() : form;
}

function findVowelIndexForTone(word: string): number {
  const vowelIndices: number[] = [];
  for (let i = 0; i < word.length; i++) {
    if (CHAR_TO_VOWEL_META[word[i]]) {
      vowelIndices.push(i);
    }
  }
  if (vowelIndices.length === 0) return -1;
  if (vowelIndices.length === 1) return vowelIndices[0];

  // Prefer accented shapes; for ươ (trường, người, nước) tone always goes on ơ (last accented vowel)
  const accentedIndices = vowelIndices.filter((idx) =>
    ['â', 'ă', 'ê', 'ô', 'ơ', 'ư'].includes(CHAR_TO_VOWEL_META[word[idx]].family),
  );
  if (accentedIndices.length > 0) {
    return accentedIndices[accentedIndices.length - 1];
  }

  // Handle 'qu' or 'gi'
  const lower = word.toLowerCase();
  if (lower.startsWith('qu') && vowelIndices.length >= 2 && vowelIndices[0] === 1) {
    return vowelIndices[1];
  }
  if (lower.startsWith('gi') && vowelIndices.length >= 2 && vowelIndices[0] === 1) {
    return vowelIndices[1];
  }

  // If 2 vowels and ends with consonant -> 2nd vowel; otherwise 1st vowel
  if (vowelIndices.length === 2) {
    const lastVowelPos = vowelIndices[1];
    const hasTrailingConsonant = lastVowelPos < word.length - 1;
    return hasTrailingConsonant ? vowelIndices[1] : vowelIndices[0];
  }

  // 3 vowels -> middle vowel (e.g. "người", "tươi", "khuya")
  return vowelIndices[1];
}

function replaceAt(str: string, idx: number, replacement: string): string {
  return str.slice(0, idx) + replacement + str.slice(idx + 1);
}

const TELEX_TONE_KEYS: Record<string, ToneIndex> = {
  s: 1,
  f: 2,
  r: 3,
  x: 4,
  j: 5,
  z: 0,
};

const VNI_TONE_KEYS: Record<string, ToneIndex> = {
  '1': 1,
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '0': 0,
};

/**
 * Applies a single typed character to the current text buffer using Vietnamese Telex or VNI rules.
 * Operates strictly on the last word (after the last space/punctuation) so previous words remain intact.
 */
export function applyVietnameseKey(
  currentText: string,
  key: string,
  method: TypingMethod,
): string {
  if (key.length !== 1) return currentText;

  // Split out the active word at the end of currentText
  const match = currentText.match(/^(.*?)([^\s.,!?;:()\-"]*)$/);
  const prefix = match ? match[1] : '';
  const word = match ? match[2] : currentText;

  if (!word) {
    return currentText + key;
  }

  const lowerKey = key.toLowerCase();

  // 1. Handle tone marks
  const toneMap = method === 'telex' ? TELEX_TONE_KEYS : VNI_TONE_KEYS;
  if (lowerKey in toneMap) {
    const targetTone = toneMap[lowerKey];
    const vIdx = findVowelIndexForTone(word);
    if (vIdx !== -1) {
      // Clear any existing tone on other vowels in the word first
      let updatedWord = word;
      let existingTone: ToneIndex = 0;
      for (let i = 0; i < updatedWord.length; i++) {
        const m = CHAR_TO_VOWEL_META[updatedWord[i]];
        if (m && m.tone !== 0) {
          existingTone = m.tone;
          updatedWord = replaceAt(updatedWord, i, buildVowel(m.family, 0, m.isUpper));
        }
      }
      if (targetTone === 0) {
        return prefix + updatedWord;
      }
      // If pressing the exact same tone twice -> toggle off and append key (standard IME behavior)
      if (existingTone === targetTone && method === 'telex') {
        return prefix + updatedWord + key;
      }
      const targetMeta = CHAR_TO_VOWEL_META[updatedWord[vIdx]];
      updatedWord = replaceAt(
        updatedWord,
        vIdx,
        buildVowel(targetMeta.family, targetTone, targetMeta.isUpper),
      );
      return prefix + updatedWord;
    }
  }

  // 2. Handle shape modifiers (â, ă, ê, ô, ơ, ư, đ)
  if (method === 'telex') {
    // dd -> đ
    if (lowerKey === 'd') {
      const lastDIdx = word.toLowerCase().lastIndexOf('d');
      if (lastDIdx !== -1 && (lastDIdx === word.length - 1 || lastDIdx === 0)) {
        const isUpper = word[lastDIdx] === 'D';
        return prefix + replaceAt(word, lastDIdx, isUpper ? 'Đ' : 'đ');
      }
    }

    // aa -> â, ee -> ê, oo -> ô
    if (lowerKey === 'a' || lowerKey === 'e' || lowerKey === 'o') {
      const targetShape = lowerKey === 'a' ? 'â' : lowerKey === 'e' ? 'ê' : 'ô';
      for (let i = word.length - 1; i >= 0; i--) {
        const m = CHAR_TO_VOWEL_META[word[i]];
        if (m && m.family === lowerKey) {
          return prefix + replaceAt(word, i, buildVowel(targetShape, m.tone, m.isUpper));
        }
      }
    }

    // w -> ă, ơ, ư (handles uo + w -> ươ!)
    if (lowerKey === 'w') {
      // Check for uo pair -> ươ
      for (let i = word.length - 2; i >= 0; i--) {
        const m1 = CHAR_TO_VOWEL_META[word[i]];
        const m2 = CHAR_TO_VOWEL_META[word[i + 1]];
        if (m1 && m2 && m1.family === 'u' && m2.family === 'o') {
          let w2 = replaceAt(word, i, buildVowel('ư', m1.tone, m1.isUpper));
          w2 = replaceAt(w2, i + 1, buildVowel('ơ', m2.tone, m2.isUpper));
          return prefix + w2;
        }
      }
      for (let i = word.length - 1; i >= 0; i--) {
        const m = CHAR_TO_VOWEL_META[word[i]];
        if (m && (m.family === 'a' || m.family === 'o' || m.family === 'u')) {
          const nextFam = m.family === 'a' ? 'ă' : m.family === 'o' ? 'ơ' : 'ư';
          return prefix + replaceAt(word, i, buildVowel(nextFam, m.tone, m.isUpper));
        }
      }
    }
  } else {
    // VNI: 6 = â/ê/ô, 7 = ơ/ư, 8 = ă, 9 = đ
    if (key === '9') {
      const lastDIdx = word.toLowerCase().lastIndexOf('d');
      if (lastDIdx !== -1) {
        const isUpper = word[lastDIdx] === 'D';
        return prefix + replaceAt(word, lastDIdx, isUpper ? 'Đ' : 'đ');
      }
    }
    if (key === '6') {
      for (let i = word.length - 1; i >= 0; i--) {
        const m = CHAR_TO_VOWEL_META[word[i]];
        if (m && (m.family === 'a' || m.family === 'e' || m.family === 'o')) {
          const nextFam = m.family === 'a' ? 'â' : m.family === 'e' ? 'ê' : 'ô';
          return prefix + replaceAt(word, i, buildVowel(nextFam, m.tone, m.isUpper));
        }
      }
    }
    if (key === '7') {
      for (let i = word.length - 2; i >= 0; i--) {
        const m1 = CHAR_TO_VOWEL_META[word[i]];
        const m2 = CHAR_TO_VOWEL_META[word[i + 1]];
        if (m1 && m2 && m1.family === 'u' && m2.family === 'o') {
          let w2 = replaceAt(word, i, buildVowel('ư', m1.tone, m1.isUpper));
          w2 = replaceAt(w2, i + 1, buildVowel('ơ', m2.tone, m2.isUpper));
          return prefix + w2;
        }
      }
      for (let i = word.length - 1; i >= 0; i--) {
        const m = CHAR_TO_VOWEL_META[word[i]];
        if (m && (m.family === 'o' || m.family === 'u')) {
          const nextFam = m.family === 'o' ? 'ơ' : 'ư';
          return prefix + replaceAt(word, i, buildVowel(nextFam, m.tone, m.isUpper));
        }
      }
    }
    if (key === '8') {
      for (let i = word.length - 1; i >= 0; i--) {
        const m = CHAR_TO_VOWEL_META[word[i]];
        if (m && m.family === 'a') {
          return prefix + replaceAt(word, i, buildVowel('ă', m.tone, m.isUpper));
        }
      }
    }
  }

  return currentText + key;
}

export interface VietnameseRuleItem {
  result: string;
  code: string;
  example: string;
}

export const VIETNAMESE_RULES: Record<TypingMethod, { tones: VietnameseRuleItem[]; letters: VietnameseRuleItem[] }> = {
  telex: {
    tones: [
      { result: 'Dấu sắc (á)', code: 's', example: 'ca + s → cá' },
      { result: 'Dấu huyền (à)', code: 'f', example: 'ba + f → bà' },
      { result: 'Dấu hỏi (ả)', code: 'r', example: 'co + r → cỏ' },
      { result: 'Dấu ngã (ã)', code: 'x', example: 'nga + x → ngã' },
      { result: 'Dấu nặng (ạ)', code: 'j', example: 'me + j → mẹ' },
      { result: 'Xóa dấu', code: 'z', example: 'cá + z → ca' },
    ],
    letters: [
      { result: 'â', code: 'aa', example: 'caan → cân' },
      { result: 'ă', code: 'aw', example: 'awn → ăn' },
      { result: 'ê', code: 'ee', example: 'mee → mê' },
      { result: 'ô', code: 'oo', example: 'coo → cô' },
      { result: 'ơ / ư', code: 'ow / uw', example: 'muwa → mưa' },
      { result: 'đ', code: 'dd', example: 'ddi → đi' },
    ],
  },
  vni: {
    tones: [
      { result: 'Dấu sắc (á)', code: '1', example: 'ca + 1 → cá' },
      { result: 'Dấu huyền (à)', code: '2', example: 'ba + 2 → bà' },
      { result: 'Dấu hỏi (ả)', code: '3', example: 'co + 3 → cỏ' },
      { result: 'Dấu ngã (ã)', code: '4', example: 'nga + 4 → ngã' },
      { result: 'Dấu nặng (ạ)', code: '5', example: 'me + 5 → mẹ' },
      { result: 'Xóa dấu', code: '0', example: 'cá + 0 → ca' },
    ],
    letters: [
      { result: 'â / ê / ô', code: '6', example: 'co6 → cô' },
      { result: 'ơ / ư', code: '7', example: 'mu7a → mưa' },
      { result: 'ă', code: '8', example: 'a8n → ăn' },
      { result: 'đ', code: '9', example: 'd9i → đi' },
    ],
  },
};
