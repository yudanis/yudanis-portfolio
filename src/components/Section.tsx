import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionProps = {
  id: string;
  kicker: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, kicker, title, description, children, className = '' }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`section-padding ${className}`}>
      <div className="container-page">
        <Reveal>
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
            {kicker}
          </p>
          <h2
            id={headingId}
            className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">{description}</p>
          ) : null}
        </Reveal>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
