export interface TypingLevelData {
  id: number;
  lessonKey: string;
  title: string;
  shortTitle: string;
  focusKeys: string;
  instruction: string;
  text: string;
  supportsVietnameseIme?: boolean;
}

export const GRADE3_TYPING_LEVELS: TypingLevelData[] = [
  {
    id: 1,
    lessonKey: 'g3-typing-1',
    title: 'Cấp 1: Hàng phím cơ sở (A S D F J K L ;)',
    shortTitle: 'Hàng cơ sở',
    focusKeys: 'F, J, D, K, S, L, A, ;',
    instruction:
      'Đặt 2 ngón trỏ lên phím có gai F và J. Gõ chậm và đúng từng ngón tay theo màu sắc nhé!',
    text: 'ff jj fj jf df jk sd kl as l; fjdk slaj fdsa jkl;',
  },
  {
    id: 2,
    lessonKey: 'g3-typing-2',
    title: 'Cấp 2: Hàng phím trên (Q W E R T Y U I O P)',
    shortTitle: 'Hàng trên',
    focusKeys: 'Q W E R T Y U I O P',
    instruction:
      'Vươn nhẹ ngón tay lên hàng phím trên rồi đưa về hàng cơ sở ngay sau khi gõ xong.',
    text: 'ru ti we yo qp er ty ui op quet roi tuoi dep quyet',
  },
  {
    id: 3,
    lessonKey: 'g3-typing-3',
    title: 'Cấp 3: Hàng phím dưới (Z X C V B N M , . /)',
    shortTitle: 'Hàng dưới',
    focusKeys: 'Z X C V B N M , . /',
    instruction:
      'Đưa ngón tay xuống hàng phím dưới thật khéo léo, giữ cổ tay thẳng và thoải mái nhé!',
    text: 'vb nm cx z, m. n/ ban be vui ve cham ngoan, can cu.',
  },
  {
    id: 4,
    lessonKey: 'g3-typing-4',
    title: 'Cấp 4: Hàng phím số (0-9) & Phím Shift viết hoa',
    shortTitle: 'Số & Shift',
    focusKeys: '0-9 & Shift',
    instruction:
      'Gõ chữ hoa bằng cách giữ phím Shift ở bàn tay ĐỐI DIỆN. Nhìn 2 ngón phát sáng trên hình bàn tay nhé!',
    text: 'Lop 3A co 35 ban. Em sinh nam 2017. Ha Noi, Viet Nam 10 diem!',
  },
  {
    id: 5,
    lessonKey: 'g3-typing-5',
    title: 'Cấp 5: Từ đơn & Câu ngắn tiếng Việt',
    shortTitle: 'Từ & Câu ngắn',
    focusKeys: 'Toàn bộ bàn phím',
    instruction:
      'Chinh phục câu ngắn tiếng Việt! Con có thể gõ tiếng Việt không dấu ở câu đầu và gõ có dấu (bật Telex/VNI ngay bên trên nếu máy chưa bật Unikey).',
    text: 'em yeu truong em co ban than va co giao hien hoa',
  },
];

export interface VietnameseTypingLevel {
  id: number;
  lessonKey: string;
  title: string;
  shortTitle: string;
  description: string;
  items: Array<{ target: string; telexHint: string; vniHint: string }>;
}

export const GRADE4_VN_LEVELS: VietnameseTypingLevel[] = [
  {
    id: 1,
    lessonKey: 'g4-vn-1',
    title: 'Cấp 1: Gõ từng chữ có dấu',
    shortTitle: 'Chữ đơn có dấu',
    description: 'Luyện đặt 5 dấu thanh (sắc, huyền, hỏi, ngã, nặng) và các chữ ă, â, ê, ô, ơ, ư, đ.',
    items: [
      { target: 'cá', telexHint: 'c a s', vniHint: 'c a 1' },
      { target: 'bà', telexHint: 'b a f', vniHint: 'b a 2' },
      { target: 'cỏ', telexHint: 'c o r', vniHint: 'c o 3' },
      { target: 'ngã', telexHint: 'n g a x', vniHint: 'n g a 4' },
      { target: 'mẹ', telexHint: 'm e j', vniHint: 'm e 5' },
      { target: 'đi', telexHint: 'd d i', vniHint: 'd 9 i' },
      { target: 'mưa', telexHint: 'm u w a', vniHint: 'm u 7 a' },
      { target: 'cây', telexHint: 'c a a y', vniHint: 'c a 6 y' },
    ],
  },
  {
    id: 2,
    lessonKey: 'g4-vn-2',
    title: 'Cấp 2: Gõ từ ghép quen thuộc',
    shortTitle: 'Từ ghép',
    description: 'Kết hợp nhanh các dấu thanh và dấu mũ để gõ mượt những từ ghép quen thuộc.',
    items: [
      { target: 'học sinh', telexHint: 'hocj sinh', vniHint: 'hoc5 sinh' },
      { target: 'máy tính', telexHint: 'mays tinhs', vniHint: 'may1 tinh1' },
      { target: 'bàn phím', telexHint: 'banf phims', vniHint: 'ban2 phim1' },
      { target: 'trường học', telexHint: 'truowngf hocj', vniHint: 'truo7ng2 hoc5' },
      { target: 'chăm ngoan', telexHint: 'chawm ngoan', vniHint: 'cha8m ngoan' },
      { target: 'Việt Nam', telexHint: 'Vieetj Nam', vniHint: 'Vie65t Nam' },
    ],
  },
  {
    id: 3,
    lessonKey: 'g4-vn-3',
    title: 'Cấp 3: Ca dao & Tục ngữ ngắn',
    shortTitle: 'Ca dao tục ngữ',
    description: 'Thực hành gõ trọn vẹn câu ca dao, tục ngữ Việt Nam thật chuẩn chính tả.',
    items: [
      {
        target: 'Uống nước nhớ nguồn',
        telexHint: 'Uoongs nuowcs nhows nguoonf',
        vniHint: 'Uo6ng1 nuo7c1 nho71 nguo6n2',
      },
      {
        target: 'Có công mài sắt có ngày nên kim',
        telexHint: 'Cos coong maif sawts cos ngayf neen kim',
        vniHint: 'Co1 co6ng mai2 sa8t1 co1 ngay2 ne6n kim',
      },
      {
        target: 'Học ăn học nói học gói học mở',
        telexHint: 'Hocj awn hocj nois hocj gois hocj mowr',
        vniHint: 'Hoc5 a8n hoc5 noi1 hoc5 goi1 hoc5 mo73',
      },
    ],
  },
];

export interface RocketPassage {
  id: string;
  title: string;
  difficulty: string;
  text: string;
}

export const GRADE5_ROCKET_PASSAGES: RocketPassage[] = [
  {
    id: 'space-1',
    title: 'Chặng 1: Khởi hành Trái Đất',
    difficulty: 'Cơ bản',
    text: 'Em yêu môn Tin học vì em được khám phá nhiều điều mới lạ trên máy tính.',
  },
  {
    id: 'space-2',
    title: 'Chặng 2: Vượt qua Mặt Trăng',
    difficulty: 'Trung bình',
    text: 'Gõ bàn phím bằng mười ngón tay giúp em làm bài nhanh hơn, chính xác hơn và không bị mỏi mắt.',
  },
  {
    id: 'space-3',
    title: 'Chặng 3: Chinh phục Sao Hỏa',
    difficulty: 'Thử thách',
    text: 'Học sinh tiểu học chăm ngoan sử dụng Internet an toàn, giữ bí mật mật khẩu và luôn nói lời lịch sự với mọi người.',
  },
];
