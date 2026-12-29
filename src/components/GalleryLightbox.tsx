import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaAsset } from '../data/media';
import type { Lang } from '../types';
import { PhotoFrame } from './PhotoFrame';

interface GalleryLightboxProps {
  items: MediaAsset[];
  activeIndex: number | null;
  lang: Lang;
  labels: {
    close: string;
    previous: string;
    next: string;
    realPhotosNote: string;
  };
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  lang,
  labels,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0D0C]/92 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt[lang]}
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        aria-label={labels.close}
      />

      <div className="relative z-10 w-full max-w-4xl flex flex-col gap-4 animate-fade-settle">
        <div className="flex items-center justify-between gap-4 text-xs text-[#C3B49F]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="tabular-nums text-[#BD8A55]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            {current.branchTag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{current.branchTag}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-full border border-[#E8DDCC]/20 text-[#E8DDCC] hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors cursor-pointer"
            aria-label={labels.close}
          >
            <X className="w-5 h-5" strokeWidth={1.7} />
          </button>
        </div>

        <PhotoFrame
          src={current.src}
          alt={current.alt[lang]}
          caption={current.caption[lang]}
          priorityLabel={labels.realPhotosNote}
          expectedPath={current.expectedPath}
          motif={current.motif}
          aspectClass="aspect-[16/10]"
          className="rounded-lg shadow-2xl"
        />

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-xl sm:text-2xl text-[#E8DDCC] leading-tight">
              {current.caption[lang]}
            </p>
            <p className="mt-1 text-xs text-[#9D8D78]">
              {current.alt[lang]} · {current.expectedPath}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-[#E8DDCC]/20 text-[#E8DDCC] hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors cursor-pointer"
              aria-label={labels.previous}
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-[#E8DDCC]/20 text-[#E8DDCC] hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors cursor-pointer"
              aria-label={labels.next}
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
