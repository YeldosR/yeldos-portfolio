import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="border-t border-slate-800/60">
      <SectionHeading title={t.about.heading} />
      <div className="space-y-4 text-slate-400">
        {t.about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">{t.about.interestsTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {t.about.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-sm text-blue-300"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
