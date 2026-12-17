import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Dynamic professional experience timeline driven by portfolioData.experience.
 */
export function ExperienceSection({ sectionMeta, experienceData }) {
  const items = experienceData?.items || [];

  return (
    <section
      id={sectionMeta?.id || 'experience'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index={sectionMeta?.index} title={sectionMeta?.title} />

      {items.length > 0 ? (
        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-gradient-to-b before:from-violet-400/60 before:via-violet-500/25 before:to-transparent sm:before:left-4">
          {items.map((item, idx) => (
            <div key={`${item.organization}-${idx}`} className="relative pl-9 sm:pl-12">
              <span
                aria-hidden="true"
                className="absolute top-6 left-[7px] h-2.5 w-2.5 rounded-full border border-violet-300 bg-violet-500 sm:left-[11px]"
              />

              <GlassCard hoverable className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-violet-200">
                      {item.organization}
                    </p>
                    {item.location && (
                      <p className="mt-0.5 font-mono text-[11px] text-white">
                        {item.location}
                      </p>
                    )}
                  </div>
                  {item.duration && (
                    <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-white">
                      {item.duration}
                    </span>
                  )}
                </div>

                {item.summary && (
                  <p className="mt-4 text-sm leading-relaxed text-white">
                    {item.summary}
                  </p>
                )}

                {item.responsibilities?.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.achievements?.length > 0 && (
                  <ul className="mt-4 space-y-1 text-xs text-violet-200 sm:text-sm">
                    {item.achievements.map((ach) => (
                      <li key={ach}>• {ach}</li>
                    ))}
                  </ul>
                )}

                {(item.technologies?.length > 0 || item.credentialLine) && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-violet-400/15 pt-4">
                    {item.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-violet-400/25 bg-violet-500/12 px-3 py-1 font-mono text-[11px] text-violet-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.credentialLine && (
                      item.credentialUrl ? (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[11px] text-violet-200 underline decoration-violet-400/50 underline-offset-4 transition-colors hover:text-white"
                        >
                          {item.credentialLine} ↗
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-violet-200">
                          {item.credentialLine}
                        </span>
                      )
                    )}
                  </div>
                )}
              </GlassCard>
            </div>
          ))}
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            {experienceData?.emptyTitle}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            {experienceData?.emptyMessage}
          </p>
        </GlassCard>
      )}
    </section>
  );
}
