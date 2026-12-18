import { ArrowUpRight } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function CasesSection() {
  const { cases, brand } = SITE_CONTENT;
  const featured = cases.items.find((item) => item.featured) ?? cases.items[0];
  const secondary = cases.items.filter((item) => item.id !== featured.id);

  return (
    <section
      id="cases"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight leading-[1.08] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
              {cases.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {cases.lead}
            </p>
          </div>

          <a
            href={brand.portfolioChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] whitespace-nowrap sm:self-auto"
          >
            <span>{cases.channelCta}</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>

        <article
          data-card-reveal
          className="surface-card mt-12 overflow-hidden rounded-[24px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="bg-[var(--bg-subtle)] lg:col-span-7">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                loading="lazy"
                className="aspect-[16/10] h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
                  {featured.number} / {featured.category}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight leading-snug text-[var(--text-primary)] sm:text-[1.75rem]">
                  {featured.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {featured.summary}
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap gap-2">
                  {featured.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
                >
                  <span>{featured.liveLabel}</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        <div data-stagger-group className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondary.map((item, idx) => {
            const isLastOdd = secondary.length % 2 === 1 && idx === secondary.length - 1;
            return (
              <article
                key={item.id}
                data-card-reveal
                className={`surface-card flex flex-col justify-between rounded-[24px] p-6 sm:p-8 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--accent)]">
                      {item.number}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight leading-snug text-[var(--text-primary)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <a
                    href={brand.portfolioChannelUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] whitespace-nowrap"
                  >
                    <span>Смотреть в канале</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
