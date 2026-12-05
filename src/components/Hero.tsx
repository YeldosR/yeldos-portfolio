import { ChevronRight, Mail } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Hero() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="scroll-mt-20 pt-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col-reverse items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl text-center md:text-left">
          <p className="text-sm font-medium uppercase tracking-widest text-blue-400">{t.hero.role}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">{t.hero.heading}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">{t.hero.intro}</p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:items-start">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
            >
              {t.hero.viewProjects}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:w-auto"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t.hero.contactMe}
            </button>
          </div>
        </div>

        <div className="shrink-0" aria-hidden="true">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border border-slate-700 bg-slate-800 sm:h-48 sm:w-48">
            <span
              role="img"
              aria-label={t.hero.photoAlt}
              className="text-5xl font-bold text-slate-500 sm:text-6xl"
            >
              RY
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
