import { GraduationCap, School } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';

export function Education() {
  const { t } = useLanguage();

  return (
    <Section id="education" className="border-t border-slate-800/60">
      <SectionHeading title={t.education.heading} />

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{t.education.university}</h3>
              <p className="mt-1 text-slate-400">{t.education.degree}</p>
            </div>
          </div>
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            {t.education.year}
          </span>
        </div>
        <p className="mt-4 leading-relaxed text-slate-400">{t.education.description}</p>
      </div>

      <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.education.schoolTitle}</h3>
        <div className="mt-3 flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-slate-300">
            <School className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="leading-relaxed text-slate-300">{t.education.school}</p>
        </div>
      </div>
    </Section>
  );
}
