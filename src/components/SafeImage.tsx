import React, { useState } from 'react';
import { FileCheck2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkFallback?: boolean;
  loading?: 'eager' | 'lazy';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  darkFallback = false,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center p-6 text-center ${
          darkFallback
            ? 'bg-gradient-to-br from-[#0a243b] to-[#011627] text-[#fdfffc]/80'
            : 'bg-gradient-to-br from-[#eef3f5] to-[#e2ebef] text-[#011627]/70'
        } ${className}`}
      >
        <FileCheck2 className="w-8 h-8 mb-3 opacity-70" aria-hidden="true" />
        <p className="text-sm font-medium max-w-xs">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
