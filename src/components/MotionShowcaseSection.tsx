import '@hyperframes/player';
import { useEffect, useState } from 'react';
import { CheckCircle, PlayCircle } from '@phosphor-icons/react';
import { SITE_CONTENT } from '../content/site';

export function MotionShowcaseSection() {
  const { motion } = SITE_CONTENT;
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return (
    <section
      id="motion"
      data-section-reveal
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight leading-[1.08] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
            {motion.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {motion.lead}
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {motion.scenes.map((scene, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={scene.id}
                data-card-reveal
                className="surface-card overflow-hidden rounded-[24px] p-3 sm:p-4"
              >
                <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                  <div className={reversed ? 'lg:order-2 lg:col-span-8' : 'lg:col-span-8'}>
                    <div className="overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-page)]">
                      <hyperframes-player
                        src={scene.src}
                        width={1280}
                        height={720}
                        autoplay={!reducedMotion ? true : undefined}
                        loop
                        muted
                        controls
                        assets-loading-ui="none"
                        className="block aspect-video w-full bg-[var(--bg-page)]"
                      />
                    </div>
                  </div>

                  <div
                    className={
                      reversed
                        ? 'space-y-4 p-3 sm:p-5 lg:order-1 lg:col-span-4'
                        : 'space-y-4 p-3 sm:p-5 lg:col-span-4'
                    }
                  >
                    <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-accent-soft)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent)]">
                      <PlayCircle size={15} weight="fill" aria-hidden="true" />
                      <span>{scene.badge}</span>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-tight leading-snug text-[var(--text-primary)]">
                      {scene.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {scene.description}
                    </p>

                    <ul className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-primary)]">
                      {scene.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle
                            size={16}
                            weight="regular"
                            className="mt-0.5 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
