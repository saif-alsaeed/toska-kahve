import { useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle, Info } from 'lucide-react';
import type { Branch, BranchId, Lang } from '../types';
import { buildReservationMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import { trackEvent } from '../lib/analytics';

interface ReservePageProps {
  lang: Lang;
  branches: Branch[];
  t: {
    common: {
      copy: string;
      copied: string;
      whatsappUnconfirmedNote: string;
    };
    reservePage: {
      title: string;
      subtitle: string;
      confirmRule: string;
      name: string;
      namePlaceholder: string;
      branch: string;
      date: string;
      time: string;
      guests: string;
      note: string;
      notePlaceholder: string;
      submit: string;
      previewTitle: string;
      rulesNote: string;
    };
  };
}

export function ReservePage({ lang, branches, t }: ReservePageProps) {
  const [branchId, setBranchId] = useState<BranchId>('bantul');
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('16:00');
  const [guests, setGuests] = useState('4');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedBranch = branches.find((b) => b.id === branchId) ?? branches[0];
  const message = buildReservationMessage(selectedBranch, { name, date, time, guests, note }, lang);
  const waUrl = buildWhatsAppUrl(selectedBranch.phoneRaw, message);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackEvent('click_whatsapp', {
      branch: selectedBranch.id,
      source: 'reserve_form',
      guests: Number(guests) || 0,
    });
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">TOSKA KAHVE</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#E8DDCC]">
          {t.reservePage.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#C3B49F] leading-relaxed">
          {t.reservePage.subtitle}
        </p>
        <p className="mt-3 inline-flex items-start gap-2 text-sm font-medium text-[#BD8A55]">
          <Info className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
          <span>{t.reservePage.confirmRule}</span>
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 border border-[#E8DDCC]/12 rounded-lg bg-[#1E1A17] p-5 sm:p-7 space-y-5"
        >
          <div>
            <label htmlFor="res-name" className="block text-xs font-medium text-[#C3B49F] mb-1.5">
              {t.reservePage.name}
            </label>
            <input
              id="res-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.reservePage.namePlaceholder}
              className="w-full min-h-[48px] px-3.5 rounded-md border border-[#E8DDCC]/15 bg-[#171513] text-sm text-[#E8DDCC] placeholder:text-[#9D8D78] focus:border-[#BD8A55] focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-[#C3B49F] mb-1.5">
              {t.reservePage.branch}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {branches.map((branch) => {
                const active = branch.id === branchId;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setBranchId(branch.id)}
                    className={`min-h-[52px] px-4 py-2.5 rounded-md border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#BD8A55] bg-[#BD8A55] text-[#171513]'
                        : 'border-[#E8DDCC]/15 bg-transparent text-[#E8DDCC] hover:border-[#BD8A55]/50'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{branch.name[lang]}</span>
                    <span className={`block text-[11px] tabular-nums ${active ? 'text-[#171513]/80' : 'text-[#9D8D78]'}`}>
                      {branch.phoneDisplay}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="res-date" className="block text-xs font-medium text-[#C3B49F] mb-1.5">
                {t.reservePage.date}
              </label>
              <input
                id="res-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-md border border-[#E8DDCC]/15 bg-[#171513] text-sm text-[#E8DDCC] tabular-nums focus:border-[#BD8A55] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="res-time" className="block text-xs font-medium text-[#C3B49F] mb-1.5">
                {t.reservePage.time}
              </label>
              <input
                id="res-time"
                type="time"
                required
                min="08:00"
                max="23:30"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-md border border-[#E8DDCC]/15 bg-[#171513] text-sm text-[#E8DDCC] tabular-nums focus:border-[#BD8A55] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="res-guests" className="block text-xs font-medium text-[#C3B49F] mb-1.5">
                {t.reservePage.guests}
              </label>
              <input
                id="res-guests"
                type="number"
                required
                min={1}
                max={60}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-md border border-[#E8DDCC]/15 bg-[#171513] text-sm text-[#E8DDCC] tabular-nums focus:border-[#BD8A55] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="res-note" className="block text-xs font-medium text-[#C3B49F] mb-1.5">
              {t.reservePage.note}
            </label>
            <textarea
              id="res-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.reservePage.notePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-md border border-[#E8DDCC]/15 bg-[#171513] text-sm text-[#E8DDCC] placeholder:text-[#9D8D78] focus:border-[#BD8A55] focus:outline-none resize-y"
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-6 rounded-md bg-[#BD8A55] text-[#171513] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#CF9B64] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            {t.reservePage.submit}
          </button>

          <p className="text-xs text-[#9D8D78] leading-relaxed">{t.reservePage.rulesNote}</p>
        </form>

        <aside className="lg:col-span-5 border border-[#E8DDCC]/12 rounded-lg bg-[#1B1815] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-xl font-medium text-[#E8DDCC]">
              {t.reservePage.previewTitle}
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[36px] px-3 rounded border border-[#E8DDCC]/20 bg-[#1E1A17] text-xs font-medium text-[#E8DDCC] inline-flex items-center gap-1.5 hover:border-[#BD8A55] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#BD8A55]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? t.common.copied : t.common.copy}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#E8DDCC] leading-relaxed bg-[#171513] border border-[#E8DDCC]/10 rounded-md p-4">
            {message}
          </pre>
        </aside>
      </div>
    </div>
  );
}
