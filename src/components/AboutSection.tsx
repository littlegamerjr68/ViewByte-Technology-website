import { ABOUT_CARDS } from '../data/siteContent';

export function AboutSection() {
  return (
    <section id="about" className="relative z-0 scroll-mt-28 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            About Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {ABOUT_CARDS.map((card) => {
            const isFeatured = card.id === 'about-us';
            return (
              <article
                key={card.id}
                className={`rounded-3xl p-8 sm:p-10 text-center flex flex-col justify-center transition-all duration-300 hover:-translate-y-2 ${
                  isFeatured
                    ? 'bg-blue-50/95 dark:bg-blue-950/70 border-2 border-blue-500/70 dark:border-blue-400/60 shadow-[0_10px_32px_rgba(37,99,235,0.18)] dark:shadow-[0_0_28px_rgba(59,130,246,0.35)] hover:shadow-[0_14px_38px_rgba(37,99,235,0.28)] dark:hover:shadow-[0_0_36px_rgba(59,130,246,0.55)]'
                    : 'bg-white/90 dark:bg-slate-900/85 border border-zinc-200/90 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-[0_0_22px_rgba(0,0,0,0.45)] hover:border-blue-400/70 hover:shadow-[0_12px_30px_rgba(37,99,235,0.16)] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]'
                }`}
              >
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-blue-600 dark:text-blue-400 mb-3">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {card.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
