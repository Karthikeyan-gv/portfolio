import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';
import { SkillIcon } from '../ui/SkillIcon';

/**
 * Dynamic certifications & awards showcase driven by portfolioData.achievements.
 */
export function AchievementsSection({ sectionMeta, achievementsData }) {
  const certifications = achievementsData?.certifications || [];
  const awards = achievementsData?.awards || [];
  const hasCertifications = certifications.length > 0;
  const hasAwards = awards.length > 0;

  return (
    <section
      id={sectionMeta?.id || 'achievements'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index={sectionMeta?.index} title={sectionMeta?.title} />

      {hasCertifications && (
        <div className={hasAwards ? 'mb-9' : ''}>
          {achievementsData?.certificationsTitle && (
            <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
              {achievementsData.certificationsTitle}
            </h3>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert) => (
              <GlassCard key={cert.title} hoverable className="flex flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-violet-200 sm:text-sm">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {cert.badge && (
                        <span className="rounded-full border border-amber-300/50 bg-amber-400/15 px-3 py-1 font-mono text-[11px] font-medium text-amber-200">
                          {cert.badge}
                        </span>
                      )}

                      {cert.issueDate && (
                        <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-white">
                          {cert.issueDate}
                        </span>
                      )}
                    </div>
                  </div>

                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-[11px] text-violet-200">
                      {achievementsData?.credentialPrefix ? `${achievementsData.credentialPrefix} ` : ''}
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-violet-400/50 underline-offset-4 hover:text-white"
                        >
                          {cert.credentialId} ↗
                        </a>
                      ) : (
                        cert.credentialId
                      )}
                    </p>
                  )}

                  {cert.highlights?.length > 0 && (
                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-white sm:text-sm">
                      {cert.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {cert.skill && (
                  <div className="mt-5 border-t border-violet-400/15 pt-3.5">
                    <span className="glass-pill inline-flex items-center gap-2 rounded-xl px-3 py-1.5 font-mono text-xs text-white">
                      <SkillIcon name={cert.icon || cert.skill} />
                      <span>{cert.skill}</span>
                    </span>
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {hasAwards && (
        <div>
          {achievementsData?.awardsTitle && (
            <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
              {achievementsData.awardsTitle}
            </h3>
          )}

          <div className="grid gap-5">
            {awards.map((item) => (
              <GlassCard key={item.title} hoverable className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h4>
                    {item.issuer && (
                      <p className="mt-1 text-xs font-medium text-violet-200 sm:text-sm">
                        {item.issuer}
                      </p>
                    )}
                  </div>

                  {(item.badge || item.date) && (
                    <div className="flex flex-wrap items-center gap-2">
                      {item.badge && (
                        <span className="rounded-full border border-amber-300/50 bg-amber-400/15 px-3 py-1 font-mono text-[11px] font-medium text-amber-200">
                          {item.badge}
                        </span>
                      )}
                      {item.date && (
                        <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-white">
                          {item.date}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {item.description && (
                  <p className="mt-3 text-sm leading-relaxed text-white">
                    {item.description}
                  </p>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {!hasAwards && !hasCertifications && (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            {achievementsData?.emptyTitle}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            {achievementsData?.emptyMessage}
          </p>
        </GlassCard>
      )}
    </section>
  );
}
