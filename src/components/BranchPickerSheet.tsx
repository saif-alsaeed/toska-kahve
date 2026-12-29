import { MapPin, MessageCircle, X, ExternalLink, Clock } from 'lucide-react';
import type { Branch, Lang, PickerIntent } from '../types';
import { getJakartaOpenStatus } from '../lib/time';
import { buildGeneralBranchMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

interface BranchPickerSheetProps {
  open: boolean;
  intent: PickerIntent;
  branches: Branch[];
  lang: Lang;
  labels: {
    chooseBranchTitle: string;
    chooseBranchSubtitle: string;
    openNow: string;
    closedNow: string;
    whatsappUnconfirmedNote: string;
    close: string;
    getDirections: string;
    whatsapp: string;
  };
  onClose: () => void;
}

export function BranchPickerSheet({
  open,
  intent,
  branches,
  lang,
  labels,
  onClose,
}: BranchPickerSheetProps) {
  if (!open) return null;

  const isDirections = intent === 'directions';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F0D0C]/80 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="branch-picker-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        aria-label={labels.close}
      />

      <div className="relative w-full sm:max-w-lg rounded-t-2xl sm:rounded-xl bg-[#1E1A17] border border-[#E8DDCC]/15 shadow-2xl overflow-hidden pb-safe animate-fade-settle">
        <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[#E8DDCC]/25" />
        </div>

        <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 border-b border-[#E8DDCC]/10">
          <div>
            <h2 id="branch-picker-title" className="font-display text-2xl font-semibold text-[#E8DDCC]">
              {labels.chooseBranchTitle}
            </h2>
            <p className="mt-1 text-sm text-[#C3B49F]">{labels.chooseBranchSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#9D8D78] hover:text-[#E8DDCC] cursor-pointer"
            aria-label={labels.close}
          >
            <X className="w-5 h-5" strokeWidth={1.7} />
          </button>
        </div>

        <div className="divide-y divide-[#E8DDCC]/10">
          {branches.map((branch) => {
            const status = getJakartaOpenStatus(
              branch.hours.openHour,
              branch.hours.closeHour,
              branch.hours.timezone
            );
            const href = isDirections
              ? branch.mapsUrl
              : buildWhatsAppUrl(branch.phoneRaw, buildGeneralBranchMessage(branch, lang));

            return (
              <a
                key={branch.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent(isDirections ? 'click_directions' : 'click_whatsapp', {
                    branch: branch.id,
                    source: 'branch_picker',
                  });
                  onClose();
                }}
                className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#30251F]/65 transition-colors min-h-[80px]"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-display text-lg font-semibold text-[#E8DDCC]">
                      {branch.name[lang]}
                    </span>
                    <span className="text-xs text-[#9D8D78]" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#BD8A55]">
                      <Clock className="w-3 h-3" strokeWidth={1.8} aria-hidden="true" />
                      {status.isOpen ? labels.openNow : labels.closedNow}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#C3B49F] leading-relaxed">
                    {branch.address}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9D8D78] tabular-nums">
                    {isDirections ? branch.hours.label[lang] : branch.phoneDisplay}
                  </p>
                </div>

                <span className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-md bg-[#BD8A55] text-[#171513] text-xs font-semibold whitespace-nowrap">
                  {isDirections ? (
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <ExternalLink className="w-3 h-3 opacity-80" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>

      </div>
    </div>
  );
}
