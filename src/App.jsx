import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_LESSONS, DEFAULT_TEACHER, STORAGE_KEY } from './data/constants';
import { playCorrectSound, playPageFlipSound } from './utils/audio';
import ConfettiCanvas from './components/ConfettiCanvas';
import ToastContainer from './components/ToastContainer';
import LessonHub from './components/LessonHub';
import Header from './components/Header';
import Page1Intro from './components/Page1Intro';
import Page2Video from './components/Page2Video';
import Page3Kahoot from './components/Page3Kahoot';
import Page4Song from './components/Page4Song';
import LessonEditorModal from './components/LessonEditorModal';
import TeacherProfileModal from './components/TeacherProfileModal';
import BackupModal from './components/BackupModal';
import ConfirmModal from './components/ConfirmModal';
import CelebrateModal from './components/CelebrateModal';

function createDefaultState() {
  return {
    teacher: { ...DEFAULT_TEACHER },
    lessons: JSON.parse(JSON.stringify(DEFAULT_LESSONS)),
  };
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        parsed.teacher &&
        Array.isArray(parsed.lessons) &&
        parsed.lessons.length > 0
      ) {
        return {
          teacher: { ...DEFAULT_TEACHER, ...parsed.teacher },
          lessons: parsed.lessons,
        };
      }
    }
  } catch {
    // Fallback to default library
  }
  return createDefaultState();
}

export default function App() {
  const [appState, setAppState] = useState(loadInitialState);
  const [view, setView] = useState('hub'); // 'hub' | 'book'
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isPrevDirection, setIsPrevDirection] = useState(false);

  const [localVideoUrl, setLocalVideoUrl] = useState('');
  const [localAudioUrl, setLocalAudioUrl] = useState('');

  // Modals
  const [editorState, setEditorState] = useState({ open: false, lessonId: null });
  const [profileOpen, setProfileOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [celebrateOpen, setCelebrateOpen] = useState(false);
  const [confirmState, setConfirmState] = useState({
    open: false,
    title: '',
    message: '',
    onConfirm: null,
  });

  const [confettiBurst, setConfettiBurst] = useState(0);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2700);
  }, []);

  const persistState = useCallback(
    (updater) => {
      setAppState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          showToast(
            'Bộ nhớ trình duyệt đã đầy, hãy sao lưu ra file JSON nhé!',
            'warn'
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const activeLesson =
    appState.lessons.find((l) => l.id === activeLessonId) || appState.lessons[0];

  const editingLesson = editorState.lessonId
    ? appState.lessons.find((l) => l.id === editorState.lessonId) || null
    : null;

  const launchConfetti = useCallback(() => {
    setConfettiBurst((n) => n + 1);
  }, []);

  const goToPage = useCallback(
    (pageNum) => {
      if (pageNum < 1 || pageNum > 4) return;
      setIsPrevDirection(pageNum < currentPage);
      if (pageNum !== currentPage) {
        playPageFlipSound();
      }
      setCurrentPage(pageNum);
    },
    [currentPage]
  );

  const clearLocalMedia = useCallback(() => {
    setLocalVideoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });
    setLocalAudioUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });
  }, []);

  const handleOpenLesson = useCallback(
    (lessonId) => {
      clearLocalMedia();
      setActiveLessonId(lessonId);
      setCurrentPage(1);
      setIsPrevDirection(false);
      setView('book');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [clearLocalMedia]
  );

  const handleGoToHub = useCallback(() => {
    clearLocalMedia();
    setCelebrateOpen(false);
    setView('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearLocalMedia]);

  // Điều hướng nhanh bằng phím mũi tên trái/phải khi đang xem sách
  useEffect(() => {
    if (view !== 'book') return;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        editorState.open ||
        profileOpen ||
        backupOpen ||
        confirmState.open
      ) {
        return;
      }
      if (e.key === 'ArrowRight') goToPage(currentPage + 1);
      if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    view,
    currentPage,
    goToPage,
    editorState.open,
    profileOpen,
    backupOpen,
    confirmState.open,
  ]);

  // Cập nhật một bài giảng cụ thể
  const updateActiveLessonField = useCallback(
    (patch) => {
      if (!activeLesson) return;
      persistState((prev) => ({
        ...prev,
        lessons: prev.lessons.map((l) =>
          l.id === activeLesson.id ? { ...l, ...patch } : l
        ),
      }));
    },
    [activeLesson, persistState]
  );

  const handleSaveLesson = (lessonObj, isEdit) => {
    if (isEdit && activeLesson && lessonObj.id === activeLesson.id) {
      if (lessonObj.videoUrl !== activeLesson.videoUrl && localVideoUrl) {
        URL.revokeObjectURL(localVideoUrl);
        setLocalVideoUrl('');
      }
      if (lessonObj.songUrl !== activeLesson.songUrl && localAudioUrl) {
        URL.revokeObjectURL(localAudioUrl);
        setLocalAudioUrl('');
      }
    }

    persistState((prev) => {
      if (isEdit) {
        return {
          ...prev,
          lessons: prev.lessons.map((l) =>
            l.id === lessonObj.id ? lessonObj : l
          ),
        };
      }
      return {
        ...prev,
        lessons: [lessonObj, ...prev.lessons],
      };
    });

    setEditorState({ open: false, lessonId: null });
    showToast(
      isEdit
        ? 'Đã lưu thay đổi bài giảng!'
        : `Đã thêm bài giảng "${lessonObj.title}" vào thư viện!`,
      'success'
    );
  };

  const handleDuplicateLesson = (lessonId) => {
    const origin = appState.lessons.find((l) => l.id === lessonId);
    if (!origin) return;
    const copy = JSON.parse(JSON.stringify(origin));
    copy.id = `lesson-${Date.now()}`;
    copy.title = `${origin.title} (Bản sao)`;
    copy.badge = 'Bản sao';
    persistState((prev) => ({
      ...prev,
      lessons: [copy, ...prev.lessons],
    }));
    showToast('Đã nhân bản bài giảng thành công!', 'success');
  };

  const handleRequestDeleteLesson = (lessonId) => {
    if (appState.lessons.length <= 1) {
      showToast('Thư viện cần giữ lại ít nhất 1 bài giảng cô nhé!', 'warn');
      return;
    }
    const target = appState.lessons.find((l) => l.id === lessonId);
    if (!target) return;
    setConfirmState({
      open: true,
      title: 'Xóa bài giảng?',
      message: `Cô có chắc muốn xóa bài giảng "${target.title}" khỏi thư viện không?`,
      onConfirm: () => {
        persistState((prev) => ({
          ...prev,
          lessons: prev.lessons.filter((l) => l.id !== lessonId),
        }));
        showToast('Đã xóa bài giảng khỏi thư viện.', 'info');
      },
    });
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
    showToast(`Đã tải nhạc: ${file.name}`, 'success');
  };

  const handleUploadAvatar = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const tempImg = new Image();
      tempImg.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 280;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(tempImg.width, tempImg.height);
        ctx.drawImage(
          tempImg,
          (tempImg.width - minSide) / 2,
          (tempImg.height - minSide) / 2,
          minSide,
          minSide,
          0,
          0,
          size,
          size
        );
        const dataUrl = canvas.toDataURL('image/webp', 0.82);
        persistState((prev) => ({
          ...prev,
          teacher: { ...prev.teacher, avatarUrl: dataUrl },
        }));
        showToast('Đã cập nhật & nén ảnh đại diện siêu nhẹ!', 'success');
      };
      tempImg.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleImportJson = (parsed) => {
    if (parsed && Array.isArray(parsed.lessons) && parsed.lessons.length > 0) {
      persistState((prev) => ({
        teacher: parsed.teacher
          ? { ...DEFAULT_TEACHER, ...parsed.teacher }
          : prev.teacher,
        lessons: parsed.lessons,
      }));
      setBackupOpen(false);
      showToast(`Đã nhập thành công ${parsed.lessons.length} bài giảng!`, 'success');
    } else {
      showToast('File sao lưu không đúng định dạng.', 'warn');
    }
  };

  const handleRequestResetAll = () => {
    setConfirmState({
      open: true,
      title: 'Khôi phục kho bài giảng gốc?',
      message:
        'Toàn bộ thay đổi trên trình duyệt này sẽ quay về danh sách bài giảng mặc định ban đầu.',
      onConfirm: () => {
        localStorage.removeItem(STORAGE_KEY);
        setAppState(createDefaultState());
        setBackupOpen(false);
        showToast('Đã khôi phục kho bài giảng mặc định!', 'info');
      },
    });
  };

  const handleCelebrate = () => {
    playCorrectSound();
    launchConfetti();
    setCelebrateOpen(true);
  };

  return (
    <>
      <ConfettiCanvas burstKey={confettiBurst} />
      <ToastContainer toasts={toasts} />

      {view === 'hub' ? (
        <LessonHub
          teacher={appState.teacher}
          lessons={appState.lessons}
          onOpenLesson={handleOpenLesson}
          onOpenEditor={(lessonId) => setEditorState({ open: true, lessonId })}
          onDuplicateLesson={handleDuplicateLesson}
          onDeleteLesson={handleRequestDeleteLesson}
          onOpenProfile={() => setProfileOpen(true)}
          onOpenBackup={() => setBackupOpen(true)}
        />
      ) : (
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-5 flex flex-col min-h-screen">
          <Header
            lesson={activeLesson}
            currentPage={currentPage}
            onGoToPage={goToPage}
            onGoToHub={handleGoToHub}
            onEditLesson={() =>
              setEditorState({ open: true, lessonId: activeLesson.id })
            }
          />

          <main className="book-stage flex-1 flex flex-col justify-center">
            {currentPage === 1 && (
              <Page1Intro
                key={`p1-${activeLesson.id}`}
                teacher={appState.teacher}
                lesson={activeLesson}
                isPrev={isPrevDirection}
                onGoToPage={goToPage}
              />
            )}

            {currentPage === 2 && (
              <Page2Video
                key={`p2-${activeLesson.id}`}
                lesson={activeLesson}
                localVideoUrl={localVideoUrl}
                isPrev={isPrevDirection}
                onEditLesson={() =>
                  setEditorState({ open: true, lessonId: activeLesson.id })
                }
                onUploadLocalVideo={handleUploadLocalVideo}
              />
            )}

            {currentPage === 3 && (
              <Page3Kahoot
                key={`p3-${activeLesson.id}`}
                teacher={appState.teacher}
                lesson={activeLesson}
                isPrev={isPrevDirection}
                onUpdateKahoot={(kahootUrl, kahootPin) =>
                  updateActiveLessonField({ kahootUrl, kahootPin })
                }
                onShowToast={showToast}
                onLaunchConfetti={launchConfetti}
                onGoToPage={goToPage}
              />
            )}

            {currentPage === 4 && (
              <Page4Song
                key={`p4-${activeLesson.id}`}
                teacher={appState.teacher}
                lesson={activeLesson}
                localAudioUrl={localAudioUrl}
                isPrev={isPrevDirection}
                onUpdateSongUrl={(songUrl) => {
                  if (localAudioUrl) {
                    URL.revokeObjectURL(localAudioUrl);
                    setLocalAudioUrl('');
                  }
                  updateActiveLessonField({ songUrl });
                }}
                onUploadLocalAudio={handleUploadLocalAudio}
                onShowToast={showToast}
                onLaunchConfetti={launchConfetti}
                onCelebrate={handleCelebrate}
                onGoToHub={handleGoToHub}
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

            <div className="hidden sm:flex items-center gap-2 bg-white/85 px-5 py-2.5 rounded-full font-extrabold text-sky-800 shadow-sm border border-sky-100">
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
      )}

      <LessonEditorModal
        isOpen={editorState.open}
        lesson={editingLesson}
        teacherName={appState.teacher.name}
        onClose={() => setEditorState({ open: false, lessonId: null })}
        onSave={handleSaveLesson}
        onShowToast={showToast}
      />

      <TeacherProfileModal
        isOpen={profileOpen}
        teacher={appState.teacher}
        onClose={() => setProfileOpen(false)}
        onSave={(nextTeacher) => {
          persistState((prev) => ({ ...prev, teacher: nextTeacher }));
          setProfileOpen(false);
          showToast('Đã lưu hồ sơ cô giáo!', 'success');
        }}
        onUploadAvatar={handleUploadAvatar}
        onResetAvatar={() => {
          persistState((prev) => ({
            ...prev,
            teacher: { ...prev.teacher, avatarUrl: DEFAULT_TEACHER.avatarUrl },
          }));
          showToast('Đã khôi phục ảnh cô Diễm Trinh mặc định.', 'info');
        }}
      />

      <BackupModal
        isOpen={backupOpen}
        appState={appState}
        onClose={() => setBackupOpen(false)}
        onImportJson={handleImportJson}
        onRequestReset={handleRequestResetAll}
        onShowToast={showToast}
      />

      <ConfirmModal
        isOpen={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        onCancel={() =>
          setConfirmState({ open: false, title: '', message: '', onConfirm: null })
        }
        onConfirm={() => {
          const fn = confirmState.onConfirm;
          setConfirmState({ open: false, title: '', message: '', onConfirm: null });
          if (typeof fn === 'function') fn();
        }}
      />

      <CelebrateModal
        isOpen={celebrateOpen}
        teacherName={appState.teacher.name}
        lessonTitle={activeLesson?.title || ''}
        onClose={() => setCelebrateOpen(false)}
        onGoToHub={handleGoToHub}
      />
    </>
  );
}
