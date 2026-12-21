export default function ToastContainer({ toasts }) {
  const colors = {
    info: 'bg-sky-600 text-white',
    success: 'bg-emerald-500 text-white',
    warn: 'bg-amber-500 text-white',
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`${colors[t.type] || colors.info} font-extrabold text-sm px-5 py-3 rounded-2xl shadow-xl transition-all duration-300`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
