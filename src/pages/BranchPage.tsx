import { ArrowLeft, ArrowRight, Clock, MapPin, MessageCircle, Phone, Star, ExternalLink } from 'lucide-react';
import { PhotoFrame } from '../components/PhotoFrame';
import type { Branch, Lang, RoutePath } from '../types';
import { getJakartaOpenStatus } from '../lib/time';
import { buildGeneralBranchMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

interface BranchPageProps {
  branch: Branch;
  otherBranch: Branch;
  lang: Lang;
  t: {
    common: {
      openNow: string;
      closedNow: string;
      reviews: string;
      getDirections: string;
      realPhotosNote: string;
      whatsappUnconfirmedNote: string;
    };
    nav: {
      whatsapp: string;
      reserve: string;
    };
    branchPage: {
      address: string;
      hours: string;
      phone: string;
      typicalSpend: string;
      rating: string;
      facilities: string;
      delivery: string;
      mapNote: string;
      backHome: string;
      switchOther: string;
    };
  };
  onNavigate: (route: RoutePath) => void;
}

export function BranchPage({ branch, otherBranch, lang, t, onNavigate }: BranchPageProps) {
  const status = getJakartaOpenStatus(
    branch.hours.openHour,
    branch.hours.closeHour,
    branch.hours.timezone
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C3B49F] hover:text-[#BD8A55] min-h-[40px] mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
        {t.branchPage.backHome}
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9D8D78]">
            <span>{branch.role[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#BD8A55] tabular-nums">
              <Clock className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
              {status.isOpen ? t.common.openNow : t.common.closedNow} ({status.currentTimeLabel})
            </span>
          </div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#E8DDCC]">
            Toska Kahve — {branch.name[lang]}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={branch.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_directions', { branch: branch.id, source: 'branch_page' })}
            className="min-h-[48px] px-5 rounded-md bg-[#BD8A55] text-[#171513] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#CF9B64] transition-colors whitespace-nowrap"
          >
            <MapPin className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            {t.common.getDirections}
          </a>
          <a
            href={buildWhatsAppUrl(branch.phoneRaw, buildGeneralBranchMessage(branch, lang))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_whatsapp', { branch: branch.id, source: 'branch_page' })}
            className="min-h-[48px] px-5 rounded-md border border-[#E8DDCC]/25 text-[#E8DDCC] text-sm font-medium inline-flex items-center gap-2 hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            {t.nav.whatsapp}
          </a>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7">
          <PhotoFrame
            alt={branch.photoSlots[0].label[lang]}
            caption={branch.photoSlots[0].label[lang]}
            priorityLabel={t.common.realPhotosNote}
            motif="building"
            aspectClass="aspect-[16/10] md:h-full"
            className="rounded-lg"
          />
        </div>
        <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-4">
          {branch.photoSlots.slice(1).map((slot, idx) => (
            <PhotoFrame
              key={slot.id}
              alt={slot.label[lang]}
              caption={slot.label[lang]}
              priorityLabel={t.common.realPhotosNote}
              motif={branch.id === 'bantul' && idx === 0 ? 'rooftop' : 'roaster'}
              aspectClass="aspect-[4/3]"
              compact
              className="rounded-lg"
            />
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border-t border-[#E8DDCC]/12 pt-6">
          <dl className="divide-y divide-[#E8DDCC]/10">
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="text-xs font-medium text-[#9D8D78]">{t.branchPage.address}</dt>
              <dd className="sm:col-span-2 text-sm text-[#E8DDCC] leading-relaxed">{branch.address}</dd>
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="text-xs font-medium text-[#9D8D78]">{t.branchPage.hours}</dt>
              <dd className="sm:col-span-2 text-sm text-[#E8DDCC] tabular-nums">{branch.hours.label[lang]}</dd>
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="text-xs font-medium text-[#9D8D78]">{t.branchPage.phone}</dt>
              <dd className="sm:col-span-2 text-sm text-[#E8DDCC]">
                <a
                  href={buildWhatsAppUrl(branch.phoneRaw, buildGeneralBranchMessage(branch, lang))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#BD8A55] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#BD8A55]" strokeWidth={1.7} aria-hidden="true" />
                  {branch.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="text-xs font-medium text-[#9D8D78]">{t.branchPage.typicalSpend}</dt>
              <dd className="sm:col-span-2 text-sm text-[#E8DDCC] tabular-nums">{branch.typicalSpend[lang]}</dd>
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="text-xs font-medium text-[#9D8D78]">{t.branchPage.rating}</dt>
              <dd className="sm:col-span-2 text-sm text-[#E8DDCC] inline-flex items-center gap-1.5 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#BD8A55] text-[#BD8A55]" aria-hidden="true" />
                <span className="font-semibold">{branch.googleRating.score}</span>
                <span className="text-[#C3B49F]">
                  ({lang === 'id' ? branch.googleRating.reviewsFormattedId : branch.googleRating.reviewsFormattedEn}{' '}
                  {t.common.reviews} · {branch.googleRating.asOf})
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[#E8DDCC]/12 rounded-lg bg-[#1E1A17] p-5">
            <h2 className="font-display text-xl font-medium text-[#E8DDCC]">
              {t.branchPage.facilities}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#E8DDCC]">
              {branch.facilities.map((fac) => (
                <li
                  key={fac.key}
                  className="flex items-start justify-between gap-2 pb-2 border-b border-[#E8DDCC]/10 last:border-0 last:pb-0"
                >
                  <span>{fac[lang]}</span>
                  {fac.confirmed && <span className="text-xs text-[#BD8A55] shrink-0">✓</span>}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#E8DDCC]/12 rounded-lg bg-[#1B1815] p-5">
            <h2 className="font-display text-xl font-medium text-[#E8DDCC]">
              {t.branchPage.delivery}
            </h2>
            <p className="mt-2 text-xs text-[#C3B49F] leading-relaxed">{branch.delivery.note[lang]}</p>
            <p className="mt-3 text-xs text-[#9D8D78] leading-relaxed">{t.branchPage.mapNote}</p>
            <a
              href={branch.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_directions', { branch: branch.id, source: 'branch_map_note' })}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#BD8A55] hover:underline min-h-[36px]"
            >
              Google Maps
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-[#E8DDCC]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate(otherBranch.slug)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#E8DDCC] hover:text-[#BD8A55] cursor-pointer min-h-[44px]"
        >
          <span>{t.branchPage.switchOther}: {otherBranch.name[lang]}</span>
          <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/reserve')}
          className="min-h-[44px] px-5 rounded-md border border-[#E8DDCC]/25 text-sm font-medium text-[#E8DDCC] hover:border-[#BD8A55] cursor-pointer self-start sm:self-auto"
        >
          {t.nav.reserve}
        </button>
      </div>
    </div>
  );
}
