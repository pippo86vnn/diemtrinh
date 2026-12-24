import { getYoutubeWatchUrl, parseYoutubeEmbedUrl } from '../utils/media';

export default function Page2Video({
  lesson,
  localVideoUrl,
  isPrev,
  onEditLesson,
  onUploadLocalVideo,
}) {
  const rawUrl = (lesson.videoUrl || '').trim();
  const embedUrl = parseYoutubeEmbedUrl(rawUrl);
  const isDirectVideoUrl = !embedUrl && /^https?:\/\//i.test(rawUrl);
  const watchUrl = getYoutubeWatchUrl(rawUrl);
  const icon = lesson.icon || '📺';

  return (
    <section
      className={`book-page ${isPrev ? 'flip-prev' : ''} bg-white rounded-[2rem] p-5 sm:p-8 border-4 border-sky-200 relative`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="bg-sky-100 text-sky-700 font-extrabold text-xs px-3 py-1 rounded-full">
            Trang 2 / 4 • Ga Video
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-sky-900 mt-1">
            🎬 Video: {lesson.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onEditLesson}
          className="btn-3d bg-sky-100 hover:bg-sky-200 text-sky-800 font-extrabold px-4 py-2 rounded-2xl text-sm border border-sky-200 cursor-pointer"
        >
          🔄 Đổi video khác
        </button>
      </div>

      {/* Khung trình chiếu Video */}
      <div className="bg-gradient-to-b from-sky-600 to-blue-700 p-3 sm:p-5 rounded-[2rem] shadow-xl border-4 border-sky-300">
        <div className="flex items-center justify-between px-3 pb-2 text-white/90 text-xs sm:text-sm font-bold gap-2">
          <span className="truncate">
            {icon} CỬA SỔ KHÁM PHÁ • {lesson.title.toUpperCase()}
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" /> Đang phát sóng
          </span>
        </div>

        <div className="bg-slate-900 rounded-3xl overflow-hidden flex flex-col items-center justify-center p-2 sm:p-3">
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-lg relative flex items-center justify-center">
            {localVideoUrl ? (
              <video src={localVideoUrl} className="w-full h-full" controls playsInline />
            ) : embedUrl ? (
              <iframe
                className="w-full h-full"
                src={embedUrl}
                title={`Video: ${lesson.title}`}
                frameBorder="0"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : isDirectVideoUrl ? (
              <video src={rawUrl} className="w-full h-full" controls playsInline />
            ) : (
              <div className="text-center p-6 text-white">
                <div className="text-5xl mb-2">🎬</div>
                <p className="font-extrabold text-lg">Bài giảng này chưa gắn link Video</p>
                <p className="text-sky-200 text-sm mt-1">
                  Cô bấm "Sửa bài giảng này" hoặc chọn file MP4 từ máy tính bên dưới nhé!
                </p>
              </div>
            )}
          </div>

          <div className="w-full flex flex-wrap items-center justify-between gap-2 mt-2.5 px-2 text-xs text-sky-100">
            <span className="font-semibold">
              💡 Hỗ trợ link YouTube, link MP4 trực tiếp hoặc chọn video từ máy tính:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {!localVideoUrl && (embedUrl || isDirectVideoUrl) && (
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-rose-500 hover:bg-rose-600 text-white font-extrabold px-3 py-1.5 rounded-xl transition"
                >
                  ▶️ Mở trên YouTube
                </a>
              )}
              <label className="bg-sky-500 hover:bg-sky-600 text-white font-extrabold px-3 py-1.5 rounded-xl cursor-pointer transition">
                📁 Chọn MP4 từ máy
                <input
                  type="file"
                  accept="video/mp4,video/*"
                  className="hidden"
                  onChange={onUploadLocalVideo}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
