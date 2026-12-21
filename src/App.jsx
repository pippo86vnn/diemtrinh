import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CONFIG, STORAGE_KEY } from './data/constants';
import { playCorrectSound, playPageFlipSound, speakText, stopSpeech } from './utils/audio';
import ConfettiCanvas from './components/ConfettiCanvas';
import ToastContainer from './components/ToastContainer';
import Header from './components/Header';
import Page1Intro from './components/Page1Intro';
import Page2Video from './components/Page2Video';
import Page3Kahoot from './components/Page3Kahoot';
import Page4Song from './components/Page4Song';
import SettingsModal from './components/SettingsModal';
import CelebrateModal from './components/CelebrateModal';

function loadInitialConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    }
  } catch {
    // Fallback to defaults
  }
  return { ...DEFAULT_CONFIG };
}

export default function App() {
  const [config, setConfig] = useState(loadInitialConfig);
  const [currentPage, setCurrentPage] = useState(1);
  const [isPrevDirection, setIsPrevDirection] = useState(false);

  const [localVideoUrl, setLocalVideoUrl] = useState('');
  const [localAudioUrl, setLocalAudioUrl] = useState('');

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [celebrateOpen, setCelebrateOpen] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(0);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2700);
  }, []);

  const persistConfig = useCallback(
    (nextConfig) => {
      setConfig(nextConfig);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
      } catch {
        showToast('Không thể lưu cấu hình vào trình duyệt.', 'warn');
      }
    },
    [showToast]
  );

  const goToPage = useCallback(
    (pageNum) => {
      if (pageNum < 1 || pageNum > 4) return;
      stopSpeech();
      setIsPrevDirection(pageNum < currentPage);
      if (pageNum !== currentPage) {
        playPageFlipSound();
      }
      setCurrentPage(pageNum);
    },
    [currentPage]
  );

  // Điều hướng nhanh bằng phím mũi tên trái/phải khi không nhập liệu
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || settingsOpen) return;
      if (e.key === 'ArrowRight') goToPage(currentPage + 1);
      if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, goToPage, settingsOpen]);

  const launchConfetti = useCallback(() => {
    setConfettiBurst((n) => n + 1);
  }, []);

  const handleUploadAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const tempImg = new Image();
      tempImg.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 300;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(tempImg.width, tempImg.height);
        const sx = (tempImg.width - minSide) / 2;
        const sy = (tempImg.height - minSide) / 2;
        ctx.drawImage(tempImg, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL('image/webp', 0.82);
        persistConfig({ ...config, avatarDataUrl: dataUrl });
        showToast('Đã cập nhật & nén ảnh cô Diễm Trinh siêu nhẹ!', 'success');
      };
      tempImg.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    persistConfig({ ...config, avatarDataUrl: '' });
    showToast('Đã chuyển về hình cô giáo mặc định.', 'info');
  };

  const handleUploadLocalVideo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    setLocalVideoUrl(URL.createObjectURL(file));
    showToast(`Đã tải video: ${file.name}`, 'success');
  };

  const handleUploadLocalAudio = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
    setLocalAudioUrl(URL.createObjectURL(file));
    showToast(`Đã tải bài hát: ${file.name}`, 'success');
  };

  const handleSaveSettings = (updated) => {
    if (updated.videoYoutubeUrl !== config.videoYoutubeUrl && localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
      setLocalVideoUrl('');
    }
    if (updated.songYoutubeUrl !== config.songYoutubeUrl && localAudioUrl) {
      URL.revokeObjectURL(localAudioUrl);
      setLocalAudioUrl('');
    }
    persistConfig({ ...config, ...updated });
    setSettingsOpen(false);
    showToast('Đã lưu cấu hình của Cô Giáo thành công!', 'success');
  };

  const handleResetDefaults = () => {
    if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
    if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
    setLocalVideoUrl('');
    setLocalAudioUrl('');
    localStorage.removeItem(STORAGE_KEY);
    setConfig({ ...DEFAULT_CONFIG });
    setSettingsOpen(false);
    showToast('Đã khôi phục toàn bộ cấu hình mặc định!', 'info');
  };

  const handleCelebrate = () => {
    playCorrectSound();
    launchConfetti();
    setCelebrateOpen(true);
    speakText(
      'Hoan hô! Cô Diễm Trinh khen ngợi cả lớp hôm nay đã học thật ngoan và hoàn thành chuyến đi Tàu Metro thật xuất sắc!'
    );
  };

  return (
    <>
      <ConfettiCanvas burstKey={confettiBurst} />
      <ToastContainer toasts={toasts} />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-5 flex flex-col min-h-screen">
        <Header
          currentPage={currentPage}
          onGoToPage={goToPage}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <main className="book-stage flex-1 flex flex-col justify-center">
          {currentPage === 1 && (
            <Page1Intro
              config={config}
              isPrev={isPrevDirection}
              onGoToPage={goToPage}
              onShowToast={showToast}
            />
          )}

          {currentPage === 2 && (
            <Page2Video
              videoYoutubeUrl={config.videoYoutubeUrl}
              localVideoUrl={localVideoUrl}
              isPrev={isPrevDirection}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          )}

          {currentPage === 3 && (
            <Page3Kahoot
              config={config}
              isPrev={isPrevDirection}
              onUpdateKahoot={(kahootUrl, kahootPin) =>
                persistConfig({ ...config, kahootUrl, kahootPin })
              }
              onShowToast={showToast}
              onLaunchConfetti={launchConfetti}
              onGoToPage={goToPage}
            />
          )}

          {currentPage === 4 && (
            <Page4Song
              config={config}
              localAudioUrl={localAudioUrl}
              isPrev={isPrevDirection}
              onUpdateSongUrl={(songYoutubeUrl) => {
                if (localAudioUrl) {
                  URL.revokeObjectURL(localAudioUrl);
                  setLocalAudioUrl('');
                }
                persistConfig({ ...config, songYoutubeUrl });
              }}
              onUploadLocalAudio={handleUploadLocalAudio}
              onShowToast={showToast}
              onLaunchConfetti={launchConfetti}
              onCelebrate={handleCelebrate}
              onGoToPage={goToPage}
            />
          )}
        </main>

        <footer className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => goToPage(currentPage - 1)}
            className="btn-3d flex items-center gap-2 bg-white hover:bg-sky-50 disabled:opacity-40 disabled:cursor-not-allowed text-sky-800 font-black text-base sm:text-lg px-5 sm:px-8 py-3.5 rounded-2xl shadow-md border-2 border-sky-200 border-b-4 cursor-pointer"
          >
            <span>⬅️</span>
            <span>Trang trước</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 bg-white/80 px-5 py-2.5 rounded-full font-extrabold text-sky-800 shadow-sm border border-sky-100">
            <span>📖</span>
            <span>Trang {currentPage} / 4</span>
          </div>

          <button
            type="button"
            disabled={currentPage === 4}
            onClick={() => goToPage(currentPage + 1)}
            className="btn-3d flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-base sm:text-lg px-5 sm:px-8 py-3.5 rounded-2xl shadow-md border-b-4 border-blue-800 cursor-pointer"
          >
            <span>Trang sau</span>
            <span>➡️</span>
          </button>
        </footer>
      </div>

      <SettingsModal
        isOpen={settingsOpen}
        config={config}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveSettings}
        onReset={handleResetDefaults}
        onUploadAvatar={handleUploadAvatar}
        onRemoveAvatar={handleRemoveAvatar}
        onUploadLocalVideo={handleUploadLocalVideo}
        onUploadLocalAudio={handleUploadLocalAudio}
      />

      <CelebrateModal
        isOpen={celebrateOpen}
        onClose={() => setCelebrateOpen(false)}
        onRestart={() => {
          setCelebrateOpen(false);
          goToPage(1);
        }}
      />
    </>
  );
}
