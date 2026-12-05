import { ExternalLink } from 'lucide-react';
import { Section, SectionHeading } from '@/components/Section';
import { useLanguage } from '@/i18n/LanguageContext';

// Placeholder repository URLs — replace with real links when available.
const GITHUB_PLACEHOLDER_URL = 'https://github.com/username/repository';

export function Projects() {
  const { t } = useLanguage();

  return (
    <Section id="projects" className="border-t border-slate-800/60">
      <SectionHeading title={t.projects.heading} subtitle={t.projects.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2">
        {t.projects.list.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition-colors hover:border-slate-600"
          >
            <h3 className="font-semibold text-white">{project.title}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-slate-400">{project.description}</p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.projects.techLabel}</h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <a
                href={GITHUB_PLACEHOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t.projects.githubButton}
              </a>
              <p className="mt-2 text-xs text-slate-500">{t.projects.githubPlaceholderNote}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
