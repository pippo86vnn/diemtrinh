export const STORAGE_KEY = 'diemtrinh_lesson_hub_v2';

export const DEFAULT_TEACHER = {
  name: 'Cô Diễm Trinh',
  school: 'Lớp Mầm Non Hạnh Phúc • Vừa Học Vừa Chơi',
  subtitle:
    'Tổng hợp các cuốn sách điện tử tương tác: Xem video, Chơi trò chơi Kahoot và Hát múa vui nhộn cho bé!',
  avatarUrl:
    'https://i.postimg.cc/r09vQqr7/Gemini-Generated-Image-16593066ff7de762.png',
};

export const COVER_BGM_TRACKS = [
  { id: 1, label: 'Nhạc nền 1', url: 'https://files.catbox.moe/ixfaof.mp3' },
  { id: 2, label: 'Nhạc nền 2', url: 'https://files.catbox.moe/qb6bgz.mp3' },
];

export const STATIONS = [
  { id: 1, label: 'Ga 1: Giới Thiệu' },
  { id: 2, label: 'Ga 2: Xem Video' },
  { id: 3, label: 'Ga 3: Chơi Kahoot' },
  { id: 4, label: 'Ga 4: Bài Hát' },
];

export const LESSON_CATEGORIES = [
  { value: 'Giao thông', label: '🚇 Giao thông' },
  { value: 'Động vật', label: '🦁 Động vật' },
  { value: 'Kỹ năng sống', label: '🌟 Kỹ năng sống' },
  { value: 'Khám phá', label: '🎨 Khám phá' },
  { value: 'Âm nhạc', label: '🎵 Âm nhạc' },
  { value: 'Thiên nhiên', label: '🌸 Thiên nhiên' },
];

export const QUICK_EMOJIS = ['🚇', '🚦', '🦁', '🌸', '🚀', '🍎', '🦕', '🌈'];

export const THEME_STYLES = {
  sky: {
    label: '💙 Xanh dương tươi sáng',
    banner: 'from-sky-400 to-blue-600',
    border: 'border-sky-200',
    pill: 'bg-sky-100 text-sky-800',
    btn: 'from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 border-blue-800',
  },
  emerald: {
    label: '💚 Xanh lá thiên nhiên',
    banner: 'from-emerald-400 to-teal-600',
    border: 'border-emerald-200',
    pill: 'bg-emerald-100 text-emerald-800',
    btn: 'from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 border-teal-800',
  },
  amber: {
    label: '💛 Vàng cam rực rỡ',
    banner: 'from-amber-400 to-orange-500',
    border: 'border-amber-200',
    pill: 'bg-amber-100 text-amber-900',
    btn: 'from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-orange-700',
  },
  rose: {
    label: '💖 Hồng cam ngọt ngào',
    banner: 'from-rose-400 to-pink-600',
    border: 'border-rose-200',
    pill: 'bg-rose-100 text-rose-800',
    btn: 'from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 border-pink-800',
  },
  purple: {
    label: '💜 Tím mộng mơ',
    banner: 'from-purple-500 to-indigo-600',
    border: 'border-purple-200',
    pill: 'bg-purple-100 text-purple-800',
    btn: 'from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 border-indigo-800',
  },
};

export const DEFAULT_LESSONS = [
  {
    id: 'lesson-metro-01',
    title: 'Cùng Cô Diễm Trinh Đi Tàu Metro',
    category: 'Giao thông',
    theme: 'sky',
    icon: '🚇',
    badge: 'Bài giảng chính',
    description:
      'Trải nghiệm chuyến Tàu Metro số 1 hiện đại, chơi trò chơi Kahoot vui nhộn và hát vang bài hát Tàu Metro!',
    greeting:
      '"Xin chào các bạn nhỏ lớp mình! Hôm nay cô Diễm Trinh sẽ hướng dẫn các bạn cùng đi khám phá chuyến Tàu Metro hiện đại nhé!"',
    videoUrl: 'https://youtu.be/_ruevpWqsgA',
    kahootUrl: 'https://kahoot.it',
    kahootPin: '976709',
    songTitle: 'Bài Hát Về Tàu Metro',
    songUrl: 'https://files.catbox.moe/9ibnf2.mp3',
    miniQuestions: [
      {
        emoji: '🟡',
        q: 'Khi chờ Tàu Metro ở nhà ga, các bé phải đứng ở đâu cho an toàn?',
        options: [
          'Đứng sau vạch vàng',
          'Chạy sát mép đường ray',
          'Leo lên ghế ngồi',
          'Chạy đuổi bắt nhau',
        ],
        correct: 0,
      },
      {
        emoji: '💳',
        q: 'Để đi qua cổng soát vé vào ga Tàu Metro, chúng mình cần làm gì?',
        options: [
          'Chui qua dưới cổng',
          'Quẹt thẻ vé tàu thật ngoan',
          'Trèo qua thanh chắn',
          'Chạy thật nhanh qua',
        ],
        correct: 1,
      },
      {
        emoji: '🚪',
        q: 'Khi cửa Tàu Metro mở ra, ai sẽ là người đi trước nào?',
        options: [
          'Chen lấn lên tàu trước',
          'Nhường người trên tàu xuống trước',
          'Đứng chặn ngay giữa cửa',
          'Nằm ra sàn tàu',
        ],
        correct: 1,
      },
      {
        emoji: '🪑',
        q: 'Khi ngồi trên Tàu Metro đang chạy, các bé cần giữ trật tự như thế nào?',
        options: [
          'La hét thật to',
          'Vứt rác ra sàn tàu',
          'Ngồi ngoan, giữ gìn vệ sinh chung',
          'Chạy nhảy khắp các toa',
        ],
        correct: 2,
      },
    ],
  },
  {
    id: 'lesson-traffic-02',
    title: 'Bé Học Luật Giao Thông An Toàn',
    category: 'Giao thông',
    theme: 'emerald',
    icon: '🚦',
    badge: 'Bài mẫu sẵn có',
    description:
      'Giúp bé nhận biết đèn xanh - đèn đỏ - đèn vàng, đội mũ bảo hiểm và đi đúng vạch kẻ sang đường.',
    greeting:
      '"Chào các bạn nhỏ thân yêu! Hôm nay cô Diễm Trinh sẽ cùng lớp mình tìm hiểu về đèn tín hiệu và cách tham gia giao thông thật an toàn nhé!"',
    videoUrl: '',
    kahootUrl: 'https://kahoot.it',
    kahootPin: '',
    songTitle: 'Em Đi Qua Ngã Tư Đường Phố',
    songUrl: '',
    miniQuestions: [
      {
        emoji: '🔴',
        q: 'Khi gặp đèn giao thông màu ĐỎ, các phương tiện và các bé phải làm gì?',
        options: [
          'Dừng lại ngay lập tức',
          'Chạy thật nhanh qua',
          'Vừa đi vừa chơi',
          'Quay đầu chạy ngược chiều',
        ],
        correct: 0,
      },
      {
        emoji: '🪖',
        q: 'Khi ngồi trên xe máy cùng ba mẹ, bé nhớ đội vật gì để bảo vệ đầu?',
        options: [
          'Mũ vải mỏng',
          'Mũ bảo hiểm cài quai chắc chắn',
          'Không cần đội gì',
          'Kính râm',
        ],
        correct: 1,
      },
      {
        emoji: '🚶',
        q: 'Khi muốn sang đường, bé cần đi ở vị trí nào?',
        options: [
          'Chạy băng qua bất kỳ đâu',
          'Đi trên vạch kẻ trắng dành cho người đi bộ',
          'Đi giữa lòng đường xe chạy',
          'Chạy đuổi theo bóng',
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 'lesson-animals-03',
    title: 'Khám Phá Vườn Thú Kỳ Diệu',
    category: 'Động vật',
    theme: 'amber',
    icon: '🦁',
    badge: 'Bài mẫu sẵn có',
    description:
      'Cùng cô Diễm Trinh ghé thăm các bạn động vật đáng yêu: Voi, Hươu cao cổ, Sư tử và Khỉ con tinh nghịch.',
    greeting:
      '"Hôm nay cô Diễm Trinh sẽ đưa cả lớp mình đi dạo quanh Vườn Thú Kỳ Diệu để lắng nghe tiếng kêu và nhận biết các bạn động vật đáng yêu nhé!"',
    videoUrl: '',
    kahootUrl: 'https://kahoot.it',
    kahootPin: '',
    songTitle: 'Đố Bạn Biết Con Gì',
    songUrl: '',
    miniQuestions: [
      {
        emoji: '🦒',
        q: 'Bạn động vật nào có chiếc cổ rất dài và thích ăn lá cây trên cao?',
        options: ['Chú voi con', 'Hươu cao cổ', 'Bạn mèo mun', 'Bạn vịt con'],
        correct: 1,
      },
      {
        emoji: '🐘',
        q: 'Bạn nào có chiếc vòi dài dùng để hút nước và lấy thức ăn?',
        options: ['Bạn voi', 'Bạn thỏ trắng', 'Bạn gà trống', 'Bạn cá vàng'],
        correct: 0,
      },
      {
        emoji: '🐰',
        q: 'Món ăn yêu thích nhất của bạn Thỏ trắng tai dài là gì nhỉ?',
        options: ['Cục xương', 'Củ cà rốt tươi ngon', 'Con cá nhỏ', 'Hạt thóc'],
        correct: 1,
      },
    ],
  },
];
