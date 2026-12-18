import { Browsers, Check, Sparkle, SquaresFour, Storefront } from '@phosphor-icons/react';
import { SITE_CONTENT, type ServiceFormat } from '../content/site';

const ICON_MAP: Record<ServiceFormat['icon'], typeof Browsers> = {
  browsers: Browsers,
  storefront: Storefront,
  sparkle: Sparkle,
  squares: SquaresFour,
};

const SPAN_CLASSES = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
] as const;

export function ServicesSection() {
  const { services } = SITE_CONTENT;

  return (
    <section
      id="services"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
            {services.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
            {services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {services.lead}
          </p>
        </div>

        <div data-stagger-group className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {services.items.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const spanClass = SPAN_CLASSES[index] ?? 'lg:col-span-6';
            const surfaceClass =
              service.variant === 'accent'
                ? 'surface-accent'
                : service.variant === 'subtle'
                  ? 'surface-subtle'
                  : service.variant === 'graphic'
                    ? 'surface-vibrant'
                    : 'surface-card';

            const isVibrant = service.variant === 'graphic';
            const isHorizontal = index === 0 || index === 3;

            return (
              <article
                key={service.id}
                data-card-reveal
                className={`${spanClass} ${surfaceClass} flex flex-col justify-between rounded-[24px] p-6 sm:p-8`}
              >
                <div className={isHorizontal ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start' : ''}>
                  <div className={isHorizontal ? 'lg:col-span-6' : ''}>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={
                          isVibrant
                            ? 'inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white'
                            : 'inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent)]'
                        }
                      >
                        <Icon size={20} weight="regular" aria-hidden="true" />
                      </span>
                      <span
                        className={
                          isVibrant
                            ? 'font-mono text-xs uppercase tracking-[0.14em] text-white/80'
                            : 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]'
                        }
                      >
                        {service.number} / {service.subtitle}
                      </span>
                    </div>

                    <h3
                      className={
                        isVibrant
                          ? 'mt-5 text-2xl font-semibold tracking-tight leading-snug text-white'
                          : 'mt-5 text-2xl font-semibold tracking-tight leading-snug text-[var(--text-primary)]'
                      }
                    >
                      {service.title}
                    </h3>
                    <p
                      className={
                        isVibrant
                          ? 'mt-3 max-w-[54ch] text-sm leading-relaxed text-white/90 sm:text-base'
                          : 'mt-3 max-w-[54ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base'
                      }
                    >
                      {service.description}
                    </p>
                  </div>

                  <ul
                    className={
                      isHorizontal
                        ? isVibrant
                          ? 'space-y-3 border-t border-white/20 pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                          : 'space-y-3 border-t border-[var(--border-subtle)] pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                        : isVibrant
                          ? 'mt-6 space-y-2.5 border-t border-white/20 pt-5'
                          : 'mt-6 space-y-2.5 border-t border-[var(--border-subtle)] pt-5'
                    }
                  >
                    {service.deliverables.map((point) => (
                      <li
                        key={point}
                        className={
                          isVibrant
                            ? 'flex items-start gap-2.5 text-sm leading-snug text-white'
                            : 'flex items-start gap-2.5 text-sm leading-snug text-[var(--text-primary)]'
                        }
                      >
                        <Check
                          size={16}
                          weight="bold"
                          className={
                            isVibrant
                              ? 'mt-0.5 shrink-0 text-white'
                              : 'mt-0.5 shrink-0 text-[var(--accent)]'
                          }
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
