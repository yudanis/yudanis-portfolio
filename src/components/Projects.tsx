import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  Lock,
  MessagesSquare,
  ScanText,
  ShoppingBag,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { projects, type ProjectIconKey } from '../data/portfolio';
import { GitHubIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { Section } from './Section';

const projectIcons: Record<ProjectIconKey, LucideIcon> = {
  scan: ScanText,
  chat: MessagesSquare,
  workflow: Workflow,
  bag: ShoppingBag,
  wrench: Wrench,
};

export function Projects() {
  return (
    <Section
      id="projects"
      kicker="04 · Featured projects"
      title="Selected work in AI, backend, and product engineering."
      description="A mix of production products and experiments — from document automation and retrieval-augmented chatbots to platforms serving thousands of orders every month."
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
        {projects.map((project, index) => {
          const Icon = projectIcons[project.icon];
          return (
            <li key={project.name} className={project.wide ? 'md:col-span-2' : undefined}>
              <Reveal delay={(index % 2) * 80} className="h-full">
                <article className="surface-card group flex h-full flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-white/[0.035] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/10 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft transition group-hover:border-accent/40 group-hover:bg-accent/15">
                      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                    </span>
                    <span aria-hidden="true" className="font-mono text-[11px] text-zinc-600">
                      /{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="relative mt-5 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-soft/90">
                      {project.tagline}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                      {project.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/[0.06] pt-5 text-sm">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} source code on GitHub`}
                        className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Source code
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-zinc-500">
                        <Lock aria-hidden="true" className="h-3.5 w-3.5" />
                        {project.sourceNote}
                      </span>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"
                      >
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                        Live demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-zinc-500">
                        <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                        {project.demoNote}
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
