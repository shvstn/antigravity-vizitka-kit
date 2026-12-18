import { Check } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function AboutSection() {
  const { about } = SITE_CONTENT;

  return (
    <section
      id="about"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight leading-[1.08] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
              {about.heading}
            </h2>

            <ul className="mt-8 space-y-3.5 border-t border-[var(--border-subtle)] pt-6">
              {about.principles.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-snug text-[var(--text-primary)] sm:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-accent-soft)] text-[var(--accent)]"
                  >
                    <Check size={12} weight="bold" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-lg leading-relaxed font-medium text-[var(--text-primary)] sm:text-xl">
              {about.lead}
            </p>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {about.body}
            </p>
          </div>
        </div>

        <dl
          data-stagger-group
          className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--border-subtle)] pt-10 lg:grid-cols-4 lg:gap-8"
        >
          {about.metrics.map((metric, idx) => (
            <div
              key={metric.value}
              data-card-reveal
              className={
                idx === 0
                  ? 'flex flex-col gap-2'
                  : 'flex flex-col gap-2 sm:border-l sm:border-[var(--border-subtle)] sm:pl-6 lg:pl-8'
              }
            >
              <dt className="font-display text-4xl font-semibold tracking-[-0.03em] text-[var(--accent)] sm:text-5xl lg:text-[3.25rem]">
                {metric.value}
              </dt>
              <dd className="max-w-[26ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
