import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck, AlertTriangle } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { calculateQuizStars } from '../../utils/scoring';
import { MascotGuide } from '../../components/svg/Mascot';
import { LevelSuccessCard } from '../../components/common/StarRating';
import {
  playClickSound,
  playCorrectSound,
  playMistakeSound,
  playSuccessFanfare,
} from '../../utils/sound';

interface SafetyScenario {
  id: number;
  topic: string;
  question: string;
  illustration: 'link' | 'password' | 'chat' | 'stranger' | 'strongpass';
  options: Array<{ id: string; text: string; isCorrect: boolean }>;
  explanation: string;
}

const SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    id: 1,
    topic: 'Nhận biết liên kết lạ',
    question:
      'Khi đang xem video học tập, một bảng quảng cáo hiện lên: "CHÚC MỪNG! Bấm vào link này nhận ngay 10.000 Kim Cương miễn phí!". Con nên làm gì?',
    illustration: 'link',
    options: [
      { id: 'a', text: 'Bấm ngay vào đường link để nhận quà kẻo hết lượt.', isCorrect: false },
      { id: 'b', text: 'Đóng bảng quảng cáo đó lại, tuyệt đối không bấm vào liên kết lạ.', isCorrect: true },
      { id: 'c', text: 'Gửi đường link đó cho tất cả các bạn trong lớp cùng bấm.', isCorrect: false },
    ],
    explanation:
      'Những lời hứa tặng quà, tặng tiền hay Kim Cương miễn phí thường là bẫy lừa đảo hoặc chứa vi-rút máy tính. Luôn đóng lại và không bấm vào nhé!',
  },
  {
    id: 2,
    topic: 'Bảo vệ thông tin cá nhân',
    question:
      'Một người lạ trong trò chơi trực tuyến nhắn tin hỏi tên trường học, địa chỉ nhà và mật khẩu tài khoản của con. Con xử lý thế nào?',
    illustration: 'password',
    options: [
      { id: 'a', text: 'Không chia sẻ bất kỳ thông tin cá nhân hay mật khẩu nào, và báo cho bố mẹ biết.', isCorrect: true },
      { id: 'b', text: 'Chỉ cho họ biết địa chỉ nhà thôi, không cho mật khẩu.', isCorrect: false },
      { id: 'c', text: 'Cho luôn mật khẩu nếu họ hứa sẽ giúp con qua màn chơi.', isCorrect: false },
    ],
    explanation:
      'Họ tên đầy đủ, địa chỉ nhà, số điện thoại và mật khẩu là bí mật cá nhân quan trọng. Không bao giờ tiết lộ cho người lạ trên mạng!',
  },
  {
    id: 3,
    topic: 'Ứng xử văn minh trên mạng',
    question:
      'Trong nhóm học tập của lớp, một bạn vô tình viết sai chính tả một câu. Là một học sinh lịch sự trên Internet, con sẽ làm gì?',
    illustration: 'chat',
    options: [
      { id: 'a', text: 'Cười nhạo và gửi nhiều nhãn dán trêu chọc bạn.', isCorrect: false },
      { id: 'b', text: 'Nhắn góp ý nhẹ nhàng, lịch sự để bạn sửa lại cho đúng.', isCorrect: true },
      { id: 'c', text: 'Chụp màn hình lại để đi khoe với các nhóm khác.', isCorrect: false },
    ],
    explanation:
      'Trên mạng cũng giống như ngoài đời thực: luôn nói lời tử tế, tôn trọng và giúp đỡ bạn bè để môi trường học tập thật vui vẻ.',
  },
  {
    id: 4,
    topic: 'Lời mời kết bạn từ người lạ',
    question:
      'Tài khoản có tên lạ hoắc gửi lời mời kết bạn và rủ con gọi video riêng khi bố mẹ không có ở nhà. Con nên làm gì?',
    illustration: 'stranger',
    options: [
      { id: 'a', text: 'Đồng ý kết bạn cho vui vì biết đâu là bạn tốt.', isCorrect: false },
      { id: 'b', text: 'Từ chối lời mời kết bạn và kể ngay cho bố mẹ hoặc thầy cô nghe.', isCorrect: true },
      { id: 'c', text: 'Gọi video một lát rồi tắt máy.', isCorrect: false },
    ],
    explanation:
      'Người lạ trên mạng có thể dùng ảnh đại diện giả. Con chỉ nên kết bạn với người quen ngoài đời thực và luôn hỏi ý kiến bố mẹ.',
  },
  {
    id: 5,
    topic: 'Đặt mật khẩu an toàn',
    question: 'Trong các mật khẩu sau đây cho tài khoản học trực tuyến, mật khẩu nào AN TOÀN nhất?',
    illustration: 'strongpass',
    options: [
      { id: 'a', text: '123456', isCorrect: false },
      { id: 'b', text: 'tencon2016', isCorrect: false },
      { id: 'c', text: 'MeoXanh@2026!', isCorrect: true },
    ],
    explanation:
      'Mật khẩu mạnh nên có ít nhất 8 ký tự, kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt như @, ! và không dùng dãy số dễ đoán như 123456.',
  },
];

const ScenarioIllustration: React.FC<{ kind: SafetyScenario['illustration'] }> = ({ kind }) => (
  <svg viewBox="0 0 260 130" className="mx-auto h-32 w-full max-w-[260px]" fill="none" aria-hidden="true">
    <rect x="8" y="8" width="244" height="114" rx="20" fill="#FFF1F2" stroke="#FECDD3" strokeWidth="3" />
    {kind === 'link' && (
      <g>
        <rect x="44" y="24" width="172" height="82" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="3" />
        <rect x="44" y="24" width="172" height="20" rx="8" fill="#FB7185" />
        <circle cx="58" cy="34" r="4" fill="#FFFFFF" />
        <circle cx="70" cy="34" r="4" fill="#FFFFFF" />
        <path d="M130 52 L144 80 H116 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="130" y="75" textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="900">!</text>
        <rect x="78" y="88" width="104" height="10" rx="5" fill="#FECDD3" />
      </g>
    )}
    {kind === 'password' && (
      <g>
        <rect x="92" y="54" width="76" height="52" rx="12" fill="#0EA5E9" stroke="#0369A1" strokeWidth="3" />
        <path d="M108 54 V40 C108 28 152 28 152 40 V54" stroke="#0369A1" strokeWidth="6" strokeLinecap="round" />
        <circle cx="130" cy="76" r="7" fill="#FEF08A" />
        <rect x="127" y="80" width="6" height="14" rx="3" fill="#FEF08A" />
      </g>
    )}
    {kind === 'chat' && (
      <g>
        <rect x="36" y="28" width="110" height="44" rx="14" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="3" />
        <rect x="114" y="58" width="110" height="44" rx="14" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" />
        <path d="M168 74 C168 70, 162 68, 160 72 C158 68, 152 70, 152 74 C152 79, 160 85, 160 85 C160 85, 168 79, 168 74 Z" fill="#F43F5E" />
        <line x1="54" y1="45" x2="124" y2="45" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
        <line x1="54" y1="56" x2="100" y2="56" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
      </g>
    )}
    {kind === 'stranger' && (
      <g>
        <circle cx="96" cy="54" r="20" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
        <text x="96" y="61" textAnchor="middle" fill="#334155" fontSize="22" fontWeight="800">?</text>
        <path d="M68 102 C68 84 124 84 124 102" fill="#94A3B8" />
        <circle cx="176" cy="65" r="26" fill="#E11D48" />
        <line x1="163" y1="52" x2="189" y2="78" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <line x1="189" y1="52" x2="163" y2="78" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
    {kind === 'strongpass' && (
      <g>
        <path d="M130 22 L176 38 V66 C176 92 156 106 130 114 C104 106 84 92 84 66 V38 Z" fill="#10B981" stroke="#047857" strokeWidth="3" />
        <path d="M112 66 L125 79 L150 52" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )}
  </svg>
);

export const InternetSafetyPage: React.FC = () => {
  const { recordLessonResult } = useProgress();
  const [index, setIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = SAFETY_SCENARIOS[index];
  const selectedOption = scenario.options.find((o) => o.id === selectedOptionId) ?? null;

  const handleChoose = (optId: string, isCorrect: boolean) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optId);
    if (isCorrect) {
      playCorrectSound();
      setCorrectCount((prev) => prev + 1);
    } else {
      playMistakeSound();
    }
  };

  const handleNext = () => {
    playClickSound();
    if (index + 1 >= SAFETY_SCENARIOS.length) {
      const stars = calculateQuizStars(correctCount, SAFETY_SCENARIOS.length);
      recordLessonResult('g4-safety-1', stars);
      playSuccessFanfare();
      setFinished(true);
    } else {
      setIndex(index + 1);
      setSelectedOptionId(null);
    }
  };

  const handleRestart = () => {
    playClickSound();
    setIndex(0);
    setSelectedOptionId(null);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/lop-4"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 hover:text-rose-900"
        >
          <ArrowLeft size={17} />
          Khối Lớp 4
        </Link>

        <button
          type="button"
          onClick={handleRestart}
          className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 border-b-4 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw size={15} />
          Chơi lại
        </button>
      </div>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
        Bài 4.3: Hiệp Sĩ An Toàn Trên Internet
      </h1>

      {finished ? (
        <div className="mt-6">
          <LevelSuccessCard
            title="Hoàn thành thử thách An Toàn Mạng!"
            subtitle={`Con đã xử lý đúng ${correctCount}/${SAFETY_SCENARIOS.length} tình huống để bảo vệ bản thân trên Internet!`}
            stars={calculateQuizStars(correctCount, SAFETY_SCENARIOS.length)}
            metrics={[
              { label: 'Câu trả lời đúng', value: `${correctCount}/${SAFETY_SCENARIOS.length}` },
            ]}
            onReplay={handleRestart}
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {/* Progress header */}
          <div className="flex items-center justify-between text-sm font-bold text-slate-600">
            <span>Tình huống {index + 1}/{SAFETY_SCENARIOS.length} · {scenario.topic}</span>
            <span className="font-mono tabular-nums text-emerald-700">Đúng: {correctCount}</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-rose-100">
            <div
              className="h-full rounded-full bg-rose-500 transition-all duration-300"
              style={{ width: `${((index + 1) / SAFETY_SCENARIOS.length) * 100}%` }}
            />
          </div>

          <div className="rounded-3xl border-2 border-rose-200 bg-white p-6 shadow-xs">
            <ScenarioIllustration kind={scenario.illustration} />

            <h2 className="mt-5 text-lg sm:text-xl font-bold leading-relaxed text-slate-900">
              {scenario.question}
            </h2>

            <div className="mt-5 space-y-3">
              {scenario.options.map((opt) => {
                const chosen = selectedOptionId === opt.id;
                let styleClass =
                  'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/60';
                if (selectedOptionId !== null) {
                  if (opt.isCorrect) {
                    styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                  } else if (chosen && !opt.isCorrect) {
                    styleClass = 'border-rose-400 bg-rose-50 text-rose-900';
                  } else {
                    styleClass = 'border-slate-200 bg-slate-50 text-slate-400';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={selectedOptionId !== null}
                    onClick={() => handleChoose(opt.id, opt.isCorrect)}
                    className={`btn-3d flex w-full items-center gap-3 rounded-2xl border-2 border-b-4 px-5 py-4 text-left text-base font-bold transition-colors ${styleClass}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-mono text-sm font-extrabold uppercase text-slate-700">
                      {opt.id}
                    </span>
                    <span className="flex-1">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div
                className={`mt-5 rounded-2xl border-2 p-4 ${
                  selectedOption.isCorrect
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
                }`}
                data-testid="safety-explanation"
              >
                <div className="flex items-start gap-3">
                  {selectedOption.isCorrect ? (
                    <ShieldCheck size={24} className="shrink-0 text-emerald-600 mt-0.5" />
                  ) : (
                    <AlertTriangle size={24} className="shrink-0 text-amber-600 mt-0.5" />
                  )}
                  <div>
                    <p className="font-extrabold">
                      {selectedOption.isCorrect
                        ? 'Chính xác! Con là Hiệp sĩ An toàn mạng thông thái!'
                        : 'Cố gắng lần sau nhé! Cùng ghi nhớ bài học này:'}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed">
                      {scenario.explanation}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-3d inline-flex items-center gap-2 rounded-2xl border-b-4 border-sky-700 bg-sky-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-600"
                  >
                    {index + 1 >= SAFETY_SCENARIOS.length ? 'Xem kết quả' : 'Tình huống tiếp theo'}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <MascotGuide
            mood={selectedOption ? (selectedOption.isCorrect ? 'cheering' : 'encouraging') : 'thinking'}
            message="Hãy đọc thật kỹ tình huống và chọn cách xử lý giúp con an toàn nhất khi dùng Internet nhé!"
            compact
          />
        </div>
      )}
    </div>
  );
};
