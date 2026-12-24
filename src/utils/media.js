const YT_PATTERNS = [
  /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
  /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
];

function extractYoutubeId(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  for (const regex of YT_PATTERNS) {
    const match = trimmed.match(regex);
    if (match && match[1]) return match[1];
  }
  return '';
}

/**
 * Chuyển đổi link YouTube sang URL embed youtube-nocookie chuẩn để phát mượt.
 */
export function parseYoutubeEmbedUrl(url) {
  const id = extractYoutubeId(url);
  return id
    ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`
    : '';
}

/**
 * Chuyển sang link mở trực tiếp trên YouTube.
 */
export function getYoutubeWatchUrl(url) {
  const id = extractYoutubeId(url);
  if (id) return `https://www.youtube.com/watch?v=${id}`;
  return (url || '').trim() || 'https://www.youtube.com';
}

/**
 * Tính URL nhúng Kahoot trực tiếp theo bài giảng.
 */
export function getKahootEmbedUrl(lesson) {
  const rawUrl = (lesson?.kahootUrl || '').trim();
  const cleanPin = (lesson?.kahootPin || '').replace(/\s+/g, '');

  if (
    rawUrl &&
    /^https?:\/\//i.test(rawUrl) &&
    !/^https?:\/\/(www\.)?kahoot\.it\/?$/i.test(rawUrl)
  ) {
    return rawUrl;
  }
  return cleanPin
    ? `https://kahoot.it/?pin=${encodeURIComponent(cleanPin)}`
    : 'https://kahoot.it/';
}

/**
 * Tối ưu URL ảnh qua CDN nén WebP để tải siêu nhanh.
 */
export function getOptimizedAvatarUrl(url, size = 288) {
  if (!url) return '';
  const trimmed = url.trim();
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.includes('wsrv.nl')
  ) {
    return trimmed;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return `https://wsrv.nl/?url=${encodeURIComponent(trimmed)}&w=${size}&h=${size}&fit=cover&output=webp&q=80`;
  }
  return trimmed;
}

/**
 * Sao chép chuỗi an toàn (Clipboard API + fallback).
 */
export async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
}
