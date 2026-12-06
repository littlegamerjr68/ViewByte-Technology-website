import { useState } from 'react';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be restricted; mailto/tel links remain clickable.
    }
  };

  const contactItems = [
    {
      id: 'email' as const,
      icon: Mail,
      value: COMPANY.email,
      href: `mailto:${COMPANY.email}`,
      copyLabel: 'Copy email address',
      extraClass: 'truncate',
    },
    {
      id: 'phone' as const,
      icon: Phone,
      value: COMPANY.phone,
      href: COMPANY.phoneHref,
      copyLabel: 'Copy phone number',
      extraClass: 'tabular-nums',
    },
  ];

  return (
    <section id="contact" className="relative z-0 scroll-mt-28 py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Company Logo */}
          <div className="md:col-span-5 flex justify-center">
            <img
              src={COMPANY.logoSrc}
              alt={`${COMPANY.name} logo`}
              referrerPolicy="no-referrer"
              className="w-48 h-48 sm:w-64 sm:h-64 rounded-full object-contain p-4 bg-white border-2 border-blue-300 dark:border-blue-400/60 shadow-[0_0_32px_rgba(37,99,235,0.3)] dark:shadow-[0_0_38px_rgba(59,130,246,0.45)]"
            />
          </div>

          {/* Contact Card */}
          <div className="md:col-span-7">
            <div className="rounded-3xl p-6 sm:p-10 bg-white/90 dark:bg-slate-900/85 border border-zinc-200/90 dark:border-blue-500/20 shadow-lg shadow-slate-900/5 dark:shadow-[0_0_26px_rgba(0,0,0,0.45)] space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white text-center md:text-left">
                Contact Us
              </h2>

              <div className="space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedField === item.id;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-50/90 dark:bg-slate-950/60 border border-zinc-200/90 dark:border-white/10 transition-transform duration-200 hover:translate-x-1"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                        <a
                          href={item.href}
                          className={`text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 ${item.extraClass}`}
                        >
                          {item.value}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.value, item.id)}
                        aria-label={item.copyLabel}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border border-zinc-200 dark:border-white/15 bg-white dark:bg-slate-800 text-zinc-700 dark:text-zinc-200 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors cursor-pointer shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
