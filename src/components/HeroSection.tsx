import { ArrowDown } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative z-0 scroll-mt-28 min-h-[calc(100dvh-4.5rem)] sm:min-h-[calc(100dvh-5.5rem)] flex items-center justify-center pt-10 pb-24 sm:pt-14 sm:pb-28"
    >
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4 sm:space-y-5">
        <h1 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.1] font-bold tracking-tight text-blue-600 dark:text-blue-400 dark:drop-shadow-[0_0_24px_rgba(59,130,246,0.45)]">
          {COMPANY.name}
        </h1>

        <p className="font-display text-xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Simplify your <span className="text-blue-600 dark:text-blue-400">digital search</span>
        </p>
      </div>

      <a
        href="#about"
        aria-label="Scroll down to About Us"
        title="Scroll down"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full border border-blue-200 dark:border-blue-500/40 bg-white/85 dark:bg-slate-900/85 text-blue-600 dark:text-blue-400 shadow-md dark:shadow-[0_0_18px_rgba(37,99,235,0.3)] hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center motion-safe:animate-bounce focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
}
