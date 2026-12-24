import { useRef, useState } from 'react';
import { formatAudioTime } from '../utils/audio';
import { parseYoutubeEmbedUrl } from '../utils/media';
import TeacherAvatar from './TeacherAvatar';

export default function Page4Song({
  teacher,
  lesson,
  localAudioUrl,
  isPrev,
  onUpdateSongUrl,
  onUploadLocalAudio,
  onShowToast,
  onLaunchConfetti,
  onCelebrate,
  onGoToHub,
}) {
  const songUrl = (lesson.songUrl || '').trim();
  const hasTeacherSong = Boolean(localAudioUrl || songUrl);
  const [quickSongInput, setQuickSongInput] = useState('');

  // MP3 player state
  const audioRef = useRef(null);
  const [isMp3Playing, setIsMp3Playing] = useState(false);
  const [mp3Status, setMp3Status] = useState('Sẵn sàng');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const embedUrl = !localAudioUrl ? parseYoutubeEmbedUrl(songUrl) : '';
  const mp3Src = localAudioUrl || (!embedUrl ? songUrl : '');
  const icon = lesson.icon || '🎵';
  const songTitle = lesson.songTitle || lesson.title;

  const handleToggleMp3 = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {
        onShowToast('Cô bấm nút ▶️ trực tiếp trên thanh phát nhạc phía trên nhé!', 'warn');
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
    if (audioRef.current) audioRef.current.volume = v;
  };

  const handleQuickApplySong = () => {
    const val = quickSongInput.trim();
    if (!val) {
      onShowToast('Cô hãy dán link MP3 hoặc YouTube nhé!', 'warn');
      return;
    }
    onUpdateSongUrl(val);
    setQuickSongInput('');
    onShowToast('Đã gắn bài hát cho bài giảng này!', 'success');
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
            🎵 {songTitle}
          </h2>
        </div>
      </div>

      {/* TRÌNH PHÁT NHẠC CỦA BÀI GIẢNG */}
      <div className="bg-gradient-to-br from-sky-100 via-white to-amber-100 rounded-3xl p-5 sm:p-6 border-2 border-amber-200 shadow-inner mb-5">
        {hasTeacherSong ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Sân khấu cổ vũ */}
            <div className="lg:col-span-5 flex flex-col items-center bg-white/85 rounded-3xl p-5 border-2 border-sky-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-3 left-6 text-2xl animate-note-1">🎵</div>
              <div className="absolute top-5 right-6 text-2xl animate-note-2">🎶</div>

              <div className="flex items-center gap-3 self-start mb-3 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200">
                <TeacherAvatar
                  avatarUrl={teacher.avatarUrl}
                  alt={`${teacher.name} cổ vũ`}
                  size={96}
                  className="w-10 h-10"
                  borderClass="border-2 border-rose-400"
                />
                <span className="text-xs font-extrabold text-rose-700">
                  {teacher.name} cổ vũ các bé! 👏
                </span>
              </div>

              <div
                className={`my-3 w-36 h-36 rounded-full bg-gradient-to-br from-sky-200 via-amber-100 to-rose-100 border-4 border-white shadow-lg flex items-center justify-center text-7xl ${
                  isMp3Playing ? 'animate-stage-bounce' : ''
                }`}
              >
                {icon}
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

            {/* Khung phát nhạc */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center">
              {embedUrl ? (
                <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md">
                  <iframe
                    className="w-full h-full"
                    src={embedUrl}
                    title={`Bài hát: ${songTitle}`}
                    frameBorder="0"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="w-full bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-md">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-black text-xl text-sky-900">
                        🎵 {songTitle}
                      </h3>
                      <p className="text-xs font-bold text-slate-500">
                        Bấm nút Phát để cả lớp cùng vỗ tay hát vang nhé!
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold bg-sky-100 text-sky-700 px-3 py-1 rounded-full">
                      {mp3Status}
                    </span>
                  </div>

                  <audio
                    ref={audioRef}
                    src={mp3Src}
                    preload="auto"
                    className="w-full mb-4"
                    controls
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                    onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
                    onCanPlay={() => {
                      if (audioRef.current?.paused) setMp3Status('✅ Sẵn sàng phát');
                    }}
                    onWaiting={() => setMp3Status('⏳ Đang tải...')}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                    onPlaying={() => {
                      setIsMp3Playing(true);
                      setMp3Status('🎶 Đang phát nhạc');
                    }}
                    onPause={() => {
                      setIsMp3Playing(false);
                      setMp3Status('Đang tạm dừng');
                    }}
                    onError={() => {
                      setIsMp3Playing(false);
                      setMp3Status('⚠️ Lỗi tải nhạc');
                    }}
                    onEnded={() => {
                      setIsMp3Playing(false);
                      setMp3Status('🎉 Đã hát xong!');
                      onLaunchConfetti();
                      onShowToast('🎉 Tuyệt vời! Cả lớp hát hay quá!', 'success');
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
            <h3 className="font-extrabold text-xl text-amber-900">
              Bài giảng này chưa gắn link nhạc
            </h3>
            <p className="text-slate-600 text-sm mb-4">
              Cô có thể dán link MP3 / YouTube ngay bên dưới hoặc chọn file nhạc từ máy tính!
            </p>
            <div className="flex flex-col sm:flex-row gap-2 mb-3">
              <input
                type="text"
                value={quickSongInput}
                onChange={(e) => setQuickSongInput(e.target.value)}
                placeholder="Dán link MP3 hoặc YouTube bài hát..."
                className="flex-1 px-4 py-2.5 rounded-xl border-2 border-amber-200 font-semibold text-sm focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={handleQuickApplySong}
                className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold px-4 py-2.5 rounded-xl text-sm cursor-pointer"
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
                onChange={onUploadLocalAudio}
              />
            </label>
          </div>
        )}
      </div>

      {/* Nút Hoàn thành & Quay về kho */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-3 border-t-2 border-amber-100">
        <button
          type="button"
          onClick={onCelebrate}
          className="btn-3d bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black text-base sm:text-lg px-7 py-3.5 rounded-2xl shadow-lg border-b-4 border-emerald-700 cursor-pointer"
        >
          🎉 Chúc mừng bé hoàn thành bài học!
        </button>
        <button
          type="button"
          onClick={onGoToHub}
          className="btn-3d bg-white hover:bg-sky-50 text-sky-700 font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-2xl border-2 border-sky-300 cursor-pointer"
        >
          🏠 Chọn bài giảng khác
        </button>
      </div>
    </section>
  );
}
