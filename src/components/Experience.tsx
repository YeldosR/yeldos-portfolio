import { Briefcase } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';

export function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience" className="border-t border-slate-800/60">
      <SectionHeading title={t.experience.heading} />
      <article className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <Briefcase className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{t.experience.position}</h3>
              <p className="mt-1 text-slate-400">{t.experience.company}</p>
            </div>
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
            {t.experience.duration}
          </span>
        </div>

        <p className="mt-4 leading-relaxed text-slate-400">{t.experience.description}</p>

        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.experience.techLabel}</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            <li className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200">
              Microsoft SharePoint
            </li>
            <li className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200">SPFx</li>
          </ul>
        </div>
      </article>
    </Section>
  );
}
