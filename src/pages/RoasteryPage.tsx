import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { PhotoFrame } from '../components/PhotoFrame';
import { EDITORIAL_MEDIA } from '../data/media';
import type { Branch, Lang } from '../types';
import { buildBeansMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

interface BeanSlot {
  id: string;
  origin: string;
  process: string;
  roastLevel: string;
  brewMethod: string;
  weight: string;
  price: number | null;
  notes: { id: string; en: string };
}

interface RoasteryPageProps {
  lang: Lang;
  bantul: Branch;
  note: { id: string; en: string };
  slots: BeanSlot[];
  t: {
    common: {
      realPhotosNote: string;
      priceTodo: string;
      whatsappUnconfirmedNote: string;
    };
    roasteryPage: {
      title: string;
      subtitle: string;
      beansTitle: string;
      filterBrewLabel: string;
      allBrew: string;
      wholesaleTitle: string;
      wholesaleBody: string;
      wholesaleCta: string;
    };
  };
}

export function RoasteryPage({ lang, bantul, note, slots, t }: RoasteryPageProps) {
  const [brewFilter, setBrewFilter] = useState<string>('all');
  const brewOptions = ['all', 'Filter', 'Espresso / House Blend', 'Omni / All-purpose'];
  const visibleSlots =
    brewFilter === 'all' ? slots : slots.filter((s) => s.brewMethod === brewFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55] mb-2">
            {bantul.name[lang]}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#E8DDCC]">
            {t.roasteryPage.title}
          </h1>
          <p className="mt-4 text-base text-[#C3B49F] leading-relaxed">
            {t.roasteryPage.subtitle}
          </p>
          <p className="mt-3 text-xs text-[#9D8D78] leading-relaxed">{note[lang]}</p>
          <div className="mt-7">
            <a
              href={buildWhatsAppUrl(bantul.phoneRaw, buildBeansMessage(bantul, lang, 'retail'))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_beans', { source: 'roastery_hero', topic: 'retail' })}
              className="min-h-[48px] px-6 rounded-md bg-[#BD8A55] text-[#171513] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#CF9B64] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              {t.roasteryPage.wholesaleCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <PhotoFrame
            src={EDITORIAL_MEDIA.roaster.src}
            alt={EDITORIAL_MEDIA.roaster.alt[lang]}
            caption={EDITORIAL_MEDIA.roaster.caption[lang]}
            expectedPath={EDITORIAL_MEDIA.roaster.expectedPath}
            priorityLabel={t.common.realPhotosNote}
            motif="roaster"
            aspectClass="aspect-[4/3] lg:h-full lg:min-h-[320px]"
            className="rounded-lg"
          />
        </div>
      </div>

      <section className="mt-16 pt-12 border-t border-[#E8DDCC]/12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl font-medium text-[#E8DDCC]">
            {t.roasteryPage.beansTitle}
          </h2>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {brewOptions.map((opt) => {
              const active = brewFilter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBrewFilter(opt)}
                  className={`min-h-[40px] px-3.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#BD8A55] text-[#171513] border-[#BD8A55] font-semibold'
                      : 'border-[#E8DDCC]/15 text-[#C3B49F] hover:text-[#E8DDCC]'
                  }`}
                >
                  {opt === 'all' ? t.roasteryPage.allBrew : opt}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleSlots.map((slot) => (
            <article
              key={slot.id}
              className="border border-dashed border-[#E8DDCC]/20 rounded-lg bg-[#1E1A17] p-6 flex flex-col"
            >
              <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#BD8A55]">
                {lang === 'id' ? 'Metode seduh' : 'Brew method'}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#E8DDCC]">
                {slot.brewMethod}
              </h3>
              <p className="mt-4 border-t border-[#E8DDCC]/10 pt-4 flex-1 text-sm leading-relaxed text-[#C3B49F]">
                {lang === 'id'
                  ? 'Hubungi tim kami untuk mengetahui pilihan biji kopi dan ketersediaan terbaru.'
                  : 'Contact our team for the latest bean selection and availability.'}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 border border-[#E8DDCC]/15 rounded-lg bg-[#1E1A17] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#E8DDCC]">
            {t.roasteryPage.wholesaleTitle}
          </h2>
          <p className="mt-2 text-sm text-[#C3B49F] leading-relaxed">
            {t.roasteryPage.wholesaleBody}
          </p>
        </div>
        <a
          href={buildWhatsAppUrl(bantul.phoneRaw, buildBeansMessage(bantul, lang, 'wholesale'))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('click_beans', { source: 'roastery_wholesale', topic: 'wholesale' })}
          className="min-h-[48px] px-6 rounded-md bg-[#BD8A55] text-[#171513] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#CF9B64] transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          {t.roasteryPage.wholesaleCta}
        </a>
      </section>
    </div>
  );
}
