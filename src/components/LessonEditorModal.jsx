import { useEffect, useState } from 'react';
import { LESSON_CATEGORIES, QUICK_EMOJIS, THEME_STYLES } from '../data/constants';

export default function LessonEditorModal({
  isOpen,
  lesson,
  teacherName,
  onClose,
  onSave,
  onShowToast,
}) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Khám phá');
  const [icon, setIcon] = useState('🌟');
  const [theme, setTheme] = useState('sky');
  const [description, setDescription] = useState('');
  const [greeting, setGreeting] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [kahootUrl, setKahootUrl] = useState('https://kahoot.it');
  const [kahootPin, setKahootPin] = useState('');
  const [songTitle, setSongTitle] = useState('');
  const [songUrl, setSongUrl] = useState('');
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    if (lesson) {
      setTitle(lesson.title || '');
      setCategory(lesson.category || 'Khám phá');
      setIcon(lesson.icon || '🌟');
      setTheme(lesson.theme || 'sky');
      setDescription(lesson.description || '');
      setGreeting(lesson.greeting || '');
      setVideoUrl(lesson.videoUrl || '');
      setKahootUrl(lesson.kahootUrl || 'https://kahoot.it');
      setKahootPin(lesson.kahootPin || '');
      setSongTitle(lesson.songTitle || '');
      setSongUrl(lesson.songUrl || '');
      setQuestions(
        Array.isArray(lesson.miniQuestions)
          ? lesson.miniQuestions.map((q) => ({
              emoji: q.emoji || '⭐',
              q: q.q || '',
              options: [
                q.options?.[0] || '',
                q.options?.[1] || '',
                q.options?.[2] || '',
                q.options?.[3] || '',
              ],
              correct: Number(q.correct) || 0,
            }))
          : []
      );
    } else {
      setTitle('');
      setCategory('Khám phá');
      setIcon('🌟');
      setTheme('sky');
      setDescription('');
      setGreeting(
        `"Xin chào các bạn nhỏ lớp mình! Hôm nay ${teacherName} sẽ hướng dẫn các bé khám phá bài học mới thật vui nhé!"`
      );
      setVideoUrl('');
      setKahootUrl('https://kahoot.it');
      setKahootPin('');
      setSongTitle('');
      setSongUrl('');
      setQuestions([{ emoji: '🌟', q: '', options: ['', '', '', ''], correct: 0 }]);
    }
  }, [isOpen, lesson, teacherName]);

  if (!isOpen) return null;

  const updateQuestionField = (idx, field, val) => {
    setQuestions((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    );
  };

  const updateQuestionOption = (idx, optIdx, val) => {
    setQuestions((prev) =>
      prev.map((item, i) => {
        if (i !== idx) return item;
        const nextOptions = [...item.options];
        nextOptions[optIdx] = val;
        return { ...item, options: nextOptions };
      })
    );
  };

  const addQuestionRow = () => {
    setQuestions((prev) => [
      ...prev,
      { emoji: '⭐', q: '', options: ['', '', '', ''], correct: 0 },
    ]);
  };

  const removeQuestionRow = (idx) => {
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      onShowToast('Cô vui lòng nhập Tên bài giảng nhé!', 'warn');
      return;
    }

    const cleanQuestions = questions
      .filter((q) => q.q && q.q.trim())
      .map((q) => ({
        emoji: q.emoji || '⭐',
        q: q.q.trim(),
        options: q.options.map((o, i) => (o || '').trim() || `Đáp án ${i + 1}`),
        correct: Number(q.correct) || 0,
      }));

    const lessonObj = {
      id: lesson?.id || `lesson-${Date.now()}`,
      title: cleanTitle,
      category,
      icon: icon.trim() || '🌟',
      theme,
      badge: lesson?.badge || 'Bài giảng mới',
      description:
        description.trim() || `Bài giảng tương tác 4 nhà ga: ${cleanTitle}.`,
      greeting:
        greeting.trim() ||
        `"Xin chào các bé! Hôm nay ${teacherName} sẽ cùng các con học bài ${cleanTitle} nhé!"`,
      videoUrl: videoUrl.trim(),
      kahootUrl: kahootUrl.trim() || 'https://kahoot.it',
      kahootPin: kahootPin.trim(),
      songTitle: songTitle.trim() || `Bài hát: ${cleanTitle}`,
      songUrl: songUrl.trim(),
      miniQuestions: cleanQuestions,
    };

    onSave(lessonObj, Boolean(lesson));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-5">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border-4 border-sky-200 overflow-hidden">
        <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-display font-black text-xl">
              {lesson ? `✏️ Chỉnh Sửa: ${lesson.title}` : '➕ Thêm Bài Giảng Mới'}
            </h3>
            <p className="text-xs text-sky-100">
              Điền thông tin 4 nhà ga để tạo ngay sách điện tử tương tác mới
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

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm">
          {/* 1. Thông tin bìa */}
          <div className="bg-sky-50 rounded-2xl p-4 border border-sky-200 space-y-3">
            <h4 className="font-black text-sky-900">1. Thông Tin Bìa Bài Giảng</h4>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-8">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Tên bài giảng (*):
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Bé Khám Phá Thế Giới Loài Hoa"
                  className="w-full rounded-xl border-2 border-sky-200 p-2.5 font-bold focus:outline-none focus:border-sky-500"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-slate-600 mb-1">Chủ đề:</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border-2 border-sky-200 p-2.5 font-bold bg-white focus:outline-none focus:border-sky-500"
                >
                  {LESSON_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Biểu tượng bài giảng (chọn nhanh hoặc gõ Emoji):
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={icon}
                    maxLength={4}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-16 text-center text-2xl rounded-xl border-2 border-sky-200 p-1.5 bg-white"
                  />
                  <div className="flex flex-wrap gap-1">
                    {QUICK_EMOJIS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setIcon(em)}
                        className="w-8 h-8 rounded-lg bg-white hover:bg-sky-100 border text-lg cursor-pointer"
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Màu sắc chủ đạo:
                </label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full rounded-xl border-2 border-sky-200 p-2.5 font-bold bg-white"
                >
                  {Object.entries(THEME_STYLES).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Mô tả ngắn (hiển thị trên thẻ trang chủ):
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="VD: Giúp các bé nhận biết các loài hoa và chơi đố vui..."
                className="w-full rounded-xl border-2 border-sky-200 p-2.5 font-semibold focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Lời chào của Cô ở Trang 1:
              </label>
              <textarea
                rows="2"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder='"Xin chào các bé! Hôm nay cô Diễm Trinh sẽ cùng các con..."'
                className="w-full rounded-xl border-2 border-sky-200 p-2.5 font-semibold focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          {/* 2. Video */}
          <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200 space-y-2">
            <h4 className="font-black text-blue-900">2. Ga Video (Trang 2)</h4>
            <label className="block text-xs font-bold text-slate-600">
              Link YouTube hoặc link MP4 trực tiếp:
            </label>
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://youtu.be/... hoặc https://files.catbox.moe/...mp4"
              className="w-full rounded-xl border-2 border-blue-200 p-2.5 font-semibold focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* 3. Kahoot & Mini-Kahoot */}
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200 space-y-3">
            <h4 className="font-black text-purple-900">3. Ga Trò Chơi Kahoot (Trang 3)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Link Kahoot (hoặc link Challenge):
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
                  placeholder="VD: 976709"
                  className="w-full rounded-xl border-2 border-purple-200 p-2.5 font-extrabold tracking-widest focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-purple-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-purple-800">
                  ⭐ Câu hỏi Mini-Kahoot nội bộ (chơi không cần mạng/PIN):
                </span>
                <button
                  type="button"
                  onClick={addQuestionRow}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  ➕ Thêm câu hỏi
                </button>
              </div>

              {questions.length === 0 ? (
                <p className="text-xs text-purple-600 italic">
                  Chưa có câu hỏi nào. Bấm "➕ Thêm câu hỏi" để tạo trò chơi đố vui riêng cho bài
                  này nhé!
                </p>
              ) : (
                <div className="space-y-2.5">
                  {questions.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-3 border border-purple-200 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black text-xs text-purple-800">Câu {idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeQuestionRow(idx)}
                          className="text-rose-500 hover:underline text-xs font-bold cursor-pointer"
                        >
                          🗑️ Xóa câu này
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={item.emoji}
                          maxLength={4}
                          onChange={(e) => updateQuestionField(idx, 'emoji', e.target.value)}
                          className="w-12 text-center rounded-xl border border-purple-200 p-1.5 text-lg"
                        />
                        <input
                          type="text"
                          value={item.q}
                          placeholder="Nhập nội dung câu hỏi..."
                          onChange={(e) => updateQuestionField(idx, 'q', e.target.value)}
                          className="flex-1 rounded-xl border border-purple-200 px-3 py-1.5 font-bold text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {[0, 1, 2, 3].map((optIdx) => (
                          <div key={optIdx} className="flex items-center gap-1.5">
                            <input
                              type="radio"
                              name={`correct_q_${idx}`}
                              checked={Number(item.correct) === optIdx}
                              onChange={() => updateQuestionField(idx, 'correct', optIdx)}
                              title="Chọn là đáp án đúng"
                              className="accent-emerald-600 w-4 h-4 cursor-pointer"
                            />
                            <input
                              type="text"
                              value={item.options[optIdx] || ''}
                              placeholder={`Đáp án ${optIdx + 1}`}
                              onChange={(e) => updateQuestionOption(idx, optIdx, e.target.value)}
                              className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold"
                            />
                          </div>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-400">
                        💡 Tích tròn vào ô bên trái để đánh dấu đáp án đúng.
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 4. Bài hát */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 space-y-3">
            <h4 className="font-black text-amber-900">4. Ga Âm Nhạc (Trang 4)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Tên bài hát:</label>
                <input
                  type="text"
                  value={songTitle}
                  onChange={(e) => setSongTitle(e.target.value)}
                  placeholder="VD: Bài Hát Về Tàu Metro"
                  className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-bold focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Link nhạc (MP3 trực tiếp hoặc YouTube):
                </label>
                <input
                  type="text"
                  value={songUrl}
                  onChange={(e) => setSongUrl(e.target.value)}
                  placeholder="https://files.catbox.moe/...mp3"
                  className="w-full rounded-xl border-2 border-amber-200 p-2.5 font-semibold focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 px-6 py-4 border-t flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            Hủy bỏ
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="btn-3d bg-emerald-500 hover:bg-emerald-600 text-white font-black px-6 py-2.5 rounded-xl border-b-4 border-emerald-700 cursor-pointer"
          >
            💾 Lưu Bài Giảng
          </button>
        </div>
      </div>
    </div>
  );
}
