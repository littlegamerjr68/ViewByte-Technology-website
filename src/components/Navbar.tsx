import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'product', label: 'Product' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
  isScrolled: boolean;
}

export function Navbar({ theme, onToggleTheme, activeSection, isScrolled }: NavbarProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div
      className={`sticky top-0 z-40 px-3 sm:px-6 transition-all duration-300 bg-gradient-to-b from-[#f4f7fb] via-[#f4f7fb]/85 to-transparent dark:from-[#060d1b] dark:via-[#060d1b]/85 dark:to-transparent ${
        isScrolled ? 'pt-2.5 pb-2' : 'pt-4 pb-3'
      }`}
    >
      <header
        className={`max-w-6xl mx-auto rounded-full border backdrop-blur-md transition-all duration-300 ${
          isScrolled ? 'px-3 sm:px-7 py-2 sm:py-2.5' : 'px-3.5 sm:px-8 py-2.5 sm:py-3.5'
        } bg-white/90 dark:bg-slate-900/90 border-blue-200/90 dark:border-blue-500/35 shadow-[0_8px_28px_rgba(37,99,235,0.14)] dark:shadow-[0_0_26px_rgba(37,99,235,0.35)]`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Circular Logo + Company Name */}
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-full"
          >
            {!logoFailed ? (
              <img
                src={COMPANY.logoSrc}
                alt={`${COMPANY.name} logo`}
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className={`rounded-full object-contain p-0.5 bg-white border border-blue-200 dark:border-blue-500/40 shrink-0 transition-all duration-300 ${
                  isScrolled ? 'w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10' : 'w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11'
                }`}
              />
            ) : (
              <span
                aria-hidden="true"
                className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-blue-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0"
              >
                VB
              </span>
            )}
            <span className="hidden sm:inline font-display text-sm md:text-base lg:text-lg font-bold tracking-tight leading-none text-zinc-900 dark:text-white">
              {COMPANY.name}
            </span>
          </a>

          {/* Right: Navigation Links + Theme Toggle Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-1 md:gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`px-2.5 sm:px-3 md:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full text-xs md:text-sm lg:text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-[0_0_14px_rgba(37,99,235,0.55)] dark:bg-blue-500 dark:text-slate-950'
                        : 'text-zinc-700 dark:text-zinc-200 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-300'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full border border-zinc-200 dark:border-blue-500/30 bg-zinc-50 dark:bg-slate-800 text-zinc-700 dark:text-zinc-200 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
