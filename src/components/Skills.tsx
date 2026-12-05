import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';

export function Skills() {
  const { t } = useLanguage();

  return (
    <Section id="skills" className="border-t border-slate-800/60">
      <SectionHeading title={t.skills.heading} subtitle={t.skills.subtitle} />
      <div className="grid gap-6 md:grid-cols-2">
        {t.skills.groups.map((group) => (
          <div key={group.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
