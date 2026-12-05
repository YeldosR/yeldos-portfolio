import { Github, Mail } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';
import { CONTACT_EMAIL, GITHUB_PROFILE_URL } from '@/i18n/translations';

export function Contact() {
  const { t } = useLanguage();

  return (
    <Section id="contact" className="border-t border-slate-800/60">
      <SectionHeading title={t.contact.heading} subtitle={t.contact.subtitle} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <Github className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-white">{t.contact.github}</h3>
          </div>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded text-blue-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            github.com/YeldosR
          </a>
          <p className="mt-1 text-sm text-slate-500">{t.contact.githubNote}</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-white">{t.contact.email}</h3>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-3 inline-block rounded text-blue-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            {CONTACT_EMAIL}
          </a>
          <p className="mt-1 text-sm text-slate-500">{t.contact.locationValue}</p>
        </div>
      </div>
    </Section>
  );
}
