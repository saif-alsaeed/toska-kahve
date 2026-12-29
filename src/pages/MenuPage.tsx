import { useState, useMemo } from 'react';
import { MessageCircle, Plus, Minus, Search, X, Truck, ExternalLink } from 'lucide-react';
import { PhotoFrame, type PhotoMotif } from '../components/PhotoFrame';
import type { BagEntry, Branch, BranchId, Lang, MenuItem } from '../types';
import { buildOrderMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

interface MenuPageProps {
  lang: Lang;
  branches: Branch[];
  categories: Array<{ id: string; label: { id: string; en: string } }>;
  items: MenuItem[];
  priceSourceNote: { id: string; en: string };
  bag: BagEntry[];
  selectedBranchId: BranchId;
  onSelectBranch: (id: BranchId) => void;
  onUpdateBag: (item: MenuItem, delta: number) => void;
  t: {
    common: {
      bestSeller: string;
      priceTodo: string;
      realPhotosNote: string;
      orderWhatsapp: string;
      whatsappUnconfirmedNote: string;
    };
    home: {
      dessertPendingNote: string;
    };
    menuPage: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      branchFilterLabel: string;
      allBranchesNote: string;
      emptyTitle: string;
      emptyBody: string;
      addToBag: string;
      bagTitle: string;
      bagEmpty: string;
      bagSend: string;
      deliveryTitle: string;
      deliverySub: string;
      clearSearch: string;
    };
  };
}

const ITEM_MOTIFS: Record<string, PhotoMotif> = {
  'es-kopi-toska': 'cup',
  'es-kopi-kokap': 'cup',
  'salted-butterscotch': 'cup',
  'filter-coffee': 'roaster',
  matcha: 'cup',
  'chicken-katsu-curry': 'plate',
};

export function MenuPage({
  lang,
  branches,
  categories,
  items,
  priceSourceNote,
  bag,
  selectedBranchId,
  onSelectBranch,
  onUpdateBag,
  t,
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const activeBranch = branches.find((b) => b.id === selectedBranchId) ?? branches[0];
  const officialMenuUrl = 'https://drive.google.com/drive/folders/1gTrv1N1O2vKR8Xg28JbuBh92d4GrBNIm';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const branchOk = item.branches.includes(selectedBranchId);
      const tags = item.filterTags ?? [item.category];
      const catOk = activeCategory === 'all' || tags.includes(activeCategory);
      const searchOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description[lang].toLowerCase().includes(q);
      return branchOk && catOk && searchOk;
    });
  }, [items, selectedBranchId, activeCategory, query, lang]);

  const bagCount = bag.reduce((sum, entry) => sum + entry.qty, 0);
  const waHref =
    bagCount > 0
      ? buildWhatsAppUrl(activeBranch.phoneRaw, buildOrderMessage(activeBranch, bag, lang))
      : buildWhatsAppUrl(activeBranch.phoneRaw, `Halo Toska Kahve ${activeBranch.shortName},`);

  const getItemQty = (id: string) => bag.find((b) => b.item.id === id)?.qty ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">TOSKA KAHVE</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#E8DDCC]">
          {t.menuPage.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#C3B49F] leading-relaxed">
          {t.menuPage.subtitle}
        </p>
        <p className="mt-2 text-xs text-[#9D8D78]">{priceSourceNote[lang]}</p>
        <a href={officialMenuUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#BD8A55] px-5 text-sm font-semibold text-[#171513] hover:bg-[#CF9B64] transition-colors">
          {lang === 'id' ? 'Buka Menu Lengkap' : 'Open Full Menu'}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      <div className="mt-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-medium text-[#9D8D78]">
              {t.menuPage.branchFilterLabel}
            </span>
            <div className="inline-flex p-1 bg-[#1E1A17] border border-[#E8DDCC]/15 rounded-lg">
              {branches.map((branch) => {
                const active = branch.id === selectedBranchId;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => onSelectBranch(branch.id)}
                    className={`min-h-[38px] px-4 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#BD8A55] text-[#171513]'
                        : 'text-[#C3B49F] hover:text-[#E8DDCC]'
                    }`}
                  >
                    {branch.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9D8D78]"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.menuPage.searchPlaceholder}
              aria-label={t.menuPage.searchPlaceholder}
              className="w-full min-h-[44px] pl-9 pr-9 rounded-md border border-[#E8DDCC]/15 bg-[#1E1A17] text-sm text-[#E8DDCC] placeholder:text-[#9D8D78] focus:border-[#BD8A55] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-[#9D8D78] hover:text-[#E8DDCC] cursor-pointer"
                aria-label={t.menuPage.clearSearch}
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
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
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <p className="mb-4 text-xs text-[#9D8D78]">
            {t.menuPage.allBranchesNote}{' '}
            <strong className="text-[#E8DDCC]">{activeBranch.name[lang]}</strong> · {filtered.length}
          </p>

          {filtered.length === 0 ? (
            <div className="border border-[#E8DDCC]/12 rounded-lg bg-[#1E1A17] p-10 text-center">
              <h2 className="font-display text-2xl font-medium text-[#E8DDCC]">
                {t.menuPage.emptyTitle}
              </h2>
              <p className="mt-2 text-sm text-[#C3B49F]">{t.menuPage.emptyBody}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="mt-5 min-h-[44px] px-5 rounded-md border border-[#E8DDCC]/25 text-xs font-medium text-[#E8DDCC] hover:border-[#BD8A55] cursor-pointer"
              >
                {t.menuPage.clearSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filtered.map((item) => {
                const qty = getItemQty(item.id);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col border border-[#E8DDCC]/12 rounded-lg overflow-hidden bg-[#1E1A17]"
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
                        {item.bestSeller && (
                          <>
                            <span className="font-medium text-[#BD8A55]">{t.common.bestSeller}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>{categories.find((c) => c.id === item.category)?.label[lang]}</span>
                      </div>
                      <h2 className="mt-1 font-display text-2xl font-medium text-[#E8DDCC]">
                        {item.name}
                      </h2>
                      <p className="mt-1.5 text-xs text-[#C3B49F] leading-relaxed flex-1">
                        {item.description[lang]}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#E8DDCC]/10 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#9D8D78] tabular-nums">
                          {item.priceDineIn ? `Rp ${item.priceDineIn.toLocaleString('id-ID')}` : (lang === 'id' ? 'Lihat menu lengkap' : 'See full menu')}
                        </span>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onUpdateBag(item, 1)}
                            className="min-h-[40px] px-3.5 rounded-md bg-[#BD8A55] text-[#171513] text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#CF9B64] cursor-pointer whitespace-nowrap"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            {t.menuPage.addToBag}
                          </button>
                        ) : (
                          <div className="inline-flex items-center border border-[#E8DDCC]/20 rounded-md bg-[#30251F]">
                            <button
                              type="button"
                              onClick={() => onUpdateBag(item, -1)}
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#E8DDCC] cursor-pointer"
                              aria-label={`Remove one ${item.name}`}
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                            </button>
                            <span className="px-2 text-xs font-semibold tabular-nums text-[#E8DDCC]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateBag(item, 1)}
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center text-[#E8DDCC] cursor-pointer"
                              aria-label={`Add one more ${item.name}`}
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}


        </div>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="border border-[#E8DDCC]/15 rounded-lg bg-[#1E1A17] p-5">
            <h2 className="font-display text-xl font-medium text-[#E8DDCC]">
              {t.menuPage.bagTitle}
            </h2>
            <p className="mt-1 text-xs text-[#9D8D78]">{activeBranch.name[lang]}</p>

            {bag.length === 0 ? (
              <p className="mt-4 py-4 border-y border-[#E8DDCC]/10 text-xs text-[#C3B49F]">
                {t.menuPage.bagEmpty}
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#E8DDCC]/10 border-y border-[#E8DDCC]/10">
                {bag.map((entry) => (
                  <li key={entry.item.id} className="py-2.5 flex items-center justify-between gap-2 text-sm">
                    <span className="text-[#E8DDCC] truncate">{entry.item.name}</span>
                    <div className="inline-flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateBag(entry.item, -1)}
                        className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded border border-[#E8DDCC]/20 text-[#E8DDCC] cursor-pointer"
                        aria-label={`Remove ${entry.item.name}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#E8DDCC]">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateBag(entry.item, 1)}
                        className="min-h-[32px] min-w-[32px] flex items-center justify-center rounded border border-[#E8DDCC]/20 text-[#E8DDCC] cursor-pointer"
                        aria-label={`Add ${entry.item.name}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('click_whatsapp', {
                  branch: activeBranch.id,
                  source: 'menu_bag',
                  item_count: bagCount,
                })
              }
              className="mt-4 w-full min-h-[48px] px-4 rounded-md bg-[#BD8A55] text-[#171513] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#CF9B64] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              {bagCount > 0 ? `${t.menuPage.bagSend} (${bagCount})` : t.common.orderWhatsapp}
            </a>

          </div>

          <div className="border border-[#E8DDCC]/12 rounded-lg bg-[#1B1815] p-5">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#BD8A55]" strokeWidth={1.7} aria-hidden="true" />
              <h2 className="font-display text-xl font-medium text-[#E8DDCC]">
                {t.menuPage.deliveryTitle}
              </h2>
            </div>
            <p className="mt-1.5 text-xs text-[#C3B49F] leading-relaxed">
              {activeBranch.delivery.note[lang]}
            </p>
            <a href={buildWhatsAppUrl(activeBranch.phoneRaw, `Halo Toska Kahve ${activeBranch.shortName}, saya ingin memesan untuk delivery.`)} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#BD8A55] px-4 text-sm font-medium text-[#BD8A55] hover:bg-[#BD8A55] hover:text-[#171513] transition-colors">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {lang === 'id' ? 'Pesan melalui WhatsApp' : 'Arrange delivery on WhatsApp'}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
