export default function ConfirmModal({ isOpen, title, message, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border-4 border-rose-200">
        <div className="text-5xl mb-2">🤔</div>
        <h3 className="font-display font-black text-xl text-slate-900">{title}</h3>
        <p className="text-slate-600 font-bold text-sm mt-2">{message}</p>
        <div className="mt-5 flex justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold px-5 py-2.5 rounded-2xl cursor-pointer"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-3d bg-rose-500 hover:bg-rose-600 text-white font-black px-5 py-2.5 rounded-2xl border-b-4 border-rose-700 cursor-pointer"
          >
            Đồng ý
          </button>
        </div>
      </div>
    </div>
  );
}
