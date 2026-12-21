import { STATIONS } from '../data/constants';

export default function Header({ currentPage, onGoToPage, onOpenSettings }) {
  const percent = ((currentPage - 1) / 3) * 100;

  return (
    <header className="bg-white/90 backdrop-blur-md rounded-3xl shadow-md border-2 border-sky-100 px-4 py-3 mb-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-md text-white text-2xl">
            🚇
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg sm:text-xl text-sky-800 leading-tight">
              Cùng Cô Diễm Trinh Đi Tàu Metro
            </h1>
            <p className="text-xs sm:text-sm text-sky-600 font-semibold">
              Sách Điện Tử Tương Tác Mầm Non • 4 Nhà Ga Khám Phá
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          className="btn-3d flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white font-extrabold px-4 py-2.5 rounded-2xl shadow-md border-b-4 border-orange-600 text-sm sm:text-base cursor-pointer"
        >
          <span>⚙️</span>
          <span>Cài đặt của Cô Giáo</span>
        </button>
      </div>

      {/* Thanh tiến trình đường ray Tàu Metro qua 4 Nhà Ga */}
      <div className="relative pt-5 pb-1 px-2 sm:px-6">
        <div className="relative h-2.5 rounded-full track-line w-full">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
          <div
            className="absolute -top-6 -translate-x-1/2 transition-all duration-500 text-2xl drop-shadow"
            style={{ left: `${percent}%` }}
          >
            🚆
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1 sm:gap-2 mt-2">
          {STATIONS.map((station) => {
            const isCurrent = station.id === currentPage;
            const isDone = station.id < currentPage;

            const btnClass = isCurrent
              ? 'bg-sky-100 text-sky-900'
              : isDone
                ? 'text-emerald-700 hover:bg-emerald-50'
                : 'text-slate-500 hover:bg-slate-100';

            const dotClass = isCurrent
              ? 'bg-orange-500 text-white scale-110'
              : isDone
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-300 text-slate-700';

            return (
              <button
                key={station.id}
                type="button"
                onClick={() => onGoToPage(station.id)}
                className={`flex flex-col items-center p-1.5 rounded-2xl transition cursor-pointer ${btnClass}`}
              >
                <span
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm shadow border-2 border-white transition-transform ${dotClass}`}
                >
                  {station.id}
                </span>
                <span className="text-[11px] sm:text-xs font-extrabold mt-1 text-center leading-tight">
                  {station.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
