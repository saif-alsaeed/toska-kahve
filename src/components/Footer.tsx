import { MapPin, ExternalLink, Instagram, MessageCircle } from 'lucide-react';
import type { Branch, Lang, RoutePath } from '../types';
import { trackEvent } from '../lib/analytics';

interface FooterProps {
  branches: Branch[];
  instagramUrl: string | null;
  lang: Lang;
  labels: {
    nav: {
      home: string;
      menu: string;
      roastery: string;
      bantul: string;
      wates: string;
      about: string;
      reserve: string;
      instagram: string;
    };
    footer: {
      tagline: string;
      pagesTitle: string;
    };
  };
  onNavigate: (route: RoutePath, hash?: string) => void;
  onToggleLang: (next: Lang) => void;
}

export function Footer({
  branches,
  instagramUrl,
  lang,
  labels,
  onNavigate,
  onToggleLang,
}: FooterProps) {
  const routes: Array<{ path: RoutePath; label: string }> = [
    { path: '/', label: labels.nav.home },
    { path: '/menu', label: labels.nav.menu },
    { path: '/roastery', label: labels.nav.roastery },
    { path: '/bantul', label: labels.nav.bantul },
    { path: '/wates', label: labels.nav.wates },
    { path: '/about', label: labels.nav.about },
    { path: '/reserve', label: labels.nav.reserve },
  ];

  return (
    <footer className="border-t border-[#E8DDCC]/12 bg-[#141210] pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.06em] text-[#E8DDCC] cursor-pointer hover:text-[#BD8A55] transition-colors"
            >
              TOSKA KAHVE
            </button>
            <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed max-w-xs">
              {labels.footer.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-[#1E1A17] border border-[#E8DDCC]/12 rounded-md">
                <button
                  type="button"
                  onClick={() => onToggleLang('id')}
                  className={`min-h-[34px] px-3 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'id'
                      ? 'bg-[#BD8A55] text-[#171513]'
                      : 'text-[#C3B49F] hover:text-[#E8DDCC]'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`min-h-[34px] px-3 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'en'
                      ? 'bg-[#BD8A55] text-[#171513]'
                      : 'text-[#C3B49F] hover:text-[#E8DDCC]'
                  }`}
                >
                  EN
                </button>
              </div>

              <a
                href={instagramUrl || 'https://www.instagram.com/toska_kahve/'}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3.5 inline-flex items-center gap-2 rounded-md border border-[#E8DDCC]/15 text-xs font-medium text-[#E8DDCC] hover:border-[#BD8A55] hover:text-[#BD8A55] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                {labels.nav.instagram}
              </a>
            </div>
          </div>

          {/* Branch addresses */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {branches.map((branch) => (
              <div key={branch.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(branch.slug)}
                  className="font-display text-lg font-semibold text-[#E8DDCC] hover:text-[#BD8A55] cursor-pointer transition-colors"
                >
                  {branch.name[lang]}
                </button>
                <p className="mt-2 text-xs text-[#C3B49F] leading-relaxed">
                  {branch.address}
                </p>
                <p className="mt-1.5 text-xs text-[#9D8D78] tabular-nums">
                  {branch.hours.label[lang]}
                </p>
                <div className="mt-3 flex flex-col gap-1.5 text-xs">
                  <a
                    href={`https://wa.me/${branch.phoneRaw}`} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E8DDCC] hover:text-[#BD8A55] tabular-nums min-h-[32px]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#BD8A55]/85" strokeWidth={1.6} aria-hidden="true" />
                    {branch.phoneDisplay}
                  </a>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('click_directions', { branch: branch.id, source: 'footer' })
                    }
                    className="inline-flex items-center gap-1.5 text-[#BD8A55] hover:underline min-h-[32px]"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    Google Maps
                    <ExternalLink className="w-3 h-3" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Site links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#9D8D78] tracking-wide">
              {labels.footer.pagesTitle}
            </h3>
            <ul className="mt-3 grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-1 text-sm">
              {routes.map((r) => (
                <li key={r.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(r.path)}
                    className="min-h-[34px] text-[#E8DDCC] hover:text-[#BD8A55] hover:underline cursor-pointer transition-colors"
                  >
                    {r.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E8DDCC]/10 text-xs text-[#9D8D78]">
          <span className="tabular-nums">© 2026 TOSKA KAHVE</span>
        </div>
      </div>
    </footer>
  );
}
