import { Check } from 'lucide-react';
import { about, profile } from '../data/portfolio';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function About() {
  return (
    <Section
      id="about"
      kicker="01 · About me"
      title={about.heading}
      description={about.paragraphs[0]}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 text-[15px] leading-relaxed text-zinc-400 sm:text-base lg:col-span-7">
          {about.paragraphs.slice(1).map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 32)} delay={index * 80}>
              <p>{paragraph}</p>
            </Reveal>
          ))}

          <Reveal delay={160}>
            <div className="mt-8 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.04] to-transparent p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Engineering philosophy
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {about.philosophy.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200"
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-5">
          <aside
            aria-label="Profile at a glance"
            className="surface-card overflow-hidden p-6 shadow-card sm:p-7"
          >
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/15 blur-3xl"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-300">
                  At a glance
                </h3>
                <span className="font-mono text-[10px] text-zinc-600">profile.json</span>
              </div>

              <dl className="mt-6 divide-y divide-white/[0.06]">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {fact.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-zinc-200">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                {profile.focus.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
