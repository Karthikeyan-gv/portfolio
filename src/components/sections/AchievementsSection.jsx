import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';
import { SkillIcon } from '../ui/SkillIcon';

/**
 * Recruiter-focused section highlighting verified technical certifications
 * in a balanced 2x2 grid followed by competition awards & recognition.
 */
export function AchievementsSection({ achievements, certifications, onBackHome }) {
  const hasAchievements = achievements?.length > 0;
  const hasCertifications = certifications?.length > 0;

  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader
        index="07"
        title="Achievements & Certifications"
        onBackHome={onBackHome}
      />

      {hasCertifications && (
        <div className={hasAchievements ? 'mb-9' : ''}>
          <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
            Verified Certifications
          </h3>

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
                      Credential ID: {cert.credentialId}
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
                      <SkillIcon name={cert.skill} />
                      <span>{cert.skill}</span>
                    </span>
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {hasAchievements && (
        <div>
          <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
            Awards &amp; Recognition
          </h3>

          <div className="grid gap-5">
            {achievements.map((item) => (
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

      {!hasAchievements && !hasCertifications && (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            Section Ready · Achievements &amp; Certifications
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            Share your awards, competition prizes, and verified certifications to populate this section.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
