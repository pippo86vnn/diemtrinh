import { useEffect, useState } from 'react';
import { getOptimizedAvatarUrl } from '../utils/media';

export default function TeacherAvatar({
  avatarUrl,
  alt = 'Cô Diễm Trinh',
  size = 288,
  className = 'w-28 h-28',
  borderClass = 'border-4 border-white shadow-xl',
  fetchPriority,
}) {
  const optimizedUrl = getOptimizedAvatarUrl(avatarUrl, size);
  const [imgSrc, setImgSrc] = useState(optimizedUrl);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [fallbackTried, setFallbackTried] = useState(false);

  useEffect(() => {
    setImgSrc(getOptimizedAvatarUrl(avatarUrl, size));
    setImgLoaded(false);
    setImgFailed(false);
    setFallbackTried(false);
  }, [avatarUrl, size]);

  const handleImgError = () => {
    if (!fallbackTried && avatarUrl && imgSrc !== avatarUrl) {
      setFallbackTried(true);
      setImgSrc(avatarUrl);
      return;
    }
    setImgFailed(true);
  };

  return (
    <div
      className={`relative ${className} rounded-full ${borderClass} bg-amber-50 overflow-hidden flex items-center justify-center shrink-0`}
    >
      {/* SVG dự phòng tức thì */}
      <svg viewBox="0 0 140 140" className="w-full h-full">
        <rect width="140" height="140" fill="#fef3c7" />
        <path d="M35 65 C35 28 105 28 105 65 L110 110 C110 120 30 120 30 110 Z" fill="#451a03" />
        <path d="M34 140 C36 104 52 96 70 96 C88 96 104 104 106 140 Z" fill="#fb7185" />
        <path d="M58 96 L70 112 L82 96 Z" fill="#fda4af" />
        <rect x="62" y="84" width="16" height="16" rx="6" fill="#fed7aa" />
        <circle cx="70" cy="64" r="27" fill="#ffedd5" />
        <path d="M43 58 C46 34 94 34 97 58 C88 46 56 46 43 58 Z" fill="#451a03" />
        <circle cx="59" cy="63" r="3.2" fill="#1e293b" />
        <circle cx="81" cy="63" r="3.2" fill="#1e293b" />
        <circle cx="51" cy="70" r="4.5" fill="#fda4af" opacity="0.65" />
        <circle cx="89" cy="70" r="4.5" fill="#fda4af" opacity="0.65" />
        <path d="M60 73 Q70 83 80 73" stroke="#e11d48" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="93" cy="46" r="6" fill="#facc15" />
        <circle cx="93" cy="46" r="2.5" fill="#f97316" />
      </svg>

      {avatarUrl && !imgFailed && (
        <img
          src={imgSrc}
          alt={alt}
          fetchPriority={fetchPriority}
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          onError={handleImgError}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
