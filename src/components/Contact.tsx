import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { contact, profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function Contact() {
  return (
    <Section id="contact" kicker="05 · Contact" title={contact.heading} description={contact.description}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/70 p-6 shadow-card sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                Have a role, project, or problem worth solving?
              </h3>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-400">
                Send a note about what you are working on. The fastest way to reach me is email — I am
                also happy to connect on LinkedIn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn-primary group">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  {contact.cta}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-accent/25 hover:bg-white/[0.04] sm:p-5"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent-soft">
                      <Mail aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                    />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm text-zinc-200">{profile.email}</span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-accent/25 hover:bg-white/[0.04] sm:p-5"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent-soft">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                    />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      LinkedIn
                    </span>
                    <span className="mt-1 block break-all text-sm text-zinc-200">in/yudanis-rohman</span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-accent/25 hover:bg-white/[0.04] sm:p-5"
                >
                  <span className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent-soft">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                    />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      GitHub
                    </span>
                    <span className="mt-1 block break-all text-sm text-zinc-200">github.com/yudanis</span>
                  </span>
                </a>
              </li>

              <li>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
                  <span className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300">
                      <MapPin aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      Location
                    </span>
                    <span className="mt-1 block text-sm text-zinc-200">{profile.location}</span>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
