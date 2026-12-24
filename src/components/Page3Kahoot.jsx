import { useEffect, useMemo, useState } from 'react';
import { playCorrectSound, playWrongSound } from '../utils/audio';
import { copyTextToClipboard, getKahootEmbedUrl } from '../utils/media';

const KAHOOT_BTN_STYLES = [
  { bg: 'bg-[#e21b3c] hover:bg-[#c81634] border-[#9e1028]', shape: '▲' },
  { bg: 'bg-[#1368ce] hover:bg-[#105ab3] border-[#0b4082]', shape: '◆' },
  { bg: 'bg-[#d89e00] hover:bg-[#c08c00] border-[#946c00]', shape: '●' },
  { bg: 'bg-[#26890c] hover:bg-[#20730a] border-[#165206]', shape: '■' },
];

export default function Page3Kahoot({
  teacher,
  lesson,
  isPrev,
  onUpdateKahoot,
  onShowToast,
  onLaunchConfetti,
  onGoToPage,
}) {
  const hasDirectKahoot = Boolean(
    (lesson.kahootPin || '').trim() ||
      (lesson.kahootUrl &&
        !/^https?:\/\/(www\.)?kahoot\.it\/?$/i.test(lesson.kahootUrl.trim()))
  );

  const [activeTab, setActiveTab] = useState(hasDirectKahoot ? 'teacher' : 'mini');
  const [quickLink, setQuickLink] = useState(lesson.kahootUrl || '');
  const [quickPin, setQuickPin] = useState(lesson.kahootPin || '');
  const [isExpanded, setIsExpanded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  // Mini-Kahoot state
  const [miniIndex, setMiniIndex] = useState(0);
  const [miniScore, setMiniScore] = useState(0);
  const [miniLocked, setMiniLocked] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    setQuickLink(lesson.kahootUrl || '');
    setQuickPin(lesson.kahootPin || '');
  }, [lesson.kahootUrl, lesson.kahootPin]);

  const questions = useMemo(() => {
    if (Array.isArray(lesson.miniQuestions) && lesson.miniQuestions.length > 0) {
      return lesson.miniQuestions;
    }
    return [
      {
        emoji: lesson.icon || '🌟',
        q: `Hôm nay ${teacher.name} đang hướng dẫn lớp mình bài học gì nhỉ?`,
        options: [lesson.title, 'Đi ngủ trưa', 'Xem tivi', 'Đi siêu thị'],
        correct: 0,
      },
    ];
  }, [lesson, teacher.name]);

  const embedUrl = getKahootEmbedUrl(lesson);
  const pinDisplay = (lesson.kahootPin || '').trim() || 'Chưa gắn';

  const handleCopyPin = async () => {
    const pin = (lesson.kahootPin || '').trim();
    if (!pin) {
      onShowToast('Bài giảng này chưa có mã PIN Kahoot!', 'warn');
      return;
    }
    try {
      await copyTextToClipboard(pin);
      onShowToast(`Đã sao chép mã PIN: ${pin}`, 'success');
    } catch {
      onShowToast(`Không thể sao chép tự động, cô hãy nhập mã ${pin}`, 'warn');
    }
  };

  const handleReloadEmbed = () => {
    setIframeKey((k) => k + 1);
    onShowToast('Đã tải lại khung Kahoot!', 'info');
  };

  const handleOpenRoom = () => {
    window.open(embedUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSaveQuick = () => {
    onUpdateKahoot(quickLink.trim() || 'https://kahoot.it', quickPin.trim());
    setIframeKey((k) => k + 1);
    onShowToast('Đã cập nhật Kahoot cho bài giảng này!', 'success');
  };

  const handleAnswer = (choiceIdx) => {
    if (miniLocked) return;
    setMiniLocked(true);
    const item = questions[miniIndex];
    const isCorrect = choiceIdx === Number(item.correct);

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
      if (nextIdx < questions.length) {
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

  const currentQuestion = questions[Math.min(miniIndex, questions.length - 1)];
  const starsText = Array.from({ length: questions.length }, (_, i) =>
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
            🎮 Trò Chơi Kahoot • {lesson.title}
          </h2>
        </div>

        <div className="flex bg-black/25 p-1.5 rounded-2xl gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('teacher')}
            className={`px-4 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer ${
              activeTab === 'teacher'
                ? 'bg-white text-purple-900 shadow'
                : 'text-white/85 hover:text-white'
            }`}
          >
            🔗 Kahoot trực tiếp
          </button>
          <button
            type="button"
            onClick={() => {
              setIsExpanded(false);
              setActiveTab('mini');
            }}
            className={`px-4 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer ${
              activeTab === 'mini'
                ? 'bg-white text-purple-900 shadow'
                : 'text-white/85 hover:text-white'
            }`}
          >
            ⭐ Mini-Kahoot nội bộ
          </button>
        </div>
      </div>

      {/* TAB 1: KHUNG NHÚNG KAHOOT TRỰC TIẾP */}
      {activeTab === 'teacher' ? (
        <div className="space-y-4">
          <div
            className={`bg-white/10 backdrop-blur-md rounded-3xl p-3 sm:p-4 border-2 border-white/25 shadow-xl flex flex-col ${
              isExpanded
                ? 'fixed inset-2 sm:inset-4 z-50 bg-purple-900 h-[calc(100vh-1rem)] sm:h-[calc(100vh-2rem)]'
                : ''
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 px-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-white text-purple-900 font-black text-sm sm:text-base px-3.5 py-1.5 rounded-xl shadow">
                  PIN: <span className="tracking-widest">{pinDisplay}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyPin}
                  className="btn-3d bg-white/20 hover:bg-white/30 text-white font-extrabold text-xs sm:text-sm px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  📋 Sao chép PIN
                </button>
                <button
                  type="button"
                  onClick={handleReloadEmbed}
                  className="btn-3d bg-white/20 hover:bg-white/30 text-white font-extrabold text-xs sm:text-sm px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  🔄 Tải lại
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  className="btn-3d bg-amber-400 hover:bg-amber-300 text-purple-950 font-black text-xs sm:text-sm px-3.5 py-1.5 rounded-xl shadow cursor-pointer"
                >
                  {isExpanded ? '✕ Thu nhỏ' : '⛶ Phóng to'}
                </button>
                <button
                  type="button"
                  onClick={handleOpenRoom}
                  className="btn-3d bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-xs sm:text-sm px-3.5 py-1.5 rounded-xl shadow cursor-pointer"
                >
                  🚀 Mở tab mới
                </button>
              </div>
            </div>

            <div className="relative w-full h-[460px] sm:h-[520px] flex-1 rounded-2xl overflow-hidden bg-white shadow-inner">
              <iframe
                key={`${embedUrl}-${iframeKey}`}
                src={embedUrl}
                title="Trò chơi Kahoot"
                className="w-full h-full border-0"
                allow="fullscreen; autoplay; clipboard-write"
                allowFullScreen
              />
            </div>

            <p className="text-[11px] sm:text-xs text-purple-200 mt-2.5 px-1 truncate">
              Đang nhúng: {embedUrl}
            </p>
          </div>

          <div className="bg-white text-slate-800 rounded-3xl p-4 sm:p-5 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-6">
                <label className="text-xs font-extrabold text-slate-500">
                  Link Kahoot Challenge / Assign
                </label>
                <input
                  type="text"
                  value={quickLink}
                  onChange={(e) => setQuickLink(e.target.value)}
                  placeholder="https://kahoot.it/challenge/... hoặc https://kahoot.it"
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border-2 border-purple-200 font-semibold text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="md:col-span-3">
                <label className="text-xs font-extrabold text-slate-500">Mã Game PIN</label>
                <input
                  type="text"
                  value={quickPin}
                  onChange={(e) => setQuickPin(e.target.value)}
                  placeholder="VD: 976709"
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border-2 border-purple-200 font-extrabold text-sm tracking-widest focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="md:col-span-3">
                <button
                  type="button"
                  onClick={handleSaveQuick}
                  className="btn-3d w-full bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-2.5 px-4 rounded-xl border-b-4 border-purple-900 text-sm cursor-pointer"
                >
                  💾 Cập nhật & Tải lại
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB 2: MINI-KAHOOT NỘI BỘ THEO TỪNG BÀI GIẢNG */
        <div>
          <div className="flex items-center justify-between bg-white/15 rounded-2xl px-4 py-2.5 mb-4">
            <span className="font-extrabold text-sm sm:text-base">
              Câu hỏi {Math.min(miniIndex + 1, questions.length)} / {questions.length}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm hidden sm:inline">Sao:</span>
              <span className="text-xl tracking-widest">{starsText}</span>
            </div>
          </div>

          {!quizDone ? (
            <div>
              <div className="bg-white text-slate-800 rounded-3xl p-5 sm:p-6 text-center shadow-lg mb-4">
                <div className="text-5xl mb-2">{currentQuestion.emoji || '⭐'}</div>
                <h3 className="font-display font-black text-xl sm:text-2xl text-purple-950">
                  {currentQuestion.q}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((idx) => (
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
                    <span>{currentQuestion.options[idx] || `Đáp án ${idx + 1}`}</span>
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
                Các bé đã xuất sắc giành được {miniScore} / {questions.length} ngôi sao!
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetMini}
                  className="btn-3d bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-6 py-3 rounded-2xl border-b-4 border-purple-900 cursor-pointer"
                >
                  🔄 Chơi lại
                </button>
                <button
                  type="button"
                  onClick={() => onGoToPage(4)}
                  className="btn-3d bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold px-6 py-3 rounded-2xl border-b-4 border-amber-600 cursor-pointer"
                >
                  🎵 Sang Ga 4: Hát Vui Nhộn ➡️
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
