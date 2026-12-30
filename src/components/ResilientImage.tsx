import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/**
 * Resolves the fallback path for images inside /public when opened straight
 * from the raw project root (file:// double-click or unbuilt static host).
 */
export function getPublicAssetFallback(src: string): string | null {
  if (src.startsWith('./assets/')) {
    return `./public/${src.slice(2)}`;
  }
  if (src.startsWith('/assets/')) {
    return `./public${src}`;
  }
  return null;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [triedPublicFallback, setTriedPublicFallback] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setTriedPublicFallback(false);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!triedPublicFallback) {
      const fallback = getPublicAssetFallback(currentSrc);
      if (fallback) {
        setTriedPublicFallback(true);
        setCurrentSrc(fallback);
        return;
      }
    }
    setHasError(true);
  };

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F2ECE3] text-[#4A131E] ${className}`}
      >
        <Sparkles className="h-6 w-6 opacity-60 mb-2" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-center px-4 text-[#5E5054]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
