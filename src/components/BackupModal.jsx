import { copyTextToClipboard } from '../utils/media';

export default function BackupModal({
  isOpen,
  appState,
  onClose,
  onImportJson,
  onRequestReset,
  onShowToast,
}) {
  if (!isOpen) return null;

  const jsonText = JSON.stringify(appState, null, 2);

  const handleExportFile = () => {
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kho_bai_giang_co_diem_trinh.json';
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('Đã tải xuống file sao lưu kho bài giảng!', 'success');
  };

  const handleCopyJson = async () => {
    try {
      await copyTextToClipboard(jsonText);
      onShowToast('Đã sao chép toàn bộ dữ liệu JSON của kho bài giảng!', 'success');
    } catch {
      onShowToast('Không thể sao chép tự động.', 'warn');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        onImportJson(parsed);
      } catch {
        onShowToast('Không thể đọc file JSON này.', 'warn');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border-4 border-sky-200 overflow-hidden">
        <div className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-display font-black text-xl">
              💾 Sao Lưu & Đồng Bộ Kho Bài Giảng
            </h3>
            <p className="text-xs text-sky-100">
              Mang dữ liệu sang máy tính khác hoặc dán cố định lên GitHub
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 font-black cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleExportFile}
              className="btn-3d bg-sky-500 hover:bg-sky-600 text-white font-extrabold p-3.5 rounded-2xl border-b-4 border-sky-700 cursor-pointer"
            >
              ⬇️ Tải file sao lưu (.json)
            </button>
            <label className="btn-3d bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold p-3.5 rounded-2xl border-b-4 border-emerald-700 text-center cursor-pointer">
              ⬆️ Nhập file sao lưu (.json)
              <input
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="font-extrabold text-slate-700 text-xs">
                📋 Sao chép JSON để gắn cố định vào code web app:
              </span>
              <button
                type="button"
                onClick={handleCopyJson}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl cursor-pointer"
              >
                📋 Sao chép
              </button>
            </div>
            <textarea
              readOnly
              rows="5"
              value={jsonText}
              className="w-full rounded-xl border border-slate-300 bg-white p-2.5 font-mono text-xs text-slate-600 focus:outline-none"
            />
          </div>

          <div className="pt-2 border-t flex items-center justify-between">
            <button
              type="button"
              onClick={onRequestReset}
              className="text-rose-600 hover:bg-rose-50 font-extrabold px-4 py-2 rounded-xl text-xs cursor-pointer"
            >
              🔄 Khôi phục kho bài giảng gốc
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold px-5 py-2 rounded-xl cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
