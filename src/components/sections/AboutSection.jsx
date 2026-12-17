import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Dynamic About Me section ("Behind the Code.") driven entirely by portfolioData.about.
 */
export function AboutSection({ sectionMeta, about }) {
  const profileImage = about?.profileImage;
  const hasContent =
    about &&
    (about.paragraphs?.length > 0 || about.lead || about.mission || profileImage);

  return (
    <section
      id={sectionMeta?.id || 'about'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader
        index={sectionMeta?.index}
        title={sectionMeta?.title}
        subtitle={about?.subtitle}
      />

      {hasContent ? (
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Portrait & Core Identity Card */}
          <div className="lg:col-span-4">
            <GlassCard hoverable className="p-5 sm:p-6">
              {profileImage && (
                <div className="mx-auto mb-5 max-w-[240px] overflow-hidden rounded-2xl border border-violet-400/35 shadow-[0_12px_30px_rgba(0,0,0,0.45)] lg:max-w-none">
                  <img
                    src={profileImage}
                    alt={about?.profileAlt || about?.fullName || sectionMeta?.title}
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover object-top"
                  />
                </div>
              )}

              <div className="text-center lg:text-left">
                {about?.fullName && (
                  <h3 className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                    {about.fullName}
                  </h3>
                )}

                {about?.headline && (
                  <p className="mt-1 font-mono text-xs tracking-[0.12em] text-violet-200 uppercase">
                    {about.headline}
                  </p>
                )}

                {about?.mission && (
                  <p className="mt-4 text-sm leading-relaxed text-white">
                    {about.mission}
                  </p>
                )}

                {about?.motto && (
                  <div className="mt-5 rounded-xl border border-violet-400/25 bg-violet-500/12 px-4 py-3">
                    <p className="font-mono text-xs leading-relaxed text-white">
                      &ldquo;{about.motto}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Narrative & Highlights */}
          <div className="space-y-5 lg:col-span-8">
            <GlassCard hoverable className="p-6 sm:p-8">
              {about?.storyTitle && (
                <h3 className="mb-4 font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
                  {about.storyTitle}
                </h3>
              )}

              {about?.lead && (
                <p className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  {about.lead}
                </p>
              )}

              {about?.paragraphs?.length > 0 && (
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-white sm:text-[15px]">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}

              {about?.closingStatement && (
                <blockquote className="mt-6 border-l-2 border-violet-400 pl-4 text-sm font-semibold leading-relaxed text-white sm:text-base">
                  {about.closingStatement}
                </blockquote>
              )}
            </GlassCard>

            {about?.highlights?.length > 0 && (
              <GlassCard className="p-5 sm:p-6">
                {about?.highlightsTitle && (
                  <p className="mb-3 font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
                    {about.highlightsTitle}
                  </p>
                )}
                <div className="flex flex-wrap gap-2.5">
                  {about.highlights.map((item) => (
                    <span
                      key={item}
                      className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            {about?.emptyTitle}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            {about?.emptyMessage}
          </p>
        </GlassCard>
      )}
    </section>
  );
}
