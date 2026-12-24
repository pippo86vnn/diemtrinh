import { useMemo, useState } from 'react';
import { THEME_STYLES } from '../data/constants';
import TeacherAvatar from './TeacherAvatar';

export default function LessonHub({
  teacher,
  lessons,
  onOpenLesson,
  onOpenEditor,
  onDuplicateLesson,
  onDeleteLesson,
  onOpenProfile,
  onOpenBackup,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchKeyword, setSearchKeyword] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(lessons.map((l) => l.category).filter(Boolean)));
    return ['Tất cả', ...unique];
  }, [lessons]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : 'Tất cả';

  const filteredLessons = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const matchCat = activeCategory === 'Tất cả' || lesson.category === activeCategory;
      const matchKey =
        !kw ||
        (lesson.title || '').toLowerCase().includes(kw) ||
        (lesson.description || '').toLowerCase().includes(kw) ||
        (lesson.category || '').toLowerCase().includes(kw);
      return matchCat && matchKey;
    });
  }, [lessons, activeCategory, searchKeyword]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6">
      {/* HERO BANNER CÔ GIÁO */}
      <header className="relative bg-white/95 backdrop-blur-md rounded-[2rem] shadow-xl border-4 border-sky-200 p-5 sm:p-8 mb-6 overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-amber-200/40 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-sky-200/50 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="relative shrink-0">
              <TeacherAvatar
                avatarUrl={teacher.avatarUrl}
                alt={teacher.name}
                size={288}
                className="w-24 h-24 sm:w-28 sm:h-28"
                borderClass="border-4 border-amber-300 shadow-lg"
                fetchPriority="high"
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white text-xs font-black px-2.5 py-0.5 rounded-full border-2 border-white shadow">
                👩‍🏫 Giáo viên
              </span>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-800 font-extrabold text-xs sm:text-sm px-3.5 py-1 rounded-full mb-2">
                <span>🌈</span>
                <span>{teacher.school}</span>
              </div>
              <h1 className="font-display font-black text-2xl sm:text-4xl text-sky-950 leading-tight">
                Thư Viện Bài Giảng Của <span className="text-rose-500">{teacher.name}</span>
              </h1>
              <p className="text-slate-600 font-bold text-sm sm:text-base mt-1.5 max-w-2xl">
                {teacher.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenEditor(null)}
              className="btn-3d bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black px-5 py-3 rounded-2xl shadow-lg border-b-4 border-emerald-700 text-sm sm:text-base flex items-center gap-2 cursor-pointer"
            >
              <span>➕</span>
              <span>Thêm Bài Giảng Mới</span>
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              className="btn-3d bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold px-4 py-3 rounded-2xl border-2 border-amber-300 text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>👩‍🏫</span>
              <span>Hồ sơ cô</span>
            </button>

            <button
              type="button"
              onClick={onOpenBackup}
              className="btn-3d bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold px-4 py-3 rounded-2xl border-2 border-sky-300 text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>💾</span>
              <span>Sao lưu / Xuất mã</span>
            </button>
          </div>
        </div>
      </header>

      {/* THANH TÌM KIẾM & LỌC CHỦ ĐỀ */}
      <section className="bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-md border-2 border-sky-100 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl font-extrabold text-xs sm:text-sm transition cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Tìm tên bài giảng..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-sky-200 bg-sky-50/50 font-bold text-sm focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
          <span className="shrink-0 bg-sky-600 text-white font-black text-xs sm:text-sm px-3.5 py-2.5 rounded-2xl shadow">
            {filteredLessons.length} bài giảng
          </span>
        </div>
      </section>

      {/* DANH SÁCH THẺ BÀI GIẢNG */}
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
        {filteredLessons.map((lesson) => {
          const style = THEME_STYLES[lesson.theme] || THEME_STYLES.sky;
          const hasVideo = Boolean((lesson.videoUrl || '').trim());
          const hasPin = Boolean((lesson.kahootPin || '').trim());
          const hasSong = Boolean((lesson.songUrl || '').trim());
          const quizCount = (lesson.miniQuestions || []).length;

          return (
            <article
              key={lesson.id}
              className={`lesson-card bg-white rounded-[2rem] border-4 ${style.border} shadow-lg overflow-hidden flex flex-col`}
            >
              <div className={`bg-gradient-to-br ${style.banner} p-5 text-white relative`}>
                <div className="flex items-start justify-between gap-2">
                  <span className="bg-white/25 backdrop-blur-sm text-white font-extrabold text-xs px-3 py-1 rounded-full">
                    {lesson.category}
                  </span>
                  <span className="bg-black/20 text-amber-200 font-extrabold text-[11px] px-2.5 py-1 rounded-full">
                    {lesson.badge || '4 Nhà Ga'}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/95 shadow-md flex items-center justify-center text-4xl shrink-0">
                    {lesson.icon || '📚'}
                  </div>
                  <h2 className="font-display font-black text-xl leading-snug drop-shadow-sm">
                    {lesson.title}
                  </h2>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-slate-600 font-semibold text-sm leading-relaxed">
                    {lesson.description ||
                      'Bài giảng sách điện tử tương tác gồm 4 nhà ga hấp dẫn cho trẻ mầm non.'}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-1 rounded-xl ${
                        hasVideo ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      🎬 {hasVideo ? 'Có Video' : 'Chưa gắn Video'}
                    </span>
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-1 rounded-xl ${
                        hasPin ? 'bg-purple-100 text-purple-800' : 'bg-purple-50 text-purple-700'
                      }`}
                    >
                      🎮 {hasPin ? `PIN: ${lesson.kahootPin}` : 'Kahoot'}
                    </span>
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-1 rounded-xl ${
                        hasSong ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      🎵 {hasSong ? 'Có Nhạc' : 'Chưa gắn Nhạc'}
                    </span>
                    <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800">
                      ⭐ {quizCount} câu đố
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className={`btn-3d w-full bg-gradient-to-r ${style.btn} text-white font-black text-base py-3 rounded-2xl shadow-md border-b-4 flex items-center justify-center gap-2 cursor-pointer`}
                  >
                    <span>📖</span>
                    <span>Mở Bài Giảng Ngay</span>
                  </button>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenEditor(lesson.id)}
                      className="bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-sky-800 font-extrabold py-2 rounded-xl transition cursor-pointer"
                    >
                      ✏️ Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicateLesson(lesson.id)}
                      className="bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-800 font-extrabold py-2 rounded-xl transition cursor-pointer"
                    >
                      📋 Nhân bản
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteLesson(lesson.id)}
                      className="bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 font-extrabold py-2 rounded-xl transition cursor-pointer"
                    >
                      🗑️ Xóa
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* Thẻ thêm bài giảng mới */}
        <button
          type="button"
          onClick={() => onOpenEditor(null)}
          className="lesson-card min-h-[300px] bg-white/70 hover:bg-white rounded-[2rem] border-4 border-dashed border-sky-300 hover:border-emerald-400 p-6 flex flex-col items-center justify-center text-center gap-3 group cursor-pointer"
        >
          <div className="w-20 h-20 rounded-full bg-emerald-100 group-hover:bg-emerald-500 text-emerald-600 group-hover:text-white flex items-center justify-center text-4xl font-black transition shadow-sm">
            ＋
          </div>
          <h3 className="font-display font-black text-xl text-sky-900 group-hover:text-emerald-700">
            Thêm Bài Giảng Mới
          </h3>
          <p className="text-slate-500 font-bold text-sm max-w-xs">
            Tạo thêm chủ đề mới với Video, trò chơi Kahoot và Bài hát riêng chỉ trong 1 phút!
          </p>
        </button>
      </main>

      <footer className="text-center text-xs sm:text-sm font-bold text-slate-500 pb-6">
        ✨ Thư viện điện tử được thiết kế riêng cho{' '}
        <span className="text-sky-700 font-extrabold">{teacher.name}</span> • Chạm vào bài giảng
        bất kỳ để bắt đầu tiết học ngay!
      </footer>
    </div>
  );
}
