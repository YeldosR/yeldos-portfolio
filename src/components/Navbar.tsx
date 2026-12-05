import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { LANGUAGES } from '@/i18n/translations';
import type { Language } from '@/i18n/translations';

const SECTION_IDS = ['home', 'about', 'education', 'experience', 'skills', 'projects', 'goals', 'contact'] as const;

type SectionId = (typeof SECTION_IDS)[number];

function getNavLabel(language: Language, id: SectionId, t: ReturnType<typeof useLanguage>['t']) {
  const nav = t.nav;
  const map: Record<SectionId, string> = {
    home: nav.home,
    about: nav.about,
    education: nav.education,
    experience: nav.experience,
    skills: nav.skills,
    projects: nav.projects,
    goals: nav.goals,
    contact: nav.contact,
  };
  return map[id];
}

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => setMenuOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const handleNavClick = (id: SectionId) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || menuOpen
          ? 'border-slate-800 bg-slate-950/95 backdrop-blur'
          : 'border-transparent bg-slate-950/60 backdrop-blur'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6" aria-label={t.nav.home}>
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('home');
          }}
          className="rounded-md text-sm font-semibold tracking-tight text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          Rustembek Yeldos
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(id);
              }}
              className="rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              {getNavLabel(language, id, t)}
            </a>
          ))}
          <LanguageSwitcher language={language} onChange={setLanguage} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher language={language} onChange={setLanguage} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-slate-800 bg-slate-950 md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(id);
                }}
                className="rounded-md px-3 py-2.5 text-sm text-slate-200 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
              >
                {getNavLabel(language, id, t)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function LanguageSwitcher({ language, onChange }: { language: Language; onChange: (language: Language) => void }) {
  return (
    <div role="group" aria-label="Language / Тіл / Язык" className="flex items-center rounded-md border border-slate-700 bg-slate-900 p-0.5">
      {LANGUAGES.map(({ code, label }) => {
        const active = code === language;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={active}
            aria-label={`Switch language to ${label}`}
            className={`rounded px-2 py-1 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 ${
              active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
