import { ArrowRight } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function Hero() {
  const { hero, cta } = SITE_CONTENT;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-10 pb-16 sm:pt-14 lg:pt-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[360px] w-[360px] rounded-full bg-[var(--bg-accent-soft)] blur-3xl sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-7">
          <p
            data-hero-reveal
            className="mb-5 inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)]"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--accent-bright)]" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1
            data-hero-reveal
            className="max-w-[16ch] text-[2.35rem] font-semibold tracking-[-0.035em] leading-[1.03] text-[var(--text-primary)] sm:text-5xl lg:text-[4rem]"
          >
            {hero.headline}
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {hero.subtext}
          </p>

          <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-medium text-[var(--accent-fg)] shadow-[0_12px_28px_-12px_rgba(197,77,24,0.65)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98] whitespace-nowrap"
            >
              <span>{cta.primaryLabel}</span>
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </a>

            <a
              href="#cases"
              className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] active:scale-[0.98] whitespace-nowrap"
            >
              {cta.secondaryLabel}
            </a>
          </div>
        </div>

        <div data-hero-reveal className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[340px] sm:max-w-[420px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-36 w-36 rounded-[28px] bg-[var(--accent-bright)] sm:-right-4 sm:-bottom-4 sm:h-44 sm:w-44"
            />
            <div className="surface-card relative overflow-hidden rounded-[28px]">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
