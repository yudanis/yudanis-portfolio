import { ArrowUp } from 'lucide-react';
import { navItems, profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="container-page flex flex-col items-center justify-between gap-5 text-xs text-zinc-500 sm:flex-row">
        <div className="flex flex-col items-center gap-1.5 sm:items-start">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-zinc-600">Built with React, TypeScript &amp; Tailwind CSS.</p>
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="icon-button !h-9 !w-9 !rounded-lg"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="icon-button !h-9 !w-9 !rounded-lg"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a href="#top" className="ml-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 transition hover:text-zinc-200">
            Back to top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <nav aria-label="Footer" className="sr-only">
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
