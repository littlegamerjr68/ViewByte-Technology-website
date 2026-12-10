import { COMPANY } from '../data/siteContent';
import { NAV_LINKS } from './Navbar';

export function Footer() {
  return (
    <footer className="py-8 border-t border-zinc-200/80 dark:border-white/10 bg-white/70 dark:bg-slate-950/70 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <img
            src={COMPANY.logoSrc}
            alt={`${COMPANY.name} logo`}
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-full object-contain p-0.5 bg-white border border-blue-200 dark:border-blue-500/40 shrink-0"
          />
          <p className="text-sm leading-none text-zinc-600 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} {COMPANY.name}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex items-center gap-6 text-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
