import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  APP_USAGE_STEPS,
  COMPANY,
  PRODUCT,
  PRODUCT_FEATURES,
} from '../data/siteContent';

const FEATURE_ICONS: Record<string, typeof MapPin> = {
  'interactive-map': MapPin,
  'smart-filters': SlidersHorizontal,
  'ai-assistant': Sparkles,
  'verified-details': ShieldCheck,
  'direct-contact': CheckCircle2,
  'instant-access': Zap,
};

export function ProductSection() {
  const [overviewImgError, setOverviewImgError] = useState(false);

  return (
    <section id="product" className="relative z-0 scroll-mt-28 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-14 sm:space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Our Product
          </h2>
        </div>

        {/* 1. Overview: EOSE-style rounded-3xl showcase card */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-slate-900/85 border border-zinc-200/90 dark:border-blue-500/20 shadow-lg shadow-slate-900/5 dark:shadow-[0_0_25px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-blue-400/70 dark:hover:border-blue-400/50">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <a
              href={PRODUCT.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${PRODUCT.name}`}
              className="group rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-black flex items-center justify-center p-4 sm:p-6 aspect-[16/10] transition-transform duration-300 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {!overviewImgError ? (
                <div className="relative w-full aspect-[990/305] overflow-hidden">
                  <img
                    src={COMPANY.productImageSrc}
                    alt="HOMiE — WMSU Rental Finder main logo"
                    referrerPolicy="no-referrer"
                    onError={() => setOverviewImgError(true)}
                    className="absolute left-[-50.81%] top-[-218.69%] w-[202.02%] max-w-none h-auto"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <MapPin className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-2" />
                  <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {PRODUCT.name}
                  </p>
                </div>
              )}
            </a>

            <div className="space-y-4">
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                Featured web
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
                {PRODUCT.name}
              </h3>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {PRODUCT.summary}
              </p>
              <div className="pt-2">
                <a
                  href={PRODUCT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-slate-950 shadow-[0_0_18px_rgba(37,99,235,0.4)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Open HOMiE
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Features: 6-card responsive grid */}
        <div className="space-y-8">
          <div className="text-center sm:text-left">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Features
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.id] ?? MapPin;
              return (
                <div
                  key={feature.id}
                  className="rounded-3xl p-6 bg-white/90 dark:bg-slate-900/85 border border-zinc-200/90 dark:border-white/10 shadow-md shadow-slate-900/5 dark:shadow-[0_0_20px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/70 hover:shadow-[0_12px_28px_rgba(37,99,235,0.16)] dark:hover:shadow-[0_0_28px_rgba(59,130,246,0.35)] space-y-3"
                >
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. How to use it: 6-step numbered list in 2 columns */}
        <div className="rounded-3xl p-6 sm:p-10 bg-white/90 dark:bg-slate-900/85 border border-zinc-200/90 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-[0_0_24px_rgba(0,0,0,0.45)] space-y-8">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              How to use it
            </h3>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {APP_USAGE_STEPS.map((item, index) => (
              <li key={item.title} className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-500 text-white dark:text-slate-950 font-display text-sm font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5 shadow-[0_0_12px_rgba(37,99,235,0.45)]">
                  {index + 1}
                </span>
                <div className="space-y-1">
                  <h4 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* 4. Watch the tutorial: Embedded YouTube tutorial video */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-slate-900/85 border border-zinc-200/90 dark:border-white/10 shadow-lg shadow-slate-900/5 dark:shadow-[0_0_24px_rgba(0,0,0,0.45)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Watch the tutorial
            </h3>
            <a
              href={PRODUCT.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
            >
              Open on YouTube
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-zinc-900 aspect-video">
            <iframe
              src={PRODUCT.youtubeEmbedUrl}
              title="HOMiE — WMSU Rental Finder tutorial video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
