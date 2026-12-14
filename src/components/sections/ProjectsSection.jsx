import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Responsive project showcase featuring an uncropped browser-framed preview,
 * crisp technical highlights, tech stack pills, and GitHub / Live Demo actions.
 */
export function ProjectsSection({ projects, onBackHome }) {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index="04" title="Projects" onBackHome={onBackHome} />

      {projects?.length > 0 ? (
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6">
          {projects.map((project) => (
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
                    {(project.liveUrl || project.githubUrl) && (
                      <span className="truncate pl-3 font-mono text-[10px] text-violet-200/85">
                        {(project.liveUrl || project.githubUrl)
                          .replace(/^https?:\/\//, '')
                          .replace(/\/$/, '')}
                      </span>
                    )}
                  </div>

                  {/* Full uncropped screenshot */}
                  <img
                    src={project.screenshot}
                    alt={`${project.name} screenshot`}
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

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-pill rounded-full px-4 py-2 font-mono text-xs text-violet-200 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          GitHub ↗
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-violet-400/55 bg-violet-500/25 px-4 py-2 font-mono text-xs text-white transition-colors hover:bg-violet-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          Live Demo ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            Section Ready · Projects
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            Share your projects (name, description, technologies, features, screenshots, GitHub &amp; live demo links) to populate this showcase.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
