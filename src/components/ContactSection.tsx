import { useState } from 'react';
import { ArrowUpRight, Check, Copy, PaperPlaneTilt, Phone } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function ContactSection() {
  const { brand, contact, cta } = SITE_CONTENT;
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(brand.maxPhoneRaw);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const textarea = document.createElement('textarea');
      textarea.value = brand.maxPhoneRaw;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(textarea);
    }

    setCopied(ok);
    if (ok) {
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="surface-vibrant relative overflow-hidden rounded-[28px] p-6 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-white/80">
                {brand.role} · {brand.city}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-[1.06] text-white sm:text-4xl lg:text-[2.85rem]">
                {contact.heading}
              </h2>
              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-white/90 sm:text-lg">
                {contact.lead}
              </p>
              <p className="mt-4 text-sm text-white/75">{contact.responseNote}</p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <a
                href={brand.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-[68px] items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 text-[var(--text-primary)] shadow-[0_18px_36px_-18px_rgba(20,21,26,0.45)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent)]">
                    <PaperPlaneTilt size={20} weight="fill" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Telegram · {cta.primaryLabel}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                      {brand.telegramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={20}
                  weight="bold"
                  className="shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/25 bg-white/12 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <Phone size={20} weight="regular" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/75">
                      Мессенджер MAX
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-white sm:text-lg">
                      {brand.maxPhoneDisplay}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-accent-soft)] active:scale-[0.98] whitespace-nowrap"
                >
                  {copied ? (
                    <Check size={16} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                  ) : (
                    <Copy size={16} weight="regular" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Номер скопирован' : 'Скопировать номер'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--text-secondary)] sm:text-left">
          {brand.trustLine}
        </p>
      </div>
    </section>
  );
}
