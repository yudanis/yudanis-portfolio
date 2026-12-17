import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { navItems, profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  const resumeHref = profile.resumeFile ? `${import.meta.env.BASE_URL}${profile.resumeFile}` : '';

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 12);

      const offset = 140;
      let current = '';
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      setActiveId(nearBottom ? (navItems[navItems.length - 1]?.id ?? current) : current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label={`${profile.name} — back to top`}
          className="group flex items-center gap-2.5 rounded-lg"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-gradient-to-br from-accent/30 via-accent/10 to-accent-cyan/10 font-mono text-[11px] font-bold text-white shadow-[0_0_20px_-6px_rgba(139,147,255,0.6)] transition group-hover:border-accent/40"
          >
            YT
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            Yudanis<span className="text-accent">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                      isActive
                        ? 'bg-white/[0.07] text-white'
                        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {resumeHref ? (
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white sm:inline-flex"
            >
              <Download aria-hidden="true" className="h-3.5 w-3.5" />
              Résumé
            </a>
          ) : null}

          <button
            type="button"
            className="icon-button lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-white/[0.06] bg-ink-950/95 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-5">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-base transition ${
                        isActive ? 'bg-white/[0.06] text-white' : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span aria-hidden="true" className="font-mono text-xs text-zinc-600">
                        0{navItems.indexOf(item) + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-4 !py-2 text-xs"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-4 !py-2 text-xs"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              {resumeHref ? (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-4 !py-2 text-xs"
                >
                  <Download aria-hidden="true" className="h-3.5 w-3.5" />
                  Résumé
                </a>
              ) : null}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
