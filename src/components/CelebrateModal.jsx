export default function CelebrateModal({ isOpen, onClose, onRestart }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[2rem] max-w-md w-full p-7 text-center shadow-2xl border-4 border-amber-300">
        <div className="text-6xl mb-2">🌟🚆🎉</div>
        <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-300 text-amber-950 font-black text-xs sm:text-sm px-4 py-1.5 rounded-full shadow mb-2">
          <span>🏅</span> HUY HIỆU: HÀNH KHÁCH NHÍ XUẤT SẮC
        </div>
        <h3 className="font-display font-black text-2xl sm:text-3xl text-sky-900">
          Chuyến Đi Tuyệt Vời!
        </h3>
        <p className="text-slate-700 font-bold mt-3 leading-relaxed">
          "Cô Diễm Trinh khen ngợi cả lớp hôm nay đã học thật ngoan, nhớ rõ quy tắc an toàn đi Tàu
          Metro, chơi Kahoot siêu giỏi và hát thật hay! Tặng mỗi bé huy hiệu Hành khách nhí xuất
          sắc nhé!"
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={onRestart}
            className="btn-3d bg-sky-500 hover:bg-sky-600 text-white font-extrabold px-6 py-3 rounded-2xl border-b-4 border-sky-700 cursor-pointer"
          >
            🔄 Đọc lại từ Trang 1
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold px-5 py-3 rounded-2xl cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
