import React, { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  label?: string;
}

function EditorialMotif({ motif, label }: { motif: string; label: string }) {
  const variant = motif.replace('motif:', '');

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#EFE8DE] p-6 text-[#5E4B3E]">
      <svg
        viewBox="0 0 240 180"
        className="h-32 w-40 opacity-85"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {variant === 'tailoring' && (
          <>
            <rect x="42" y="20" width="156" height="140" stroke="#8D7B6E" strokeWidth="1.2" />
            <path d="M84 28L120 56L156 28" stroke="#5E4B3E" strokeWidth="1.4" />
            <path d="M120 56V152" stroke="#8D7B6E" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M74 68H166" stroke="#C8B9A6" strokeWidth="1.2" />
            <circle cx="120" cy="84" r="2.5" fill="#5E4B3E" />
            <circle cx="120" cy="108" r="2.5" fill="#5E4B3E" />
          </>
        )}
        {variant === 'jewelry' && (
          <>
            <circle cx="96" cy="90" r="34" stroke="#5E4B3E" strokeWidth="2.5" />
            <circle cx="144" cy="90" r="34" stroke="#8D7B6E" strokeWidth="1.5" />
            <circle cx="120" cy="90" r="4" fill="#5E4B3E" />
            <path d="M40 144H200" stroke="#C8B9A6" strokeWidth="1" />
          </>
        )}
        {variant === 'beauty' && (
          <>
            <rect x="92" y="42" width="56" height="92" rx="28" stroke="#5E4B3E" strokeWidth="1.4" />
            <rect x="104" y="24" width="32" height="18" rx="4" stroke="#8D7B6E" strokeWidth="1.2" />
            <line x1="92" y1="78" x2="148" y2="78" stroke="#C8B9A6" strokeWidth="1" />
            <circle cx="120" cy="104" r="10" stroke="#8D7B6E" strokeWidth="1" />
          </>
        )}
        {variant !== 'tailoring' && variant !== 'jewelry' && variant !== 'beauty' && (
          <>
            <ellipse cx="120" cy="128" rx="68" ry="16" stroke="#8D7B6E" strokeWidth="1.2" />
            <path d="M84 114C84 88 96 64 120 64C144 64 156 88 156 114" stroke="#5E4B3E" strokeWidth="1.4" />
            <circle cx="120" cy="48" r="12" stroke="#8D7B6E" strokeWidth="1.2" />
          </>
        )}
      </svg>
      <span className="mt-2 max-w-full truncate text-center font-serif text-sm italic tracking-wide text-[#5E4B3E]">
        {label}
      </span>
    </div>
  );
}

export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  label,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const isMotif = !src || src.startsWith('motif:') || hasError;

  return (
    <div className={`relative overflow-hidden bg-[#F3EDE4] ${aspectClass} ${className}`}>
      {isMotif ? (
        <EditorialMotif motif={src.startsWith('motif:') ? src : 'motif:lifestyle'} label={label || alt} />
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      )}
    </div>
  );
}
