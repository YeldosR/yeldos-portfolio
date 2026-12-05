import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-semibold text-slate-200">{t.footer.privacyTitle}</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">{t.footer.privacy}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 sm:flex-row">
          <p className="text-sm text-slate-500">© {year} Rustembek Yeldos. {t.footer.rights}</p>
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="rounded-md text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            {t.nav.home}
          </a>
        </div>
      </div>
    </footer>
  );
}
