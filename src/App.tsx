/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { getBranches, getBrandMeta, getMenuData, getBeansData } from './services/catalogService';
import idDict from './i18n/id.json';
import enDict from './i18n/en.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StickyBottomBar } from './components/StickyBottomBar';
import { BranchPickerSheet } from './components/BranchPickerSheet';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { RoasteryPage } from './pages/RoasteryPage';
import { BranchPage } from './pages/BranchPage';
import { AboutPage } from './pages/AboutPage';
import { ReservePage } from './pages/ReservePage';
import { trackEvent } from './lib/analytics';
import type {
  BagEntry,
  BranchId,
  Lang,
  MenuItem,
  PickerIntent,
  RoutePath,
} from './types';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/menu',
  '/roastery',
  '/bantul',
  '/wates',
  '/about',
  '/reserve',
];

function parseLocation(pathname: string): { lang: Lang; route: RoutePath } {
  let clean = pathname.replace(/\/+$/, '') || '/';
  let lang: Lang = 'id';
  if (clean === '/en') {
    lang = 'en';
    clean = '/';
  } else if (clean.startsWith('/en/')) {
    lang = 'en';
    clean = clean.slice(3) || '/';
  }
  const route = VALID_ROUTES.includes(clean as RoutePath) ? (clean as RoutePath) : '/';
  return { lang, route };
}

function buildUrlPath(route: RoutePath, lang: Lang): string {
  if (lang === 'en') {
    return route === '/' ? '/en/' : `/en${route}`;
  }
  return route;
}

export default function App() {
  const initial =
    typeof window !== 'undefined'
      ? parseLocation(window.location.pathname)
      : { lang: 'id' as Lang, route: '/' as RoutePath };

  const [lang, setLang] = useState<Lang>(initial.lang);
  const [route, setRoute] = useState<RoutePath>(initial.route);
  const [selectedBranchId, setSelectedBranchId] = useState<BranchId>('bantul');
  const [bag, setBag] = useState<BagEntry[]>([]);
  const [pickerState, setPickerState] = useState<{ open: boolean; intent: PickerIntent }>({
    open: false,
    intent: 'directions',
  });

  const brand = getBrandMeta();
  const branches = getBranches();
  const menu = getMenuData();
  const beans = getBeansData();
  const t = lang === 'en' ? enDict : idDict;

  useEffect(() => {
    document.documentElement.lang = lang;
    const titles: Record<RoutePath, string> = {
      '/':
        lang === 'id'
          ? 'TOSKA KAHVE — Specialty Coffee & Roastery | Bantul & Wates'
          : 'TOSKA KAHVE — Specialty Coffee & Roastery in Bantul and Wates',
      '/menu': 'Menu — TOSKA KAHVE',
      '/roastery':
        lang === 'id' ? 'Roastery & Biji Kopi — TOSKA KAHVE' : 'Roastery & Beans — TOSKA KAHVE',
      '/bantul': 'TOSKA KAHVE — Roastery (Bantul)',
      '/wates': 'TOSKA KAHVE — Coffee Shop (Wates)',
      '/about': lang === 'id' ? 'Tentang — TOSKA KAHVE' : 'About — TOSKA KAHVE',
      '/reserve': lang === 'id' ? 'Reservasi & Acara — TOSKA KAHVE' : 'Reservations & Events — TOSKA KAHVE',
    };
    document.title = titles[route];
  }, [lang, route]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocation(window.location.pathname);
      setLang(next.lang);
      setRoute(next.route);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (nextRoute: RoutePath, hash?: string) => {
      if (nextRoute === '/menu') {
        trackEvent('view_menu', { source: 'navigation' });
      }

      const sameRoute = nextRoute === route;
      setRoute(nextRoute);
      const nextUrl = buildUrlPath(nextRoute, lang);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }

      if (hash) {
        const scrollDelay = sameRoute ? 0 : 80;
        window.setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, scrollDelay);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [lang, route]
  );

  const toggleLang = useCallback(
    (nextLang: Lang) => {
      setLang(nextLang);
      const nextUrl = buildUrlPath(route, nextLang);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
    },
    [route]
  );

  const openBranchPicker = useCallback((intent: PickerIntent) => {
    setPickerState({ open: true, intent });
  }, []);

  const handleUpdateBag = useCallback((item: MenuItem, delta: number) => {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (!existing) {
        if (delta <= 0) return prev;
        return [...prev, { item, qty: delta }];
      }
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.item.id !== item.id);
      }
      return prev.map((entry) =>
        entry.item.id === item.id ? { ...entry, qty: nextQty } : entry
      );
    });
  }, []);

  const handleQuickAddMenuItem = useCallback(
    (item: MenuItem) => {
      handleUpdateBag(item, 1);
      navigate('/menu');
    },
    [handleUpdateBag, navigate]
  );

  const bantul = branches[0];
  const wates = branches[1];

  return (
    <div className="min-h-screen flex flex-col bg-[#171513] text-[#E8DDCC]">
      <Header
        currentRoute={route}
        lang={lang}
        labels={t.nav}
        onNavigate={navigate}
        onToggleLang={toggleLang}
      />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            lang={lang}
            instagramUrl={brand.instagramUrl}
            t={t}
            branches={branches}
            categories={menu.categories}
            menuItems={menu.items}
            roastSteps={beans.roastSteps}
            onNavigate={navigate}
            onToggleLang={toggleLang}
            onOpenBranchPicker={openBranchPicker}
            onQuickAddMenuItem={handleQuickAddMenuItem}
          />
        )}

        {route === '/menu' && (
          <MenuPage
            lang={lang}
            branches={branches}
            categories={menu.categories}
            items={menu.items}
            priceSourceNote={menu.priceSourceNote}
            bag={bag}
            selectedBranchId={selectedBranchId}
            onSelectBranch={setSelectedBranchId}
            onUpdateBag={handleUpdateBag}
            t={t}
          />
        )}

        {route === '/roastery' && (
          <RoasteryPage
            lang={lang}
            bantul={bantul}
            note={beans.note}
            slots={beans.schemaSlots}
            t={t}
          />
        )}

        {route === '/bantul' && (
          <BranchPage branch={bantul} otherBranch={wates} lang={lang} t={t} onNavigate={navigate} />
        )}

        {route === '/wates' && (
          <BranchPage branch={wates} otherBranch={bantul} lang={lang} t={t} onNavigate={navigate} />
        )}

        {route === '/about' && (
          <AboutPage lang={lang} branches={branches} t={t} onNavigate={navigate} />
        )}

        {route === '/reserve' && (
          <ReservePage lang={lang} branches={branches} t={t} />
        )}
      </main>

      <Footer
        branches={branches}
        instagramUrl={brand.instagramUrl}
        lang={lang}
        labels={t}
        onNavigate={navigate}
        onToggleLang={toggleLang}
      />

      <StickyBottomBar
        currentRoute={route}
        labels={{
          menu: t.nav.menu,
          directions: t.nav.directions,
          whatsapp: t.nav.whatsapp,
        }}
        onNavigate={navigate}
        onOpenBranchPicker={openBranchPicker}
      />

      <BranchPickerSheet
        open={pickerState.open}
        intent={pickerState.intent}
        branches={branches}
        lang={lang}
        labels={{
          chooseBranchTitle: t.common.chooseBranchTitle,
          chooseBranchSubtitle: t.common.chooseBranchSubtitle,
          openNow: t.common.openNow,
          closedNow: t.common.closedNow,
          whatsappUnconfirmedNote: t.common.whatsappUnconfirmedNote,
          close: t.common.close,
          getDirections: t.common.getDirections,
          whatsapp: t.nav.whatsapp,
        }}
        onClose={() => setPickerState((prev) => ({ ...prev, open: false }))}
      />

    </div>
  );
}
