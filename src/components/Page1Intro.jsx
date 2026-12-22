import { useEffect, useRef, useState } from 'react';
import { COVER_BGM_TRACKS } from '../data/constants';
import { getOptimizedAvatarUrl } from '../utils/media';
import { playTrainWhistleSound } from '../utils/audio';

export default function Page1Intro({ config, isPrev, onGoToPage }) {
  const optimizedUrl = getOptimizedAvatarUrl(config.avatarDataUrl, 288);
  const [imgSrc, setImgSrc] = useState(optimizedUrl);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [fallbackTried, setFallbackTried] = useState(false);

  // Nhạc nền trang bìa (2 bài tự động chuyển tiếp)
  const bgmAudioRef = useRef(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isBgmPlaying, setIsBgmPlaying] = useState(false);
  const [bgmVolume, setBgmVolume] = useState(0.5);
  const shouldPlayOnTrackChange = useRef(false);

  useEffect(() => {
    const audio = bgmAudioRef.current;
    if (!audio) return;
    audio.volume = bgmVolume;
  }, [bgmVolume]);

  useEffect(() => {
    const audio = bgmAudioRef.current;
    if (!audio) return;
    audio.load();
    if (shouldPlayOnTrackChange.current) {
      shouldPlayOnTrackChange.current = false;
      audio.play().catch(() => {});
    }
  }, [trackIndex]);

  useEffect(() => {
    const audio = bgmAudioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    // Thử phát tự động (trình duyệt có thể chặn cho đến khi cô bấm nút)
    audio.play().catch(() => {});
    return () => {
      audio.pause();
    };
  }, []);

  const handleToggleBgm = () => {
    const audio = bgmAudioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const handleSelectTrack = (idx) => {
    const audio = bgmAudioRef.current;
    if (idx === trackIndex) {
      if (audio) {
        if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      }
      return;
    }
    shouldPlayOnTrackChange.current = true;
    setTrackIndex(idx);
  };

  const handleTrackEnded = () => {
    shouldPlayOnTrackChange.current = true;
    setTrackIndex((prev) => (prev + 1) % COVER_BGM_TRACKS.length);
  };

  useEffect(() => {
    setImgSrc(getOptimizedAvatarUrl(config.avatarDataUrl, 288));
    setImgLoaded(false);
    setImgFailed(false);
    setFallbackTried(false);
  }, [config.avatarDataUrl]);

  const handleImgError = () => {
    if (!fallbackTried && config.avatarDataUrl && imgSrc !== config.avatarDataUrl) {
      setFallbackTried(true);
      setImgSrc(config.avatarDataUrl);
      return;
    }
    setImgFailed(true);
  };

  return (
    <section
      className={`book-page ${isPrev ? 'flip-prev' : ''} bg-white rounded-[2rem] p-5 sm:p-8 border-4 border-sky-200 relative overflow-hidden`}
    >
      <div className="absolute top-4 right-5 bg-sky-100 text-sky-700 font-extrabold text-xs sm:text-sm px-3 py-1 rounded-full">
        Trang 1 / 4 • Bìa Sách
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mt-2">
        {/* Cột Trái: Hình minh họa SVG Cô Diễm Trinh & Tàu Metro */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-100 border-4 border-sky-200 shadow-inner p-3">
            <svg viewBox="0 0 500 320" className="w-full h-auto rounded-2xl">
              <circle cx="430" cy="55" r="32" fill="#facc15" />
              <circle cx="430" cy="55" r="42" fill="#fde047" opacity="0.35" />

              <g className="animate-cloud" fill="#ffffff" opacity="0.92">
                <ellipse cx="90" cy="58" rx="34" ry="18" />
                <ellipse cx="115" cy="52" rx="26" ry="16" />
                <ellipse cx="260" cy="46" rx="30" ry="15" />
                <ellipse cx="285" cy="42" rx="22" ry="13" />
              </g>

              <rect x="25" y="135" width="48" height="95" rx="6" fill="#bae6fd" />
              <rect x="85" y="110" width="56" height="120" rx="6" fill="#fed7aa" />
              <rect x="330" y="120" width="52" height="110" rx="6" fill="#ddd6fe" />
              <rect x="395" y="95" width="65" height="135" rx="6" fill="#bbf7d0" />

              <g fill="#ffffff" opacity="0.8">
                <rect x="96" y="125" width="12" height="14" rx="2" />
                <rect x="116" y="125" width="12" height="14" rx="2" />
                <rect x="96" y="150" width="12" height="14" rx="2" />
                <rect x="116" y="150" width="12" height="14" rx="2" />
                <rect x="408" y="112" width="14" height="16" rx="2" />
                <rect x="432" y="112" width="14" height="16" rx="2" />
                <rect x="408" y="140" width="14" height="16" rx="2" />
                <rect x="432" y="140" width="14" height="16" rx="2" />
              </g>

              <rect x="0" y="218" width="500" height="16" fill="#64748b" />
              <rect x="0" y="214" width="500" height="5" fill="#94a3b8" />
              <rect x="55" y="234" width="18" height="50" fill="#94a3b8" />
              <rect x="240" y="234" width="18" height="50" fill="#94a3b8" />
              <rect x="420" y="234" width="18" height="50" fill="#94a3b8" />

              <g className="animate-train-glide">
                <rect x="0" y="168" width="115" height="46" rx="14" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
                <rect x="0" y="198" width="115" height="10" fill="#0284c7" />
                <rect x="12" y="177" width="24" height="16" rx="4" fill="#38bdf8" />
                <rect x="44" y="177" width="24" height="16" rx="4" fill="#38bdf8" />
                <rect x="76" y="177" width="24" height="16" rx="4" fill="#38bdf8" />
                <path d="M120 168 H215 C234 168 245 186 245 204 V214 H120 Z" fill="#ffffff" stroke="#0284c7" strokeWidth="3" />
                <path d="M120 198 H243 V208 H120 Z" fill="#0284c7" />
                <path d="M198 175 H225 C233 175 238 184 238 192 H198 Z" fill="#0ea5e9" />
                <rect x="132" y="177" width="24" height="16" rx="4" fill="#38bdf8" />
                <rect x="164" y="177" width="24" height="16" rx="4" fill="#38bdf8" />
                <circle cx="238" cy="202" r="4" fill="#facc15" />
              </g>

              <rect x="0" y="268" width="500" height="52" fill="#4ade80" />
              <circle cx="40" cy="262" r="22" fill="#22c55e" />
              <circle cx="465" cy="260" r="24" fill="#16a34a" />
              <circle cx="440" cy="268" r="16" fill="#22c55e" />
            </svg>

            {/* Chân dung Cô Diễm Trinh */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-4 border-white shadow-xl bg-amber-50 overflow-hidden flex items-center justify-center">
                <svg viewBox="0 0 140 140" className="w-full h-full">
                  <rect width="140" height="140" fill="#fef3c7" />
                  <path d="M35 65 C35 28 105 28 105 65 L110 110 C110 120 30 120 30 110 Z" fill="#451a03" />
                  <path d="M34 140 C36 104 52 96 70 96 C88 96 104 104 106 140 Z" fill="#fb7185" />
                  <path d="M58 96 L70 112 L82 96 Z" fill="#fda4af" />
                  <rect x="62" y="84" width="16" height="16" rx="6" fill="#fed7aa" />
                  <circle cx="70" cy="64" r="27" fill="#ffedd5" />
                  <path d="M43 58 C46 34 94 34 97 58 C88 46 56 46 43 58 Z" fill="#451a03" />
                  <circle cx="59" cy="63" r="3.2" fill="#1e293b" />
                  <circle cx="81" cy="63" r="3.2" fill="#1e293b" />
                  <circle cx="51" cy="70" r="4.5" fill="#fda4af" opacity="0.65" />
                  <circle cx="89" cy="70" r="4.5" fill="#fda4af" opacity="0.65" />
                  <path d="M60 73 Q70 83 80 73" stroke="#e11d48" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <circle cx="93" cy="46" r="6" fill="#facc15" />
                  <circle cx="93" cy="46" r="2.5" fill="#f97316" />
                </svg>
                {config.avatarDataUrl && !imgFailed && (
                  <img
                    src={imgSrc}
                    alt="Cô Diễm Trinh"
                    width="144"
                    height="144"
                    fetchPriority="high"
                    decoding="async"
                    onLoad={() => setImgLoaded(true)}
                    onError={handleImgError}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      imgLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                )}
              </div>
              <span className="mt-1 bg-rose-500 text-white font-extrabold text-xs sm:text-sm px-3.5 py-1 rounded-full shadow">
                👩‍🏫 Cô Diễm Trinh
              </span>
            </div>
          </div>
        </div>

        {/* Cột Phải: Bong bóng lời thoại & Nút bắt đầu */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 font-extrabold px-4 py-1.5 rounded-full w-fit text-sm">
            <span>✨</span> Chuyến tàu tuổi thơ sắp khởi hành!
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl text-sky-900 leading-tight">
            Chào mừng các bé đến với <span className="text-sky-500">Tàu Metro!</span>
          </h2>

          <div className="relative bg-sky-50 border-2 border-sky-200 rounded-3xl p-5 shadow-sm">
            <p className="text-slate-700 text-base sm:text-lg font-bold leading-relaxed">
              {config.greeting}
            </p>
          </div>

          {/* Trình phát & nút bấm chọn 2 bài nhạc nền trang bìa */}
          <div className="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-4 shadow-sm space-y-3">
            <audio
              ref={bgmAudioRef}
              src={COVER_BGM_TRACKS[trackIndex].url}
              preload="auto"
              onPlay={() => setIsBgmPlaying(true)}
              onPause={() => setIsBgmPlaying(false)}
              onEnded={handleTrackEnded}
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-extrabold text-amber-900">
                🎵 Nhạc nền trang bìa
              </span>
              <span className="text-xs font-extrabold bg-white text-amber-700 px-2.5 py-0.5 rounded-full border border-amber-200">
                {isBgmPlaying
                  ? `🎶 Đang phát: ${COVER_BGM_TRACKS[trackIndex].label}`
                  : `Đang chọn: ${COVER_BGM_TRACKS[trackIndex].label}`}
              </span>
            </div>

            {/* 2 nút bấm lớn chọn trực tiếp Bài 1 (ixfaof) hoặc Bài 2 (qb6bgz) */}
            <div className="grid grid-cols-2 gap-2.5">
              {COVER_BGM_TRACKS.map((track, idx) => {
                const isSelected = idx === trackIndex;
                const isThisPlaying = isSelected && isBgmPlaying;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => handleSelectTrack(idx)}
                    className={`btn-3d flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-extrabold text-sm transition cursor-pointer border-b-4 ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white border-orange-600 shadow'
                        : 'bg-white hover:bg-amber-100 text-amber-900 border-amber-200'
                    }`}
                  >
                    <span>{isThisPlaying ? '⏸️' : idx === 0 ? '🎵' : '🎶'}</span>
                    <span>{track.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={handleToggleBgm}
                className="btn-3d inline-flex items-center gap-1.5 bg-white hover:bg-amber-100 text-amber-900 font-extrabold text-xs sm:text-sm px-3.5 py-1.5 rounded-xl border border-amber-300 cursor-pointer"
              >
                <span>{isBgmPlaying ? '⏸️' : '▶️'}</span>
                <span>{isBgmPlaying ? 'Tạm dừng' : 'Phát nhạc'}</span>
              </button>

              <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-xl border border-amber-200">
                <span className="text-xs">🔊</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={bgmVolume}
                  onChange={(e) => setBgmVolume(parseFloat(e.target.value))}
                  aria-label="Âm lượng nhạc nền"
                  className="w-20 accent-amber-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => onGoToPage(2)}
              className="bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 rounded-2xl p-3 text-center transition cursor-pointer"
            >
              <div className="text-2xl sm:text-3xl mb-1">🎬</div>
              <div className="font-extrabold text-xs sm:text-sm text-sky-800">Xem Video</div>
              <div className="text-[11px] text-sky-600 font-semibold">Khám phá Metro</div>
            </button>
            <button
              type="button"
              onClick={() => onGoToPage(3)}
              className="bg-purple-50 hover:bg-purple-100 border-2 border-purple-200 rounded-2xl p-3 text-center transition cursor-pointer"
            >
              <div className="text-2xl sm:text-3xl mb-1">🎮</div>
              <div className="font-extrabold text-xs sm:text-sm text-purple-800">Chơi Kahoot</div>
              <div className="text-[11px] text-purple-600 font-semibold">Đố vui có thưởng</div>
            </button>
            <button
              type="button"
              onClick={() => onGoToPage(4)}
              className="bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 rounded-2xl p-3 text-center transition cursor-pointer"
            >
              <div className="text-2xl sm:text-3xl mb-1">🎵</div>
              <div className="font-extrabold text-xs sm:text-sm text-amber-800">Hát Cùng Metro</div>
              <div className="text-[11px] text-amber-600 font-semibold">Vỗ tay hát vang</div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              playTrainWhistleSound();
              onGoToPage(2);
            }}
            className="btn-3d w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-black text-lg sm:text-xl py-4 rounded-2xl shadow-lg border-b-4 border-blue-800 flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>Bắt đầu lên tàu thôi!</span>
            <span>🚆</span>
          </button>
        </div>
      </div>
    </section>
  );
}
