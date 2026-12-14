import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Academic education section placing CGPA / Grade directly beneath the college/school name.
 */
export function EducationSection({ education, onBackHome }) {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index="06" title="Education" onBackHome={onBackHome} />

      {education?.length > 0 ? (
        <div className="grid gap-6">
          {education.map((edu, idx) => (
            <GlassCard key={`${edu.college}-${idx}`} hoverable className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-200 sm:text-base">
                    {edu.college}
                  </p>
                  {(edu.scoreLabel || edu.cgpa) && (
                    <div className="mt-3">
                      <span className="inline-flex rounded-full border border-violet-400/45 bg-violet-500/20 px-3.5 py-1 font-mono text-xs font-medium text-white">
                        {edu.scoreLabel || `CGPA: ${edu.cgpa}`}
                      </span>
                    </div>
                  )}
                </div>

                {edu.duration && (
                  <span className="glass-pill rounded-full px-3.5 py-1 font-mono text-xs text-white">
                    {edu.duration}
                  </span>
                )}
              </div>

              {edu.achievements?.length > 0 && (
                <ul className="mt-5 space-y-1.5 text-sm text-white">
                  {edu.achievements.map((ach) => (
                    <li key={ach} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              )}
            </GlassCard>
          ))}
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            Section Ready · Education
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            Share your degree, college, academic duration, CGPA, and achievements to display your academic background here.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
