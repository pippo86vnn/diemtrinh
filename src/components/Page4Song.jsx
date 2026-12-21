import { useEffect, useRef, useState } from 'react';
import { KARAOKE_LINES, MELODY_NOTES } from '../data/constants';
import { formatAudioTime, playMelodyNote } from '../utils/audio';
import { getOptimizedAvatarUrl, parseYoutubeEmbedUrl } from '../utils/media';

export default function Page4Song({
  config,
  localAudioUrl,
  isPrev,
  onUpdateSongUrl,
  onUploadLocalAudio,
  onShowToast,
  onLaunchConfetti,
  onCelebrate,
  onGoToPage,
}) {
  const hasTeacherSong = Boolean(localAudioUrl || (config.songYoutubeUrl || '').trim());
  const [activeTab, setActiveTab] = useState(hasTeacherSong ? 'teacher' : 'demo');
  const [quickSongInput, setQuickSongInput] = useState('');

  // Small avatar fallback
  const [smallAvatarSrc, setSmallAvatarSrc] = useState(
    getOptimizedAvatarUrl(config.avatarDataUrl, 96)
  );
  const [smallAvatarHidden, setSmallAvatarHidden] = useState(!config.avatarDataUrl);
  const [smallFallbackTried, setSmallFallbackTried] = useState(false);

  // MP3 player state
  const audioRef = useRef(null);
  const [isMp3Playing, setIsMp3Playing] = useState(false);
  const [mp3Status, setMp3Status] = useState('Sẵn sàng');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  // Karaoke state
  const [isKaraokePlaying, setIsKaraokePlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const karaokeTimerRef = useRef(null);
  const karaokeStepRef = useRef(0);

  useEffect(() => {
    setSmallAvatarSrc(getOptimizedAvatarUrl(config.avatarDataUrl, 96));
    setSmallAvatarHidden(!config.avatarDataUrl);
    setSmallFallbackTried(false);
  }, [config.avatarDataUrl]);

  // Cleanup karaoke timer on unmount
  useEffect(() => {
    return () => {
      if (karaokeTimerRef.current) {
        clearInterval(karaokeTimerRef.current);
      }
    };
  }, []);

  const stopKaraoke = () => {
    setIsKaraokePlaying(false);
    if (karaokeTimerRef.current) {
      clearInterval(karaokeTimerRef.current);
      karaokeTimerRef.current = null;
    }
    setActiveLineIdx(-1);
  };

  const toggleKaraoke = () => {
    if (isKaraokePlaying) {
      stopKaraoke();
      return;
    }
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    setIsKaraokePlaying(true);
    karaokeStepRef.current = 0;

    const tick = () => {
      const step = karaokeStepRef.current;
      playMelodyNote(MELODY_NOTES[step % MELODY_NOTES.length]);
      setActiveLineIdx(Math.floor(step / 4) % KARAOKE_LINES.length);
      karaokeStepRef.current = step + 1;
    };

    tick();
    karaokeTimerRef.current = setInterval(tick, 520);
  };

  const handleSwitchTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'teacher') {
      stopKaraoke();
    } else if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  };

  const songUrl = (config.songYoutubeUrl || '').trim();
  const embedUrl = !localAudioUrl ? parseYoutubeEmbedUrl(songUrl) : '';
  const mp3Src = localAudioUrl || (!embedUrl ? songUrl : '');

  const handleToggleMp3 = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {
        onShowToast('Trình duyệt cần bấm trực tiếp để phát nhạc!', 'warn');
      });
    } else {
      audio.pause();
    }
  };

  const handleReplayMp3 = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  const handleSeek = (val) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      audio.currentTime = (Number(val) / 100) * audio.duration;
    }
  };

  const handleVolume = (val) => {
    const v = parseFloat(val);
    setVolume(v);
    if (audioRef.current) {
      audioRef.current.volume = v;
    }
  };

  const handleQuickApplySong = () => {
    const val = quickSongInput.trim();
    if (!val) {
      onShowToast('Cô hãy dán link YouTube hoặc MP3 nhé!', 'warn');
      return;
    }
    onUpdateSongUrl(val);
    setQuickSongInput('');
    onShowToast('Đã gắn bài hát thành công!', 'success');
  };

  const seekPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      className={`book-page ${isPrev ? 'flip-prev' : ''} bg-gradient-to-b from-amber-50 via-white to-sky-50 rounded-[2rem] p-5 sm:p-8 border-4 border-amber-300 relative`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="bg-amber-100 text-amber-800 font-extrabold text-xs px-3 py-1 rounded-full">
            Trang 4 / 4 • Ga Âm Nhạc
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-amber-900 mt-1">
            🎵 Bài Hát Về Tàu Metro
          </h2>
        </div>

        <div className="flex bg-amber-100 p-1.5 rounded-2xl gap-1">
          <button
            type="button"
            onClick={() => handleSwitchTab('teacher')}
            className={`px-4 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer ${
              activeTab === 'teacher'
                ? 'bg-amber-500 text-white shadow'
                : 'text-amber-900 hover:bg-amber-200'
            }`}
          >
            🎧 Bài hát Tàu Metro
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTab('demo')}
            className={`px-4 py-2 rounded-xl font-extrabold text-sm transition cursor-pointer ${
              activeTab === 'demo'
                ? 'bg-amber-500 text-white shadow'
                : 'text-amber-900 hover:bg-amber-200'
            }`}
          >
            🎤 Karaoke mẫu
          </button>
        </div>
      </div>

      {/* TAB 1: BÀI HÁT CỦA CÔ */}
      {activeTab === 'teacher' ? (
        <div className="bg-gradient-to-br from-sky-100 via-white to-amber-100 rounded-3xl p-5 sm:p-6 border-2 border-amber-200 shadow-inner mb-5">
          {hasTeacherSong ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Sân khấu hoạt hình & Cô Diễm Trinh cổ vũ */}
              <div className="lg:col-span-5 flex flex-col items-center bg-white/80 rounded-3xl p-5 border-2 border-sky-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-3 left-6 text-2xl animate-note-1">🎵</div>
                <div className="absolute top-5 right-6 text-2xl animate-note-2">🎶</div>

                <div className="flex items-center gap-3 self-start mb-2 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200">
                  {!smallAvatarHidden && (
                    <img
                      src={smallAvatarSrc}
                      alt="Cô Diễm Trinh cổ vũ"
                      width="40"
                      height="40"
                      decoding="async"
                      className="w-10 h-10 rounded-full object-cover border-2 border-rose-400"
                      onError={() => {
                        if (
                          !smallFallbackTried &&
                          config.avatarDataUrl &&
                          smallAvatarSrc !== config.avatarDataUrl
                        ) {
                          setSmallFallbackTried(true);
                          setSmallAvatarSrc(config.avatarDataUrl);
                        } else {
                          setSmallAvatarHidden(true);
                        }
                      }}
                    />
                  )}
                  <span className="text-xs font-extrabold text-rose-700">
                    Cô Diễm Trinh cổ vũ các bé! 👏
                  </span>
                </div>

                <div className={`my-2 ${isMp3Playing ? 'animate-train-bounce' : ''}`}>
                  <svg viewBox="0 0 260 140" className="w-48 sm:w-56 h-auto">
                    <rect x="15" y="35" width="215" height="78" rx="24" fill="#ffffff" stroke="#0284c7" strokeWidth="5" />
                    <rect x="15" y="86" width="215" height="17" fill="#0284c7" />
                    <rect x="35" y="50" width="38" height="26" rx="6" fill="#38bdf8" />
                    <rect x="85" y="50" width="38" height="26" rx="6" fill="#38bdf8" />
                    <rect x="135" y="50" width="38" height="26" rx="6" fill="#38bdf8" />
                    <path d="M185 46 H212 C220 46 224 60 224 78 H185 Z" fill="#0ea5e9" />
                    <circle cx="215" cy="94" r="5" fill="#facc15" />
                    <circle cx="55" cy="116" r="11" fill="#334155" />
                    <circle cx="115" cy="116" r="11" fill="#334155" />
                    <circle cx="185" cy="116" r="11" fill="#334155" />
                  </svg>
                </div>

                <div
                  className={`flex items-end justify-center gap-2 h-12 w-full mt-1 ${
                    isMp3Playing ? 'eq-playing' : ''
                  }`}
                >
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="eq-bar" />
                  ))}
                </div>
              </div>

              {/* Trình phát YouTube hoặc MP3 */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center">
                {embedUrl ? (
                  <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md">
                    <iframe
                      className="w-full h-full"
                      src={embedUrl}
                      title="Bài hát Tàu Metro"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="w-full bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-display font-black text-xl text-sky-900">
                          🎵 Bài Hát Về Tàu Metro
                        </h3>
                        <p className="text-xs font-bold text-slate-500">
                          Bấm nút Phát để cả lớp cùng vỗ tay hát vang nhé!
                        </p>
                      </div>
                      <span className="text-xs font-extrabold bg-sky-100 text-sky-700 px-3 py-1 rounded-full">
                        {mp3Status}
                      </span>
                    </div>

                    <audio
                      ref={audioRef}
                      src={mp3Src}
                      preload="metadata"
                      className="w-full mb-4"
                      controls
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                      onPlay={() => {
                        setIsMp3Playing(true);
                        setMp3Status('🎶 Đang phát nhạc');
                      }}
                      onPause={() => {
                        setIsMp3Playing(false);
                        setMp3Status('Đang tạm dừng');
                      }}
                      onEnded={() => {
                        setIsMp3Playing(false);
                        setMp3Status('🎉 Đã hát xong!');
                        onLaunchConfetti();
                        onShowToast(
                          '🎉 Tuyệt vời! Cả lớp đã hát xong bài hát Tàu Metro!',
                          'success'
                        );
                      }}
                    />

                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-extrabold text-slate-600 w-10">
                        {formatAudioTime(currentTime)}
                      </span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={seekPercent}
                        onChange={(e) => handleSeek(e.target.value)}
                        className="flex-1 accent-sky-500 cursor-pointer h-2.5 rounded-lg"
                      />
                      <span className="text-xs font-extrabold text-slate-600 w-10 text-right">
                        {formatAudioTime(duration)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleToggleMp3}
                          className="btn-3d bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white font-black text-base px-6 py-3 rounded-2xl shadow border-b-4 border-rose-700 cursor-pointer"
                        >
                          {isMp3Playing ? '⏸️ Tạm dừng' : '▶️ Phát nhạc'}
                        </button>
                        <button
                          type="button"
                          onClick={handleReplayMp3}
                          className="btn-3d bg-sky-100 hover:bg-sky-200 text-sky-800 font-extrabold px-4 py-3 rounded-2xl cursor-pointer"
                        >
                          🔁 Phát lại
                        </button>
                      </div>

                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                        <span className="text-sm">🔊</span>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={volume}
                          onChange={(e) => handleVolume(e.target.value)}
                          className="w-20 accent-amber-500 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center max-w-lg mx-auto py-6">
              <div className="text-5xl mb-2">🎶</div>
              <h3 className="font-extrabold text-xl text-amber-900">Chưa có bài hát của cô</h3>
              <p className="text-slate-600 text-sm mb-4">
                Cô có thể dán link YouTube / MP3 hoặc tải file nhạc từ máy tính!
              </p>
              <div className="flex flex-col sm:flex-row gap-2 mb-3">
                <input
                  type="text"
                  value={quickSongInput}
                  onChange={(e) => setQuickSongInput(e.target.value)}
                  placeholder="Dán link YouTube hoặc MP3 bài hát..."
                  className="flex-1 px-4 py-2.5 rounded-xl border-2 border-amber-200 font-semibold text-sm focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={handleQuickApplySong}
                  className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Gắn Nhạc
                </button>
              </div>
              <label className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-4 py-2 rounded-xl text-sm cursor-pointer">
                📁 Chọn file MP3 từ máy
                <input
                  type="file"
                  accept="audio/mp3,audio/*"
                  className="hidden"
                  onChange={(e) => {
                    onUploadLocalAudio(e);
                    setActiveTab('teacher');
                  }}
                />
              </label>
            </div>
          )}
        </div>
      ) : (
        /* TAB 2: KARAOKE MẪU + WEB AUDIO */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-6">
          <div className="lg:col-span-5 flex flex-col items-center bg-gradient-to-b from-sky-200 to-amber-100 rounded-3xl p-5 border-4 border-white shadow-md relative overflow-hidden">
            <div className="absolute top-6 left-10 text-3xl animate-note-1">🎵</div>
            <div className="absolute top-8 right-12 text-3xl animate-note-2">🎶</div>
            <div className="absolute top-14 left-1/2 text-2xl animate-note-3">✨</div>

            <div className={`mt-6 mb-4 ${isKaraokePlaying ? 'animate-train-bounce' : ''}`}>
              <svg viewBox="0 0 260 150" className="w-56 sm:w-64 h-auto">
                <rect x="15" y="40" width="215" height="80" rx="24" fill="#ffffff" stroke="#0284c7" strokeWidth="5" />
                <rect x="15" y="92" width="215" height="18" fill="#0284c7" />
                <rect x="35" y="56" width="38" height="28" rx="6" fill="#38bdf8" />
                <rect x="85" y="56" width="38" height="28" rx="6" fill="#38bdf8" />
                <rect x="135" y="56" width="38" height="28" rx="6" fill="#38bdf8" />
                <path d="M185 52 H212 C220 52 224 66 224 84 H185 Z" fill="#0ea5e9" />
                <circle cx="204" cy="68" r="3" fill="#ffffff" />
                <circle cx="215" cy="99" r="5" fill="#facc15" />
                <circle cx="55" cy="122" r="12" fill="#334155" />
                <circle cx="115" cy="122" r="12" fill="#334155" />
                <circle cx="185" cy="122" r="12" fill="#334155" />
              </svg>
            </div>

            <h3 className="font-display font-black text-xl text-sky-900 text-center">
              "Đi Tàu Metro Thật Là Vui"
            </h3>
            <p className="text-xs font-bold text-sky-700 mb-4">
              Nhạc thiếu nhi vui tươi • Vỗ tay hát theo nhịp
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={toggleKaraoke}
                className="btn-3d bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white font-black px-6 py-3 rounded-2xl shadow border-b-4 border-rose-700 cursor-pointer"
              >
                {isKaraokePlaying ? '⏸️ Tạm dừng' : '▶️ Phát nhạc & Hát'}
              </button>
              <button
                type="button"
                onClick={stopKaraoke}
                className="btn-3d bg-white hover:bg-slate-100 text-slate-700 font-extrabold px-4 py-3 rounded-2xl border-2 border-slate-200 cursor-pointer"
              >
                ⏹️ Dừng
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-amber-700 text-sm">🎤 Lời bài hát Karaoke:</span>
              <span className="text-xs font-bold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                {isKaraokePlaying ? '🎶 Đang phát nhạc...' : 'Sẵn sàng hát'}
              </span>
            </div>
            <div className="space-y-2.5 text-center sm:text-left">
              {KARAOKE_LINES.map((line, i) => {
                const isActive = i === activeLineIdx;
                return (
                  <div
                    key={i}
                    className={`px-4 py-2.5 rounded-2xl transition-all duration-300 font-extrabold ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-300 to-yellow-200 text-amber-950 scale-[1.03] shadow-md text-base sm:text-lg'
                        : 'bg-slate-50 text-slate-600 text-sm sm:text-base'
                    }`}
                  >
                    {line}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Nút Hoàn thành chuyến đi & Đọc lại */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-3 border-t-2 border-amber-100">
        <button
          type="button"
          onClick={onCelebrate}
          className="btn-3d bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black text-lg sm:text-xl px-8 py-4 rounded-2xl shadow-lg border-b-4 border-emerald-700 cursor-pointer"
        >
          🎉 Chúc mừng bé hoàn thành chuyến đi!
        </button>
        <button
          type="button"
          onClick={() => onGoToPage(1)}
          className="btn-3d bg-white hover:bg-sky-50 text-sky-700 font-extrabold text-base px-6 py-4 rounded-2xl border-2 border-sky-300 cursor-pointer"
        >
          🔄 Đọc lại từ Trang 1
        </button>
      </div>
    </section>
  );
}
