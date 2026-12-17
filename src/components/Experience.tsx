import { GraduationCap, MapPin } from 'lucide-react';
import { education, experiences } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function Experience() {
  return (
    <Section
      id="experience"
      kicker="03 · Experience"
      title="Fourteen years of shipping software that matters."
      description="From mission-critical defense systems to AI-powered products and B2B platforms — a track record of building, leading, and delivering."
    >
      <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[5px] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent/50 before:via-white/10 before:to-transparent sm:space-y-8">
        {experiences.map((experience, index) => (
          <li key={experience.company} className="relative pl-8 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 h-[11px] w-[11px] rounded-full border-2 border-accent bg-ink-950 shadow-[0_0_0_4px_rgba(139,147,255,0.12)]"
            />

            <Reveal delay={index * 60}>
              <article className="surface-card p-6 transition duration-300 hover:border-white/[0.12] sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {experience.role}
                    </h3>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-300">
                      <span className="font-medium">{experience.company}</span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="inline-flex items-center gap-1 text-zinc-500">
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                        {experience.location}
                      </span>
                    </p>
                  </div>

                  <p className="inline-flex w-fit shrink-0 items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-[11px] leading-none text-accent-soft">
                    <time>{experience.period}</time>
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {experience.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent/80"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5" aria-label="Technologies used">
                  {experience.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-14 sm:mt-16">
        <div className="flex items-center gap-2.5">
          <GraduationCap aria-hidden="true" className="h-4 w-4 text-accent" />
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">Education</h3>
        </div>

        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {education.map((item, index) => (
            <li key={item.degree}>
              <Reveal delay={index * 80} className="h-full">
                <article className="surface-card h-full p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-sm font-semibold leading-snug text-white sm:text-[15px]">
                      {item.degree}
                    </h4>
                    <span className="shrink-0 font-mono text-[11px] text-accent-soft">{item.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-zinc-400">{item.institution}</p>
                  <p className="mt-1 font-mono text-[11px] text-zinc-500">{item.note}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
