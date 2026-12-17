import { ContactIcon } from '../ui/ContactIcon';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';
import { SkillIcon } from '../ui/SkillIcon';

/**
 * Categorized glassmorphism skills & tools showcase with inline vector logos
 * and verified coding profile links, driven dynamically by portfolioData.skills.
 */
export function SkillsSection({ sectionMeta, skillsData }) {
  const categories = skillsData?.categories || [];
  const codingProfiles = skillsData?.codingProfiles || [];
  const profileHeading =
    codingProfiles.length === 1
      ? skillsData?.codingProfileSingularTitle
      : skillsData?.codingProfilePluralTitle;

  return (
    <section
      id={sectionMeta?.id || 'skills'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index={sectionMeta?.index} title={sectionMeta?.title} />

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {categories.map((group) => (
          <GlassCard key={group.category} hoverable className="flex flex-col p-5 sm:p-6">
            <h3 className="mb-3.5 font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
              {group.category}
            </h3>

            {group.items?.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="glass-pill inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white sm:text-sm"
                  >
                    <SkillIcon name={skill} />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-white">
                {skillsData?.emptyCategoryPrefix} {group.category.toLowerCase()}.
              </p>
            )}
          </GlassCard>
        ))}
      </div>

      {codingProfiles.length > 0 && (
        <div className="mt-7 sm:mt-8">
          {profileHeading && (
            <h3 className="mb-3.5 font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
              {profileHeading}
            </h3>
          )}

          <div
            className={
              codingProfiles.length === 1
                ? 'grid max-w-md gap-4'
                : 'grid gap-4 sm:grid-cols-2'
            }
          >
            {codingProfiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <GlassCard hoverable className="flex h-full flex-col justify-between p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                        <ContactIcon label={profile.icon || profile.label} />
                      </span>
                      <div>
                        <span className="block font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
                          {profile.label}
                        </span>
                        {profile.hint && (
                          <span className="block text-[11px] text-white/80">
                            {profile.hint}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-violet-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-3.5 truncate text-xs font-medium text-white sm:text-sm">
                    {profile.display || profile.url}
                  </p>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
