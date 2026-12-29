import { Coffee, MapPin, MessageCircle } from 'lucide-react';
import type { PickerIntent, RoutePath } from '../types';

interface StickyBottomBarProps {
  currentRoute: RoutePath;
  labels: {
    menu: string;
    directions: string;
    whatsapp: string;
  };
  onNavigate: (route: RoutePath) => void;
  onOpenBranchPicker: (intent: PickerIntent) => void;
}

export function StickyBottomBar({
  currentRoute,
  labels,
  onNavigate,
  onOpenBranchPicker,
}: StickyBottomBarProps) {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#171513]/95 backdrop-blur-md border-t border-[#E8DDCC]/12 pb-safe"
    >
      <div className="grid grid-cols-3 h-16 items-stretch">
        <button
          type="button"
          onClick={() => onNavigate('/menu')}
          className={`flex flex-col items-center justify-center gap-1 min-h-[48px] text-[11px] font-medium transition-colors cursor-pointer ${
            currentRoute === '/menu'
              ? 'text-[#BD8A55] font-semibold'
              : 'text-[#E8DDCC] active:bg-[#30251F]'
          }`}
        >
          <Coffee className="w-5 h-5" strokeWidth={currentRoute === '/menu' ? 2 : 1.6} aria-hidden="true" />
          <span className="whitespace-nowrap">{labels.menu}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenBranchPicker('directions')}
          className="flex flex-col items-center justify-center gap-1 min-h-[48px] text-[11px] font-medium text-[#E8DDCC] border-x border-[#E8DDCC]/10 active:bg-[#30251F] transition-colors cursor-pointer"
        >
          <MapPin className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          <span className="whitespace-nowrap">{labels.directions}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenBranchPicker('whatsapp')}
          className="flex flex-col items-center justify-center gap-1 min-h-[48px] text-[11px] font-semibold text-[#171513] bg-[#BD8A55] active:bg-[#CF9B64] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          <span className="whitespace-nowrap">{labels.whatsapp}</span>
        </button>
      </div>
    </nav>
  );
}
