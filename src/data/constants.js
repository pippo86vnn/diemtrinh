export const STORAGE_KEY = 'metro_ebook_v3_config';

export const DEFAULT_CONFIG = {
  greeting:
    '"Xin chào các bạn nhỏ lớp mình! Hôm nay cô Diễm Trinh sẽ hướng dẫn các bạn cùng đi khám phá chuyến Tàu Metro hiện đại nhé!"',
  avatarDataUrl: 'https://files.catbox.moe/tt5a6z.png',
  videoYoutubeUrl: 'https://www.youtube.com/watch?v=wBgWmHlHK28',
  kahootUrl: 'https://kahoot.it',
  kahootPin: '976709',
  songYoutubeUrl: 'https://files.catbox.moe/9ibnf2.mp3',
};

export const STATIONS = [
  { id: 1, label: 'Ga 1: Cô Diễm Trinh' },
  { id: 2, label: 'Ga 2: Video Metro' },
  { id: 3, label: 'Ga 3: Chơi Kahoot' },
  { id: 4, label: 'Ga 4: Bài Hát Metro' },
];

export const MINI_QUESTIONS = [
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
      'Trèo qua cổng',
      'Quẹt thẻ Metro vào máy',
      'Đẩy thật mạnh cổng',
      'Đứng khóc nhè',
    ],
    correct: 1,
  },
  {
    emoji: '🚪',
    q: 'Khi cửa Tàu Metro mở ra, các bé nên làm gì trước tiên?',
    options: [
      'Chen lấn chạy lên trước',
      'Đứng chặn ngay giữa cửa',
      'Nhường người bước xuống trước',
      'Ném đồ chơi vào tàu',
    ],
    correct: 2,
  },
  {
    emoji: '🚇',
    q: 'Khi đang ngồi trên Tàu Metro, bé ngoan sẽ làm gì nào?',
    options: [
      'Chạy nhảy lung tung',
      'La hét thật to',
      'Vứt rác ra sàn tàu',
      'Ngồi ngoan và giữ trật tự',
    ],
    correct: 3,
  },
];

export const KARAOKE_LINES = [
  '🚇 Xình xịch êm ái, Tàu Metro tới rồi!',
  '👋 Cô Diễm Trinh vẫy tay, gọi bé lên tàu thôi!',
  '💳 Quẹt thẻ qua cổng nhỏ, đứng sau vạch màu vàng,',
  '🤝 Nhường người xuống trước nhé, bé thật là ngoan ngoãn!',
  '🪟 Ngồi trên tàu ngắm phố, mây trắng bay trên cao,',
  '🌳 Cây xanh cùng nắng mới, đẹp quá đi biết bao!',
  '👏 Vỗ tay ta cùng hát, đi Metro thật vui,',
  '💖 Cảm ơn cô Diễm Trinh, chuyến đi thật tuyệt vời!',
];

export const MELODY_NOTES = [
  523.25, 523.25, 659.25, 783.99,
  880.0, 783.99, 659.25, 523.25,
  587.33, 659.25, 783.99, 659.25,
  587.33, 523.25, 523.25, 392.0,
];
