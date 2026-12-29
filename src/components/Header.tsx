import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang, RoutePath } from '../types';

interface HeaderProps {
  currentRoute: RoutePath;
  lang: Lang;
  labels: {
    home: string;
    story: string;
    menu: string;
    gallery: string;
    community: string;
    contact: string;
    roastery: string;
    bantul: string;
    wates: string;
    about: string;
    reserve: string;
    openMenu: string;
    closeMenu: string;
  };
  onNavigate: (route: RoutePath, hash?: string) => void;
  onToggleLang: (next: Lang) => void;
}

export function Header({
  currentRoute,
  lang,
  labels,
  onNavigate,
  onToggleLang,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [currentRoute]);

  const desktopLinks: Array<{ label: string; route: RoutePath; hash?: string }> = [
    { label: labels.story, route: '/', hash: 'story' },
    { label: labels.menu, route: '/menu' },
    { label: labels.gallery, route: '/', hash: 'gallery' },
    { label: labels.community, route: '/', hash: 'community' },
    { label: labels.contact, route: '/', hash: 'contact' },
  ];

  const mobileLinks: Array<{ label: string; route: RoutePath; hash?: string }> = [
    { label: labels.home, route: '/' },
    { label: labels.story, route: '/about' },
    { label: labels.menu, route: '/menu' },
    { label: labels.roastery, route: '/roastery' },
    { label: labels.bantul, route: '/bantul' },
    { label: labels.wates, route: '/wates' },
    { label: labels.gallery, route: '/', hash: 'gallery' },
    { label: labels.community, route: '/', hash: 'community' },
    { label: labels.contact, route: '/', hash: 'contact' },
  ];

  const handleLink = (route: RoutePath, hash?: string) => {
    setDrawerOpen(false);
    onNavigate(route, hash);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 md:h-[74px] bg-[#171513]/90 backdrop-blur-md border-b border-[#E8DDCC]/10">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line luxury wordmark */}
          <button
            type="button"
            onClick={() => handleLink('/')}
            className="font-display text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#E8DDCC] whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer hover:text-[#BD8A55] transition-colors"
          >
            <img src="/images/logo.webp" alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-[#BD8A55]/35" />
            <span className="ml-2">TOSKA <span className="text-[#BD8A55]">KAHVE</span></span>
          </button>

          {/* Zone 2: Desktop 5 concise nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-medium tracking-[0.02em] text-[#C3B49F]"
          >
            {desktopLinks.map((item) => {
              const isRouteActive = !item.hash && currentRoute === item.route;
              return (
                <button
                  key={`${item.route}-${item.hash ?? 'page'}`}
                  type="button"
                  onClick={() => handleLink(item.route, item.hash)}
                  className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#E8DDCC] ${
                    isRouteActive ? 'text-[#E8DDCC]' : ''
                  }`}
                  aria-current={isRouteActive ? 'page' : undefined}
                >
                  {item.label}
                  {isRouteActive && (
                    <span
                      className="absolute bottom-0.5 left-0 right-0 h-[1px] bg-[#BD8A55]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Desktop single primary CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleLink('/reserve')}
              className="min-h-[42px] px-5 py-2 text-[13px] font-semibold bg-[#BD8A55] text-[#171513] rounded-md hover:bg-[#CF9B64] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {labels.reserve}
            </button>
          </div>

          {/* Mobile compact controls */}
          <div className="flex md:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLang(lang === 'id' ? 'en' : 'id')}
              className="min-h-[44px] min-w-[44px] px-2.5 text-xs font-semibold text-[#C3B49F] hover:text-[#E8DDCC] cursor-pointer whitespace-nowrap"
              aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              {lang === 'id' ? 'EN' : 'ID'}
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#E8DDCC] cursor-pointer"
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? labels.closeMenu : labels.openMenu}
            >
              {drawerOpen ? <X className="w-5 h-5" strokeWidth={1.7} /> : <Menu className="w-5 h-5" strokeWidth={1.7} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-[#0F0D0C]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="absolute inset-x-0 top-0 bg-[#1E1A17] border-b border-[#E8DDCC]/12 shadow-2xl max-h-[88vh] overflow-y-auto">
            <div className="flex h-14 items-center justify-between px-4 border-b border-[#E8DDCC]/10">
              <button
                type="button"
                onClick={() => handleLink('/')}
                className="font-display text-xl font-semibold tracking-[0.06em] text-[#E8DDCC] min-h-[44px] flex items-center"
              >
                <img src="/images/logo.webp" alt="" className="h-8 w-8 rounded-full object-cover ring-1 ring-[#BD8A55]/35" />
                <span className="ml-2">TOSKA <span className="text-[#BD8A55]">KAHVE</span></span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#E8DDCC]"
                aria-label={labels.closeMenu}
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>
            <nav className="flex flex-col px-4 py-2 divide-y divide-[#E8DDCC]/8">
              {mobileLinks.map((item) => {
                const active = !item.hash && currentRoute === item.route;
                return (
                  <button
                    key={`m-${item.route}-${item.hash ?? 'page'}`}
                    type="button"
                    onClick={() => handleLink(item.route, item.hash)}
                    className={`min-h-[48px] text-left text-sm flex items-center justify-between ${
                      active ? 'font-semibold text-[#BD8A55]' : 'text-[#E8DDCC]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 pb-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleLink('/reserve')}
                  className="flex-1 min-h-[48px] bg-[#BD8A55] text-[#171513] text-sm font-semibold rounded-md hover:bg-[#CF9B64]"
                >
                  {labels.reserve}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onToggleLang(lang === 'id' ? 'en' : 'id');
                    setDrawerOpen(false);
                  }}
                  className="min-h-[48px] px-4 border border-[#E8DDCC]/20 text-sm font-medium text-[#E8DDCC] rounded-md"
                >
                  {lang === 'id' ? 'English' : 'Bahasa'}
                </button>
              </div>
            </nav>
          </div>
          <button
            type="button"
            className="h-full w-full cursor-default"
            onClick={() => setDrawerOpen(false)}
            aria-label={labels.closeMenu}
          />
        </div>
      )}
    </>
  );
}
