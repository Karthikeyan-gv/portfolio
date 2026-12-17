import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Responsive project showcase featuring an uncropped browser-framed preview,
 * plain-English highlights, tech stack pills, and dynamic action links.
 */
export function ProjectsSection({ sectionMeta, projectsData }) {
  const items = projectsData?.items || [];

  return (
    <section
      id={sectionMeta?.id || 'projects'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index={sectionMeta?.index} title={sectionMeta?.title} />

      {items.length > 0 ? (
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6">
          {items.map((project) => {
            const actionLinks =
              project.links?.length > 0
                ? project.links
                : [
                    project.githubUrl && {
                      label: project.githubLabel || projectsData?.githubLabel,
                      url: project.githubUrl,
                      primary: false,
                    },
                    project.liveUrl && {
                      label: project.liveLabel || projectsData?.liveLabel,
                      url: project.liveUrl,
                      primary: true,
                    },
                  ].filter(Boolean);

            const previewUrl =
              project.previewUrl || project.liveUrl || project.githubUrl || actionLinks[0]?.url;

            return (
              <GlassCard
                key={project.name}
                hoverable
                className="group flex flex-col overflow-hidden p-5 sm:p-6"
              >
                {project.screenshot && (
                  <div className="mb-5 overflow-hidden rounded-xl border border-violet-400/25 bg-[#090711]">
                    {/* Subtle browser chrome bar */}
                    <div className="flex items-center justify-between border-b border-violet-400/15 bg-white/[0.03] px-3.5 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                      </div>
                      {previewUrl && (
                        <span className="truncate pl-3 font-mono text-[10px] text-violet-200/85">
                          {previewUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        </span>
                      )}
                    </div>

                    {/* Full uncropped screenshot */}
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt || `${project.name} screenshot`}
                      loading="lazy"
                      className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {project.name}
                    </h3>
                    {project.date && (
                      <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-white">
                        {project.date}
                      </span>
                    )}
                  </div>

                  {project.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-white">
                      {project.description}
                    </p>
                  )}

                  {project.features?.length > 0 && (
                    <ul className="mt-4 grid gap-2 text-xs leading-relaxed text-white sm:grid-cols-2 sm:text-[13px]">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {(project.technologies?.length > 0 || actionLinks.length > 0) && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-violet-400/15 pt-4">
                      {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-violet-400/25 bg-violet-500/12 px-3 py-1 font-mono text-[11px] text-violet-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {actionLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2.5">
                          {actionLinks.map((link) => (
                            <a
                              key={`${link.label}-${link.url}`}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={
                                link.primary
                                  ? 'rounded-full border border-violet-400/55 bg-violet-500/25 px-4 py-2 font-mono text-xs text-white transition-colors hover:bg-violet-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
                                  : 'glass-pill rounded-full px-4 py-2 font-mono text-xs text-violet-200 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
                              }
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            {projectsData?.emptyTitle}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            {projectsData?.emptyMessage}
          </p>
        </GlassCard>
      )}
    </section>
  );
}
