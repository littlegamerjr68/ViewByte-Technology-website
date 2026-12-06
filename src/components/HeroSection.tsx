import { COMPANY } from '../data/siteContent';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative z-0 scroll-mt-28 min-h-[72vh] flex items-center justify-center py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-blue-600 dark:text-blue-400 dark:drop-shadow-[0_0_24px_rgba(59,130,246,0.45)] text-balance">
          {COMPANY.name}
        </h1>

        <p className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Simplify your <span className="text-blue-600 dark:text-blue-400">digital search</span>
        </p>
      </div>
    </section>
  );
}
