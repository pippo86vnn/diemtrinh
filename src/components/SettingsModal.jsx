import { useEffect, useState } from 'react';
import { DEFAULT_CONFIG } from '../data/constants';

export default function SettingsModal({
  isOpen,
  config,
  onClose,
  onSave,
  onReset,
  onUploadAvatar,
  onRemoveAvatar,
  onUploadLocalVideo,
  onUploadLocalAudio,
}) {
  const [avatarUrl, setAvatarUrl] = useState('');
  const [greeting, setGreeting] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [kahootUrl, setKahootUrl] = useState('');
  const [kahootPin, setKahootPin] = useState('');
  const [songUrl, setSongUrl] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAvatarUrl(config.avatarDataUrl.startsWith('data:') ? '' : config.avatarDataUrl);
      setGreeting(config.greeting);
      setVideoUrl(config.videoYoutubeUrl);
      setKahootUrl(config.kahootUrl);
      setKahootPin(config.kahootPin);
      setSongUrl(config.songYoutubeUrl);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      avatarDataUrl: avatarUrl.trim() || config.avatarDataUrl,
      greeting: greeting.trim() || DEFAULT_CONFIG.greeting,
      videoYoutubeUrl: videoUrl.trim() || DEFAULT_CONFIG.videoYoutubeUrl,
      kahootUrl: kahootUrl.trim() || 'https://kahoot.it',
      kahootPin: kahootPin.trim() || '976709',
      songYoutubeUrl: songUrl.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border-4 border-sky-200 overflow-hidden">
        <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-display font-black text-xl">⚙️ Cài Đặt Của Cô Giáo Diễm Trinh</h3>
            <p className="text-xs text-sky-100">
              Tùy chỉnh hình ảnh, video, Kahoot và nhạc cho lớp học
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 font-black text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* 1. Trang 1 */}
          <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200">
            <h4 className="font-extrabold text-sky-900 mb-2">1. Trang 1: Ảnh Cô Giáo & Lời Chào</h4>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Link ảnh đại diện cô giáo (URL):
            </label>
            <input
              type="text"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://i.postimg.cc/r09vQqr7/Gemini-Generated-Image-16593066ff7de762.png"
              className="w-full rounded-xl border-2 border-sky-200 p-2.5 font-semibold mb-2 focus:outline-none focus:border-sky-500"
            />
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <label className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-xl cursor-pointer">
                📷 Hoặc tải ảnh từ máy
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
                  setAvatarUrl('');
                  onRemoveAvatar();
                }}
                className="text-rose-600 hover:underline font-bold text-xs cursor-pointer"
              >
                Dùng hình minh họa SVG
              </button>
            </div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Lời chào của cô:</label>
            <textarea
              rows="3"
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              className="w-full rounded-xl border-2 border-sky-200 p-3 font-semibold focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* 2. Trang 2 */}
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
            <h4 className="font-extrabold text-blue-900 mb-2">
              2. Trang 2: Video Giới Thiệu Tàu Metro
            </h4>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Link YouTube (watch?v=, youtu.be/, shorts/):
            </label>
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border-2 border-blue-200 p-2.5 font-semibold mb-2 focus:outline-none focus:border-blue-500"
            />
            <label className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl cursor-pointer">
              📁 Hoặc chọn file MP4 từ máy tính
              <input
                type="file"
                accept="video/mp4,video/*"
                className="hidden"
                onChange={onUploadLocalVideo}
              />
            </label>
          </div>

          {/* 3. Trang 3 */}
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200">
            <h4 className="font-extrabold text-purple-900 mb-2">3. Trang 3: Trò Chơi Kahoot</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Link trò chơi Kahoot:
                </label>
                <input
                  type="text"
                  value={kahootUrl}
                  onChange={(e) => setKahootUrl(e.target.value)}
                  placeholder="https://kahoot.it"
                  className="w-full rounded-xl border-2 border-purple-200 p-2.5 font-semibold focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Mã Game PIN:</label>
                <input
                  type="text"
                  value={kahootPin}
                  onChange={(e) => setKahootPin(e.target.value)}
                  placeholder="VD: 123 4567"
                  className="w-full rounded-xl border-2 border-purple-200 p-2.5 font-extrabold tracking-widest focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>

          {/* 4. Trang 4 */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
            <h4 className="font-extrabold text-amber-900 mb-2">4. Trang 4: Bài Hát Về Tàu Metro</h4>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Link bài hát (MP3 trực tiếp hoặc YouTube):
            </label>
            <input
              type="text"
              value={songUrl}
              onChange={(e) => setSongUrl(e.target.value)}
              placeholder="https://files.catbox.moe/9ibnf2.mp3"
              className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-semibold mb-2 focus:outline-none focus:border-amber-500"
            />
            <label className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 py-2 rounded-xl cursor-pointer">
              🎵 Hoặc chọn file âm thanh MP3 từ máy
              <input
                type="file"
                accept="audio/mp3,audio/*"
                className="hidden"
                onChange={onUploadLocalAudio}
              />
            </label>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-4 border-t flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="text-rose-600 hover:bg-rose-50 font-extrabold px-4 py-2.5 rounded-xl cursor-pointer"
          >
            🔄 Khôi phục mặc định
          </button>
          <div className="flex gap-2">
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
              className="btn-3d bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-2.5 rounded-xl border-b-4 border-emerald-700 cursor-pointer"
            >
              💾 Lưu cấu hình
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
