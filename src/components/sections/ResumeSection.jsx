import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Dynamic Resume section driven by portfolioData.resume.
 */
export function ResumeSection({ sectionMeta, resumeData }) {
  const pdfPath = resumeData?.pdfPath;
  const fileName = resumeData?.fileName;

  return (
    <section
      id={sectionMeta?.id || 'resume'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index={sectionMeta?.index} title={sectionMeta?.title} />

      <div className="space-y-5">
        {/* Resume Action Card */}
        <GlassCard hoverable className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              {resumeData?.badge && (
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-violet-200 uppercase">
                  <span>{resumeData.badge}</span>
                </div>
              )}

              {resumeData?.title && (
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {resumeData.title}
                </h3>
              )}

              {resumeData?.subtitle && (
                <p className="mt-1 font-mono text-xs text-violet-200 sm:text-sm">
                  {resumeData.subtitle}
                </p>
              )}

              {resumeData?.summary && (
                <p className="mt-3.5 text-sm leading-relaxed text-white">
                  {resumeData.summary}
                </p>
              )}
            </div>

            {pdfPath && (
              <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                {resumeData?.downloadLabel && (
                  <a
                    href={pdfPath}
                    download={fileName}
                    className="inline-flex items-center gap-2 rounded-full border border-violet-400/60 bg-violet-500/28 px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:border-violet-300 hover:bg-violet-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <span>{resumeData.downloadLabel}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                )}

                {resumeData?.openTabLabel && (
                  <a
                    href={pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill rounded-full px-5 py-3 font-mono text-xs tracking-[0.16em] text-violet-200 uppercase transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {resumeData.openTabLabel}
                  </a>
                )}
              </div>
            )}
          </div>
        </GlassCard>

        {/* Direct Desktop PDF Preview */}
        {pdfPath && (
          <GlassCard className="hidden overflow-hidden p-3 md:block">
            <iframe
              src={pdfPath}
              title={resumeData?.title || sectionMeta?.title}
              className="h-[580px] w-full rounded-xl border border-violet-400/20 bg-white"
            />
          </GlassCard>
        )}
      </div>
    </section>
  );
}
