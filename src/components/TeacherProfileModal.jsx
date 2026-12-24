import { useEffect, useState } from 'react';
import { DEFAULT_TEACHER } from '../data/constants';

export default function TeacherProfileModal({
  isOpen,
  teacher,
  onClose,
  onSave,
  onUploadAvatar,
  onResetAvatar,
}) {
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(teacher.name);
      setSchool(teacher.school);
      setSubtitle(teacher.subtitle);
      setAvatarUrl(teacher.avatarUrl.startsWith('data:') ? '' : teacher.avatarUrl);
    }
  }, [isOpen, teacher]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      name: name.trim() || DEFAULT_TEACHER.name,
      school: school.trim() || DEFAULT_TEACHER.school,
      subtitle: subtitle.trim() || DEFAULT_TEACHER.subtitle,
      avatarUrl: avatarUrl.trim() || teacher.avatarUrl,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border-4 border-amber-200 overflow-hidden">
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-4 flex items-center justify-between">
          <h3 className="font-display font-black text-xl">👩‍🏫 Hồ Sơ Cô Giáo</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 font-black cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Tên cô giáo:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-bold focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Tên lớp / Trường:
            </label>
            <input
              type="text"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-bold focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Câu giới thiệu trang chủ:
            </label>
            <textarea
              rows="2"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-semibold focus:outline-none focus:border-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Link ảnh đại diện cô giáo:
            </label>
            <input
              type="text"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder={DEFAULT_TEACHER.avatarUrl}
              className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-semibold mb-2 focus:outline-none focus:border-amber-500"
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-xl cursor-pointer text-xs">
                📷 Tải ảnh từ máy (tự nén nhẹ)
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onUploadAvatar}
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setAvatarUrl(DEFAULT_TEACHER.avatarUrl);
                  onResetAvatar();
                }}
                className="text-rose-600 hover:underline font-bold text-xs cursor-pointer"
              >
                Dùng ảnh mặc định
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-4 border-t flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="btn-3d bg-amber-500 hover:bg-amber-600 text-white font-black px-6 py-2.5 rounded-xl border-b-4 border-amber-700 cursor-pointer"
          >
            💾 Lưu Hồ Sơ
          </button>
        </div>
      </div>
    </div>
  );
}
