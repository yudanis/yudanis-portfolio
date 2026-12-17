import { BrainCircuit, Cloud, Database, Network, Server, Sparkles, type LucideIcon } from 'lucide-react';
import { skills, type SkillIconKey } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Section } from './Section';

const skillIcons: Record<SkillIconKey, LucideIcon> = {
  server: Server,
  database: Database,
  network: Network,
  cloud: Cloud,
  brain: BrainCircuit,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <Section
      id="skills"
      kicker="02 · Technical skills"
      title="A toolkit shaped by real production systems."
      description="Fourteen years of backend engineering, system integration, and cloud delivery — now applied to building practical AI-powered products."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {skills.map((category, index) => {
          const Icon = skillIcons[category.icon];
          return (
            <li key={category.title}>
              <Reveal delay={(index % 3) * 80} className="h-full">
                <article className="surface-card group h-full p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-white/[0.035] sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft transition group-hover:border-accent/40 group-hover:bg-accent/15">
                      <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                    </span>
                    <span aria-hidden="true" className="font-mono text-[11px] text-zinc-600">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-500">{category.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                    {category.items.map((item) => (
                      <li key={item} className="chip transition group-hover:border-white/[0.14]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
