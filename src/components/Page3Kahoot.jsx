import { useEffect, useState } from 'react';
import { MINI_QUESTIONS } from '../data/constants';
import { playCorrectSound, playWrongSound } from '../utils/audio';

const KAHOOT_BTN_STYLES = [
  {
    bg: 'bg-[#e21b3c] hover:bg-[#c81634] border-[#9e1028]',
    shape: '▲',
  },
  {
    bg: 'bg-[#1368ce] hover:bg-[#105ab3] border-[#0b4082]',
    shape: '◆',
  },
  {
    bg: 'bg-[#d89e00] hover:bg-[#c08c00] border-[#946c00]',
    shape: '●',
  },
  {
    bg: 'bg-[#26890c] hover:bg-[#20730a] border-[#165206]',
    shape: '■',
  },
];

export default function Page3Kahoot({
  config,
  isPrev,
  onUpdateKahoot,
  onShowToast,
  onLaunchConfetti,
  onGoToPage,
}) {
  const [activeTab, setActiveTab] = useState('teacher');
  const [quickLink, setQuickLink] = useState(config.kahootUrl || '');
  const [quickPin, setQuickPin] = useState(config.kahootPin || '');

  // Mini-Kahoot state
  const [miniIndex, setMiniIndex] = useState(0);
  const [miniScore, setMiniScore] = useState(0);
  const [miniLocked, setMiniLocked] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    setQuickLink(config.kahootUrl || '');
    setQuickPin(config.kahootPin || '');
  }, [config.kahootUrl, config.kahootPin]);

  const pinDisplay = config.kahootPin || '976709';
  const linkDisplay = config.kahootUrl || 'https://kahoot.it';

  const handleCopyPin = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(pinDisplay);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = pinDisplay;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      onShowToast(`Đã sao chép mã PIN: ${pinDisplay}`, 'success');
    } catch {
      onShowToast(`Không thể sao chép tự động, cô hãy nhập mã ${pinDisplay}`, 'warn');
    }
  };

  const handleOpenRoom = () => {
    const target =
      config.kahootUrl && config.kahootUrl.startsWith('http')
        ? config.kahootUrl
        : 'https://kahoot.it';
    window.open(target, '_blank', 'noopener,noreferrer');
  };

  const handleSaveQuick = () => {
    onUpdateKahoot(quickLink.trim() || 'https://kahoot.it', quickPin.trim() || '976709');
    onShowToast('Đã cập nhật Mã PIN & Link Kahoot!', 'success');
  };

  const handleAnswer = (choiceIdx) => {
    if (miniLocked) return;
    setMiniLocked(true);
    const item = MINI_QUESTIONS[miniIndex];
    const isCorrect = choiceIdx === item.correct;

    if (isCorrect) {
      setMiniScore((s) => s + 1);
      playCorrectSound();
      setFeedback({
        ok: true,
        text: '🎉 Đúng rồi! Các bé giỏi quá! (+1 Ngôi sao ⭐)',
      });
    } else {
      playWrongSound();
      setFeedback({
        ok: false,
        text: `😊 Chưa đúng rồi! Đáp án đúng là: "${item.options[item.correct]}" nhé!`,
      });
    }

    setTimeout(() => {
      const nextIdx = miniIndex + 1;
      if (nextIdx < MINI_QUESTIONS.length) {
        setMiniIndex(nextIdx);
        setFeedback(null);
        setMiniLocked(false);
      } else {
        setQuizDone(true);
        onLaunchConfetti();
      }
    }, 1600);
  };

  const handleResetMini = () => {
    setMiniIndex(0);
    setMiniScore(0);
    setMiniLocked(false);
    setFeedback(null);
    setQuizDone(false);
  };

  const currentQuestion = MINI_QUESTIONS[miniIndex];
  const starsText = Array.from({ length: MINI_QUESTIONS.length }, (_, i) =>
    i < miniScore ? '⭐' : '☆'
  ).join('');

  return (
    <section
      className={`book-page ${isPrev ? 'flip-prev' : ''} bg-gradient-to-br from-purple-700 via-indigo-800 to-violet-900 text-white rounded-[2rem] p-5 sm:p-8 border-4 border-purple-300 relative`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="bg-white/20 text-amber-300 font-extrabold text-xs px-3 py-1 rounded-full">
            Trang 3 / 4 • Ga Trò Chơi
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl mt-1">
            🎮 Trò Chơi Kahoot! Tàu Metro
          </h2>
        </div>

        <div className="flex bg-black/25 p-1.5 rounded-2xl gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('teacher')}
            className={`px-4 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer ${
              activeTab === 'teacher'
                ? 'bg-amber-400 text-purple-950 shadow'
                : 'text-white hover:bg-white/10'
            }`}
          >
            🔗 Mở Kahoot của cô
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mini')}
            className={`px-4 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer ${
              activeTab === 'mini'
                ? 'bg-amber-400 text-purple-950 shadow'
                : 'text-white hover:bg-white/10'
            }`}
          >
            ⭐ Chơi thử Mini-Kahoot ngay
          </button>
        </div>
      </div>

      {/* TAB 1: MỞ KAHOOT CỦA CÔ */}
      {activeTab === 'teacher' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/20 text-center">
            <p className="text-purple-200 font-bold text-sm uppercase tracking-wider">
              Mã GAME PIN cho cả lớp
            </p>
            <div className="my-3 bg-white text-purple-900 font-black text-5xl sm:text-7xl tracking-[0.18em] py-5 px-4 rounded-2xl shadow-inner">
              {pinDisplay}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopyPin}
                className="btn-3d bg-white hover:bg-purple-50 text-purple-900 font-black text-base sm:text-lg px-6 py-4 rounded-2xl shadow-lg border-b-4 border-purple-300 cursor-pointer"
              >
                📋 Sao chép mã PIN
              </button>
              <button
                type="button"
                onClick={handleOpenRoom}
                className="btn-3d bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-purple-950 font-black text-base sm:text-lg px-7 py-4 rounded-2xl shadow-lg border-b-4 border-amber-600 cursor-pointer"
              >
                🚀 Mở Kahoot.it
              </button>
            </div>
            <p className="text-xs text-purple-200 mt-3 truncate">Đích mở: {linkDisplay}</p>
          </div>

          <div className="lg:col-span-5 bg-white text-slate-800 rounded-3xl p-5 shadow-lg">
            <h3 className="font-extrabold text-lg text-purple-900 mb-3">
              ⚡ Cập nhật nhanh Link / PIN
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-extrabold text-slate-500">
                  Link phòng chơi Kahoot (tùy chọn)
                </label>
                <input
                  type="text"
                  value={quickLink}
                  onChange={(e) => setQuickLink(e.target.value)}
                  placeholder="https://kahoot.it hoặc link quiz..."
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border-2 border-purple-200 font-semibold text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold text-slate-500">Mã Game PIN</label>
                <input
                  type="text"
                  value={quickPin}
                  onChange={(e) => setQuickPin(e.target.value)}
                  placeholder="VD: 845 9201"
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border-2 border-purple-200 font-extrabold text-base tracking-widest focus:outline-none focus:border-purple-500"
                />
              </div>
              <button
                type="button"
                onClick={handleSaveQuick}
                className="btn-3d w-full bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-2.5 rounded-xl border-b-4 border-purple-900 cursor-pointer"
              >
                💾 Hiển thị Mã PIN lên màn hình
              </button>
            </div>
            <div className="mt-4 bg-purple-50 rounded-2xl p-3 text-xs text-purple-900 font-semibold leading-relaxed">
              💡 <strong>Mẹo chiếu lớp mầm non:</strong> Cô nhập Mã PIN từ máy chiếu, sau đó bấm{' '}
              <em>"Mở Kahoot.it"</em> hoặc dùng chế độ <em>"Mini-Kahoot ngay"</em> bên cạnh để cả
              lớp giơ tay chọn đáp án trực tiếp!
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: MINI-KAHOOT 4 CÂU HỎI MẦM NON */
        <div>
          <div className="flex items-center justify-between bg-white/15 rounded-2xl px-4 py-2.5 mb-4">
            <span className="font-extrabold text-sm sm:text-base">
              Câu hỏi {Math.min(miniIndex + 1, MINI_QUESTIONS.length)} / {MINI_QUESTIONS.length}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">Sao thưởng:</span>
              <span className="text-xl tracking-widest">{starsText}</span>
            </div>
          </div>

          {!quizDone ? (
            <div>
              <div className="bg-white text-slate-800 rounded-3xl p-5 sm:p-6 text-center shadow-lg mb-4">
                <div className="text-5xl mb-2">{currentQuestion.emoji}</div>
                <h3 className="font-display font-black text-xl sm:text-2xl text-purple-950">
                  {currentQuestion.q}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={miniLocked}
                    onClick={() => handleAnswer(idx)}
                    className={`btn-3d flex items-center gap-4 ${KAHOOT_BTN_STYLES[idx].bg} text-white font-extrabold text-base sm:text-lg p-4 rounded-2xl border-b-4 text-left cursor-pointer disabled:opacity-80`}
                  >
                    <span className="w-10 h-10 rounded-xl bg-black/20 flex items-center justify-center text-2xl shrink-0">
                      {KAHOOT_BTN_STYLES[idx].shape}
                    </span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>

              {feedback && (
                <div
                  className={`mt-4 rounded-2xl p-4 text-center font-extrabold text-base sm:text-lg text-white shadow ${
                    feedback.ok ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white text-slate-800 rounded-3xl p-8 text-center shadow-xl">
              <div className="text-6xl mb-3">🏆</div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-purple-900">
                Hoan hô cả lớp thật xuất sắc!
              </h3>
              <p className="text-lg font-bold text-slate-600 mt-2">
                Các bé đã xuất sắc giành được {miniScore} / {MINI_QUESTIONS.length} ngôi sao!
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetMini}
                  className="btn-3d bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-6 py-3 rounded-2xl border-b-4 border-purple-900 cursor-pointer"
                >
                  🔄 Chơi lại từ đầu
                </button>
                <button
                  type="button"
                  onClick={() => onGoToPage(4)}
                  className="btn-3d bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold px-6 py-3 rounded-2xl border-b-4 border-amber-600 cursor-pointer"
                >
                  🎵 Sang Ga 4: Hát Cùng Metro ➡️
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
