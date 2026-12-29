import { useState, useMemo } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import { PhotoFrame, type PhotoMotif } from '../components/PhotoFrame';
import { GalleryLightbox } from '../components/GalleryLightbox';
import {
  COMMUNITY_MEDIA_SLOTS,
  EDITORIAL_MEDIA,
  GALLERY_MEDIA,
} from '../data/media';
import type { Branch, Lang, MenuItem, PickerIntent, RoutePath } from '../types';
import { getJakartaOpenStatus } from '../lib/time';
import { buildGeneralBranchMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

interface RoastStep {
  id: string;
  title: { id: string; en: string };
  body: { id: string; en: string };
  photoCaption: { id: string; en: string };
}

interface HomePageProps {
  lang: Lang;
  instagramUrl: string | null;
  t: {
    common: {
      openNow: string;
      closedNow: string;
      hoursShort: string;
      typicalSpend: string;
      reviews: string;
      viewBranch: string;
      getDirections: string;
      priceTodo: string;
      bestSeller: string;
      realPhotosNote: string;
      expandPhoto: string;
      previous: string;
      next: string;
      close: string;
    };
    nav: {
      whatsapp: string;
      reserve: string;
    };
    home: {
      heroEyebrow: string;
      heroHeadline: string;
      heroSub: string;
      heroConfirmNote: string;
      heroCtaPrimary: string;
      heroCtaSecondary: string;
      heroPhotoCaption: string;
      proof: {
        bantulLabel: string;
        watesLabel: string;
        hoursLabel: string;
        sinceLabel: string;
        sinceSub: string;
      };
      storyTitle: string;
      storyLead: string;
      storyBody: string;
      storyCta: string;
      storyRoasteryCta: string;
      bestSellersTitle: string;
      bestSellersSub: string;
      bestSellersCta: string;
      dessertPendingNote: string;
      galleryTitle: string;
      gallerySub: string;
      roasteryTitle: string;
      roasterySub: string;
      roasteryCta: string;
      communityTitle: string;
      communitySub: string;
      communityCta: string;
      communityShareHint: string;
      contactTitle: string;
      contactSub: string;
      faqTitle: string;
      faqItems: Array<{ q: string; a: string }>;
    };
  };
  branches: Branch[];
  categories: Array<{ id: string; label: { id: string; en: string } }>;
  menuItems: MenuItem[];
  roastSteps: RoastStep[];
  onNavigate: (route: RoutePath, hash?: string) => void;
  onToggleLang: (next: Lang) => void;
  onOpenBranchPicker: (intent: PickerIntent) => void;
  onQuickAddMenuItem: (item: MenuItem) => void;
}

const ITEM_MOTIFS: Record<string, PhotoMotif> = {
  'es-kopi-toska': 'cup',
  'es-kopi-kokap': 'cup',
  'salted-butterscotch': 'cup',
  'filter-coffee': 'roaster',
  matcha: 'cup',
  'chicken-katsu-curry': 'plate',
};

export function HomePage({
  lang,
  instagramUrl,
  t,
  branches,
  categories,
  menuItems,
  roastSteps,
  onNavigate,
  onToggleLang,
  onOpenBranchPicker,
  onQuickAddMenuItem,
}: HomePageProps) {
  const [menuFilter, setMenuFilter] = useState<string>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const bantul = branches[0];
  const wates = branches[1];

  const visibleMenu = useMemo(() => {
    if (menuFilter === 'all') return menuItems;
    return menuItems.filter((item) => {
      const tags = item.filterTags ?? [item.category];
      return tags.includes(menuFilter);
    });
  }, [menuFilter, menuItems]);

  const officialMenuUrl = 'https://drive.google.com/drive/folders/1gTrv1N1O2vKR8Xg28JbuBh92d4GrBNIm';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#171513] text-[#E8DDCC]">
      {/* 1. Cinematic Hero */}
      <section className="hero-dark-vignette border-b border-[#E8DDCC]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-10 sm:pb-20">
          <div className="hidden md:flex items-center justify-between mb-10 text-xs text-[#9D8D78]">
            <span>{t.home.heroEyebrow}</span>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleLang('id')}
                className={`cursor-pointer py-1 transition-colors ${
                  lang === 'id' ? 'font-semibold text-[#BD8A55]' : 'hover:text-[#E8DDCC]'
                }`}
              >
                ID
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`cursor-pointer py-1 transition-colors ${
                  lang === 'en' ? 'font-semibold text-[#BD8A55]' : 'hover:text-[#E8DDCC]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center animate-fade-settle">
              <p className="md:hidden text-xs text-[#9D8D78] mb-4">{t.home.heroEyebrow}</p>
              <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#E8DDCC]">
                {t.home.heroHeadline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#C3B49F] leading-relaxed max-w-xl">
                {t.home.heroSub}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('view_menu', { source: 'hero' });
                    window.open(officialMenuUrl, '_blank', 'noopener,noreferrer');
                  }}
                  className="min-h-[50px] px-7 py-3 rounded-md bg-[#BD8A55] text-[#171513] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#CF9B64] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.home.heroCtaPrimary}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('story')}
                  className="min-h-[50px] px-7 py-3 rounded-md border border-[#E8DDCC]/25 text-[#E8DDCC] text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.home.heroCtaSecondary}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotoFrame
                src={EDITORIAL_MEDIA.hero.src}
                alt={EDITORIAL_MEDIA.hero.alt[lang]}
                caption={t.home.heroPhotoCaption}
                expectedPath={EDITORIAL_MEDIA.hero.expectedPath}
                priorityLabel={t.common.realPhotosNote}
                motif="hero"
                eager
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Proof Strip (verified ratings & hours) */}
      <section className="border-b border-[#E8DDCC]/10 bg-[#1E1A17]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E8DDCC]/10">
            <div className="py-6 pr-4 lg:px-6 lg:first:pl-0">
              <div className="flex items-center gap-1.5 font-display text-3xl font-semibold text-[#E8DDCC] tabular-nums">
                <Star className="w-4 h-4 fill-[#BD8A55] text-[#BD8A55]" aria-hidden="true" />
                <span>{bantul.googleRating.score}</span>
              </div>
              <p className="mt-1 text-xs text-[#C3B49F] tabular-nums">
                {lang === 'id' ? bantul.googleRating.reviewsFormattedId : bantul.googleRating.reviewsFormattedEn} {t.common.reviews}
              </p>
              <p className="mt-0.5 text-[11px] text-[#9D8D78]">{t.home.proof.bantulLabel}</p>
            </div>

            <div className="py-6 pl-4 lg:px-6 border-l border-[#E8DDCC]/10 lg:border-l-0">
              <div className="flex items-center gap-1.5 font-display text-3xl font-semibold text-[#E8DDCC] tabular-nums">
                <Star className="w-4 h-4 fill-[#BD8A55] text-[#BD8A55]" aria-hidden="true" />
                <span>{wates.googleRating.score}</span>
              </div>
              <p className="mt-1 text-xs text-[#C3B49F] tabular-nums">
                {lang === 'id' ? wates.googleRating.reviewsFormattedId : wates.googleRating.reviewsFormattedEn} {t.common.reviews}
              </p>
              <p className="mt-0.5 text-[11px] text-[#9D8D78]">{t.home.proof.watesLabel}</p>
            </div>

            <div className="py-6 pr-4 lg:px-6">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#E8DDCC] tabular-nums">
                08:00–24:00
              </div>
              <p className="mt-1 text-xs text-[#C3B49F]">{t.home.proof.hoursLabel}</p>
              <p className="mt-0.5 text-[11px] text-[#9D8D78] tabular-nums">{t.common.typicalSpend}</p>
            </div>

            <div className="py-6 pl-4 lg:px-6 lg:pr-0 border-l border-[#E8DDCC]/10 lg:border-l-0">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#E8DDCC] tabular-nums">
                {t.home.proof.sinceLabel}
              </div>
              <p className="mt-1 text-xs text-[#C3B49F]">{t.home.proof.sinceSub}</p>
              <p className="mt-0.5 text-[11px] text-[#9D8D78]">Bantul &amp; Wates</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story / About Section */}
      <section id="story" className="scroll-mt-20 border-b border-[#E8DDCC]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <PhotoFrame
                src={EDITORIAL_MEDIA.story.src}
                alt={EDITORIAL_MEDIA.story.alt[lang]}
                caption={EDITORIAL_MEDIA.story.caption[lang]}
                expectedPath={EDITORIAL_MEDIA.story.expectedPath}
                priorityLabel={t.common.realPhotosNote}
                motif="roaster"
                aspectClass="aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                className="rounded-lg"
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">
                01. {t.home.storyTitle}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#E8DDCC]">
                {t.home.storyLead}
              </h2>
              <p className="mt-6 text-base text-[#C3B49F] leading-relaxed max-w-2xl">
                {t.home.storyBody}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#E8DDCC]/12">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#E8DDCC]">
                    {bantul.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#C3B49F] leading-relaxed">
                    {lang === 'id'
                      ? 'Roastery di tempat, area rooftop, dan Wi-Fi untuk kunjungan santai atau kelompok.'
                      : 'On-site roastery, rooftop seating, and Wi-Fi for quiet focus or group gatherings.'}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#E8DDCC]">
                    {wates.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#C3B49F] leading-relaxed">
                    {lang === 'id'
                      ? 'Kedai kopi di Kulon Progo dengan Wi-Fi dan jam buka panjang hingga tengah malam.'
                      : 'Welcoming Kulon Progo coffee shop with Wi-Fi and daily hours until midnight.'}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 font-medium text-[#BD8A55] hover:text-[#CF9B64] cursor-pointer min-h-[44px]"
                >
                  {t.home.storyCta}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('click_beans', { source: 'home_story' });
                    onNavigate('/roastery');
                  }}
                  className="inline-flex items-center gap-2 font-medium text-[#E8DDCC] hover:text-[#BD8A55] cursor-pointer min-h-[44px]"
                >
                  {t.home.storyRoasteryCta}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Menu Showcase */}
      <section id="menu" className="scroll-mt-20 border-b border-[#E8DDCC]/10 bg-[#1B1815]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">
                02. {t.home.bestSellersTitle}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#E8DDCC]">
                {t.home.bestSellersTitle}
              </h2>
              <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">
                {t.home.bestSellersSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                trackEvent('view_menu', { source: 'home_menu_section' });
                onNavigate('/menu');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#BD8A55] hover:text-[#CF9B64] cursor-pointer min-h-[44px] self-start md:self-auto whitespace-nowrap"
            >
              {t.home.bestSellersCta}
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          {/* Category filter bar */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-8"
          >
            {categories.map((cat) => {
              const active = menuFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setMenuFilter(cat.id)}
                  className={`min-h-[44px] px-4 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#BD8A55] text-[#171513] border-[#BD8A55] font-semibold'
                      : 'bg-transparent text-[#C3B49F] border-[#E8DDCC]/15 hover:border-[#BD8A55]/50 hover:text-[#E8DDCC]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleMenu.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border border-[#E8DDCC]/12 rounded-lg overflow-hidden bg-[#1E1A17] hover:border-[#BD8A55]/45 transition-colors duration-300"
              >
                <PhotoFrame
                  src={item.photo}
                  alt={item.name}
                  caption={item.photoCaption[lang]}
                  priorityLabel={t.common.realPhotosNote}
                  motif={ITEM_MOTIFS[item.id] ?? 'cup'}
                  aspectClass="aspect-[4/3]"
                  compact
                  className="border-0 border-b border-[#E8DDCC]/10"
                />
                <div className="p-5 flex flex-1 flex-col">
                  <div className="text-[11px] text-[#9D8D78] flex items-center gap-1.5">
                    <span className="text-[#BD8A55] font-medium">{t.common.bestSeller}</span>
                    <span aria-hidden="true">·</span>
                    <span>Bantul &amp; Wates</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#E8DDCC]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#C3B49F] leading-relaxed flex-1">
                    {item.description[lang]}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E8DDCC]/10 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#9D8D78] tabular-nums">
                      {item.priceDineIn
                        ? `Rp ${item.priceDineIn.toLocaleString('id-ID')}`
                        : t.common.priceTodo}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAddMenuItem(item)}
                      className="min-h-[40px] px-3.5 text-xs font-medium text-[#BD8A55] hover:bg-[#30251F] rounded transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.home.heroCtaPrimary}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {menuFilter === 'desserts' && (
            <p className="mt-6 text-xs text-[#9D8D78] leading-relaxed">
    
            </p>
          )}
        </div>
      </section>

      {/* 4. Gallery Section with click-to-expand Lightbox */}
      <section id="gallery" className="scroll-mt-20 border-b border-[#E8DDCC]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">
              03. {t.home.galleryTitle}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#E8DDCC]">
              {t.home.galleryTitle}
            </h2>
            <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">
              {t.home.gallerySub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {GALLERY_MEDIA.map((media, idx) => (
              <button
                key={media.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`text-left rounded-lg overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BD8A55] ${
                  idx === 0 ? 'md:col-span-2' : ''
                }`}
                aria-label={`${t.common.expandPhoto}: ${media.caption[lang]}`}
              >
                <PhotoFrame
                  src={media.src}
                  alt={media.alt[lang]}
                  caption={media.caption[lang]}
                  expectedPath={media.expectedPath}
                  priorityLabel={media.branchTag ?? t.common.realPhotosNote}
                  motif={media.motif}
                  aspectClass={idx === 0 ? 'aspect-[16/10]' : idx === 1 ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'}
                  showExpandHint
                  className="rounded-lg h-full"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Roastery 3-step editorial band */}
      <section className="border-b border-[#E8DDCC]/10 bg-[#1B1815]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#E8DDCC]">
                {t.home.roasteryTitle}
              </h2>
              <p className="mt-2 text-sm text-[#C3B49F]">{t.home.roasterySub}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                trackEvent('click_beans', { source: 'home_roastery' });
                onNavigate('/roastery');
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#BD8A55] hover:text-[#CF9B64] cursor-pointer min-h-[44px] self-start sm:self-auto whitespace-nowrap"
            >
              {t.home.roasteryCta}
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roastSteps.map((step, index) => (
              <div key={step.id} className="flex flex-col">
                <PhotoFrame
                  alt={step.photoCaption[lang]}
                  caption={step.photoCaption[lang]}
                  priorityLabel={t.common.realPhotosNote}
                  motif={index === 0 ? 'roaster' : 'cup'}
                  aspectClass="aspect-[4/3]"
                  compact
                  className="rounded-lg"
                />
                <h3 className="mt-4 font-display text-xl font-medium text-[#E8DDCC]">
                  {step.title[lang]}
                </h3>
                <p className="mt-1.5 text-sm text-[#C3B49F] leading-relaxed">
                  {step.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Community & Instagram Section (zero fake posts or numbers) */}
      <section id="community" className="scroll-mt-20 border-b border-[#E8DDCC]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">
                04. {t.home.communityTitle}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#E8DDCC]">
                {t.home.communityTitle}
              </h2>
              <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">
                {t.home.communitySub}
              </p>
            </div>

            <a
                href={instagramUrl || 'https://www.instagram.com/toska_kahve/'}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 rounded-md border border-[#BD8A55] text-[#BD8A55] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#BD8A55] hover:text-[#171513] transition-colors whitespace-nowrap self-start md:self-auto"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.7} aria-hidden="true" />
                {t.home.communityCta}
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {COMMUNITY_MEDIA_SLOTS.map((slot) => (
              <PhotoFrame
                key={slot.id}
                src={slot.src}
                alt={slot.alt[lang]}
                caption={slot.caption[lang]}
                priorityLabel="Instagram"
                motif={slot.motif}
                aspectClass="aspect-square"
                compact
                className="rounded-lg"
              />
            ))}
          </div>

          <p className="mt-6 text-xs text-[#9D8D78]">{t.home.communityShareHint}</p>
        </div>
      </section>

      {/* 6. Location & Contact */}
      <section id="contact" className="scroll-mt-20 border-b border-[#E8DDCC]/10 bg-[#1B1815]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">
              05. {t.home.contactTitle}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#E8DDCC]">
              {t.home.contactTitle}
            </h2>
            <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">
              {t.home.contactSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {branches.map((branch) => {
              const status = getJakartaOpenStatus(
                branch.hours.openHour,
                branch.hours.closeHour,
                branch.hours.timezone
              );
              return (
                <article
                  key={branch.id}
                  className="flex flex-col border border-[#E8DDCC]/12 rounded-lg bg-[#1E1A17] p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9D8D78]">
                    <span>{branch.role[lang]}</span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#BD8A55] tabular-nums">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                      {status.isOpen ? t.common.openNow : t.common.closedNow}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-3xl font-medium text-[#E8DDCC]">
                    {branch.name[lang]}
                  </h3>

                  <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">
                    {branch.address}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9D8D78] tabular-nums">
                    <span>{branch.hours.label[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <a href={buildWhatsAppUrl(branch.phoneRaw, buildGeneralBranchMessage(branch, lang))} target="_blank" rel="noopener noreferrer" className="hover:text-[#BD8A55] transition-colors">{branch.phoneDisplay}</a>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('click_directions', { branch: branch.id, source: 'home_contact' })
                      }
                      className="flex-1 min-w-[140px] min-h-[46px] px-4 rounded-md bg-[#BD8A55] text-[#171513] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#CF9B64] transition-colors whitespace-nowrap"
                    >
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                      {t.common.getDirections}
                    </a>
                    <a
                      href={buildWhatsAppUrl(branch.phoneRaw, buildGeneralBranchMessage(branch, lang))}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('click_whatsapp', { branch: branch.id, source: 'home_contact' })
                      }
                      className="flex-1 min-w-[140px] min-h-[46px] px-4 rounded-md border border-[#E8DDCC]/25 text-[#E8DDCC] text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                      {t.nav.whatsapp}
                    </a>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E8DDCC]/10 flex items-center justify-between gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate(branch.slug)}
                      className="font-medium text-[#BD8A55] hover:underline inline-flex items-center gap-1.5 cursor-pointer min-h-[36px]"
                    >
                      <span>{t.common.viewBranch}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/reserve')}
                      className="text-[#C3B49F] hover:text-[#E8DDCC] cursor-pointer min-h-[36px]"
                    >
                      {t.nav.reserve}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#E8DDCC] mb-8">
            {t.home.faqTitle}
          </h2>
          <div className="divide-y divide-[#E8DDCC]/12 border-y border-[#E8DDCC]/12">
            {t.home.faqItems.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    aria-expanded={expanded}
                    className="flex w-full items-center justify-between gap-4 py-5 min-h-[56px] text-left cursor-pointer hover:text-[#BD8A55] transition-colors"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#E8DDCC]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#BD8A55] transition-transform duration-200 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <p className="pb-5 pr-8 text-sm text-[#C3B49F] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={GALLERY_MEDIA}
        activeIndex={lightboxIdx}
        lang={lang}
        labels={{
          close: t.common.close,
          previous: t.common.previous,
          next: t.common.next,
          realPhotosNote: t.common.realPhotosNote,
        }}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
