import { Target } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';

export function Goals() {
  const { t } = useLanguage();

  return (
    <Section id="goals" className="border-t border-slate-800/60">
      <SectionHeading title={t.goals.heading} subtitle={t.goals.subtitle} />
      <ul className="space-y-3">
        {t.goals.items.map((goal) => (
          <li
            key={goal.slice(0, 24)}
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-slate-300"
          >
            <Target className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
            <span className="leading-relaxed">{goal}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
