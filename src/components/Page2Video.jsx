import { DEFAULT_CONFIG } from '../data/constants';
import { parseYoutubeEmbedUrl } from '../utils/media';

export default function Page2Video({
  videoYoutubeUrl,
  localVideoUrl,
  isPrev,
  onOpenSettings,
}) {
  const embedUrl =
    parseYoutubeEmbedUrl(videoYoutubeUrl || DEFAULT_CONFIG.videoYoutubeUrl) ||
    parseYoutubeEmbedUrl(DEFAULT_CONFIG.videoYoutubeUrl);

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
            🎬 Video Giới Thiệu Tàu Metro
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          className="btn-3d bg-sky-100 hover:bg-sky-200 text-sky-800 font-extrabold px-4 py-2 rounded-2xl text-sm border border-sky-200 cursor-pointer"
        >
          🔄 Đổi video khác
        </button>
      </div>

      {/* Khung cửa sổ Tàu Metro */}
      <div className="bg-gradient-to-b from-sky-600 to-blue-700 p-3 sm:p-5 rounded-[2rem] shadow-xl border-4 border-sky-300">
        <div className="flex items-center justify-between px-3 pb-2 text-white/90 text-xs sm:text-sm font-bold">
          <span>🚇 CỬA SỔ TÀU METRO SỐ 01</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" /> Đang phát sóng
          </span>
        </div>

        <div className="bg-slate-900 rounded-3xl overflow-hidden flex flex-col items-center justify-center p-2 sm:p-3">
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-lg">
            {localVideoUrl ? (
              <video src={localVideoUrl} className="w-full h-full" controls />
            ) : (
              <iframe
                className="w-full h-full"
                src={embedUrl}
                title="Video Giới Thiệu Tàu Metro"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
