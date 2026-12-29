import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';

export type PhotoMotif = 'hero' | 'cup' | 'roaster' | 'building' | 'rooftop' | 'gallery' | 'plate';

interface PhotoFrameProps {
  src?: string | null;
  alt: string;
  caption: string;
  aspectClass?: string;
  motif?: PhotoMotif;
  priorityLabel?: string;
  expectedPath?: string;
  className?: string;
  compact?: boolean;
  eager?: boolean;
  showExpandHint?: boolean;
}

function MotifEngraving({ motif }: { motif: PhotoMotif }) {
  const stroke = 'rgba(189, 138, 85, 0.42)';
  const subtle = 'rgba(232, 221, 204, 0.16)';
  switch (motif) {
    case 'hero':
    case 'rooftop':
      return (
        <svg viewBox="0 0 140 84" fill="none" className="w-28 h-16 sm:w-32 sm:h-20" aria-hidden="true">
          <path d="M10 66H130" stroke={subtle} strokeWidth="1" />
          <path d="M26 66V38L70 16L114 38V66" stroke={stroke} strokeWidth="1.2" />
          <path d="M56 66V44H84V66" stroke={stroke} strokeWidth="1.1" />
          <circle cx="106" cy="18" r="7" stroke={stroke} strokeWidth="1.1" />
          <path d="M40 52H48M92 52H100" stroke={subtle} strokeWidth="1" />
        </svg>
      );
    case 'roaster':
      return (
        <svg viewBox="0 0 112 80" fill="none" className="w-24 h-16" aria-hidden="true">
          <circle cx="50" cy="44" r="22" stroke={stroke} strokeWidth="1.2" />
          <circle cx="50" cy="44" r="9" stroke={subtle} strokeWidth="1" />
          <path d="M50 22V12H78V30" stroke={stroke} strokeWidth="1.2" />
          <path d="M20 68H92" stroke={subtle} strokeWidth="1" />
        </svg>
      );
    case 'plate':
      return (
        <svg viewBox="0 0 112 76" fill="none" className="w-24 h-16" aria-hidden="true">
          <ellipse cx="56" cy="44" rx="34" ry="17" stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="56" cy="44" rx="21" ry="10" stroke={subtle} strokeWidth="1" />
          <path d="M44 24C44 19 48 17 48 12" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M62 22C62 17 66 15 66 10" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'building':
      return (
        <svg viewBox="0 0 112 80" fill="none" className="w-24 h-16" aria-hidden="true">
          <rect x="20" y="22" width="72" height="44" stroke={stroke} strokeWidth="1.2" />
          <path d="M14 22H98" stroke={stroke} strokeWidth="1.2" />
          <rect x="34" y="38" width="16" height="28" stroke={subtle} strokeWidth="1" />
          <rect x="60" y="38" width="18" height="16" stroke={subtle} strokeWidth="1" />
        </svg>
      );
    case 'gallery':
    case 'cup':
    default:
      return (
        <svg viewBox="0 0 100 80" fill="none" className="w-20 h-16" aria-hidden="true">
          <path d="M26 28H68V50C68 60.5 59.5 69 49 69H45C34.5 69 26 60.5 26 50V28Z" stroke={stroke} strokeWidth="1.2" />
          <path d="M68 35H75C78.9 35 82 38.1 82 42V44C82 47.9 78.9 51 75 51H68" stroke={stroke} strokeWidth="1.2" />
          <path d="M39 20C39 15 42 13 42 9" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M53 18C53 13 56 11 56 7" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M20 71H74" stroke={subtle} strokeWidth="1" />
        </svg>
      );
  }
}

/**
 * Luxury dark photographic frame.
 * Renders real local photos cleanly with lazy loading once supplied in /public/images/.
 * While real photography is pending, displays an intentional dark chiaroscuro plate
 * with zero broken image requests and an understated brand treatment.
 */
export function PhotoFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  motif = 'cup',
  priorityLabel,
  expectedPath,
  className = '',
  compact = false,
  eager = false,
  showExpandHint = false,
}: PhotoFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <div className={`group relative overflow-hidden bg-[#201A16] ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171513]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        {showExpandHint && (
          <span
            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-[#171513]/70 backdrop-blur-sm border border-[#E8DDCC]/20 text-[#E8DDCC] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            aria-hidden="true"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.7} />
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — ${caption}`}
      className={`group relative overflow-hidden dark-photo-plate border border-[#E8DDCC]/12 flex flex-col justify-between transition-colors duration-300 hover:border-[#BD8A55]/45 ${
        compact ? 'p-3.5' : 'p-5 sm:p-6'
      } ${aspectClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 dark-photo-grid opacity-80" aria-hidden="true" />

      {/* Fine muted-gold architectural corner ticks */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#BD8A55]/45" aria-hidden="true" />
      <span className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#BD8A55]/45" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#BD8A55]/45" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#BD8A55]/45" aria-hidden="true" />

      <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-medium text-[#9D8D78]">
        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
          <Camera className="w-3.5 h-3.5 shrink-0 text-[#BD8A55]/80" strokeWidth={1.6} aria-hidden="true" />
          <span className="truncate">{priorityLabel ?? 'Foto asli'}</span>
        </span>
        <span className="shrink-0 tracking-wide text-[#BD8A55]/90">
          {showExpandHint ? (
            <Maximize2 className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100 transition-opacity" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            'TOSKA KAHVE'
          )}
        </span>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center py-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        <MotifEngraving motif={motif} />
      </div>

      <div className="relative z-10 space-y-0.5">
        <p className={`text-[#E8DDCC]/90 leading-snug font-medium ${compact ? 'text-[11px]' : 'text-xs'}`}>
          {caption}
        </p>
        {expectedPath && !compact && (
          <p className="text-[11px] text-[#9D8D78] truncate">{expectedPath}</p>
        )}
      </div>
    </div>
  );
}
