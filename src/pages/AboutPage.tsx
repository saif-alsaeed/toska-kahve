import { ArrowRight, MapPin } from 'lucide-react';
import { PhotoFrame } from '../components/PhotoFrame';
import { EDITORIAL_MEDIA } from '../data/media';
import type { Branch, Lang, RoutePath } from '../types';

interface AboutPageProps {
  lang: Lang;
  branches: Branch[];
  t: {
    common: {
      realPhotosNote: string;
      viewBranch: string;
    };
    aboutPage: {
      title: string;
      subtitle: string;
      storyTitle: string;
      storyBody: string;
      teamTitle: string;
      teamBody: string;
      sourcingTitle: string;
      sourcingBody: string;
      visitTitle: string;
    };
  };
  onNavigate: (route: RoutePath) => void;
}

export function AboutPage({ lang, branches, t, onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium tracking-[0.08em] text-[#BD8A55]">TOSKA KAHVE</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#E8DDCC]">
            {t.aboutPage.title}
          </h1>
          <p className="mt-4 text-base text-[#C3B49F] leading-relaxed">
            {t.aboutPage.subtitle}
          </p>
        </div>
        <div className="lg:col-span-6">
          <PhotoFrame
            src={EDITORIAL_MEDIA.story.src}
            alt={t.aboutPage.storyTitle}
            caption={lang === 'id' ? 'Foto tim & suasana kedai' : 'Team & café atmosphere photo'}
            expectedPath={EDITORIAL_MEDIA.story.expectedPath}
            priorityLabel={t.common.realPhotosNote}
            motif="building"
            aspectClass="aspect-[16/10]"
            className="rounded-lg"
          />
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#E8DDCC]/12">
        <div>
          <h2 className="font-display text-2xl font-medium text-[#E8DDCC]">
            {t.aboutPage.storyTitle}
          </h2>
          <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">{t.aboutPage.storyBody}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium text-[#E8DDCC]">
            {t.aboutPage.teamTitle}
          </h2>
          <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">{t.aboutPage.teamBody}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium text-[#E8DDCC]">
            {t.aboutPage.sourcingTitle}
          </h2>
          <p className="mt-3 text-sm text-[#C3B49F] leading-relaxed">{t.aboutPage.sourcingBody}</p>
        </div>
      </div>

      <section className="mt-16 pt-12 border-t border-[#E8DDCC]/12">
        <h2 className="font-display text-3xl font-medium text-[#E8DDCC]">
          {t.aboutPage.visitTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className="border border-[#E8DDCC]/12 rounded-lg bg-[#1E1A17] p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl font-medium text-[#E8DDCC]">
                  {branch.name[lang]}
                </h3>
                <p className="mt-2 text-sm text-[#C3B49F] inline-flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#BD8A55]" strokeWidth={1.7} aria-hidden="true" />
                  <span>{branch.address}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(branch.slug)}
                className="mt-6 pt-3 border-t border-[#E8DDCC]/10 text-xs font-medium text-[#BD8A55] inline-flex items-center justify-between hover:underline min-h-[40px] cursor-pointer"
              >
                <span>{t.common.viewBranch}</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
