import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Clean, zero-repetition Resume section featuring Download / Open Tab actions
 * and a glass-framed inline PDF viewer on desktop.
 */
export function ResumeSection({ resume, onBackHome }) {
  const pdfPath = resume?.pdfPath || '/resume.pdf';
  const fileName = resume?.fileName || 'KARTHIKEYAN_Resume.pdf';

  return (
    <section
      id="resume"
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index="08" title="Resume" onBackHome={onBackHome} />

      <div className="space-y-5">
        {/* Resume Action Card */}
        <GlassCard hoverable className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-violet-200 uppercase">
                <span>PDF Document</span>
              </div>

              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {resume?.title || 'Curriculum Vitae'}
              </h3>

              {resume?.subtitle && (
                <p className="mt-1 font-mono text-xs text-violet-200 sm:text-sm">
                  {resume.subtitle}
                </p>
              )}

              {resume?.summary && (
                <p className="mt-3.5 text-sm leading-relaxed text-white">
                  {resume.summary}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
              <a
                href={pdfPath}
                download={fileName}
                className="inline-flex items-center gap-2 rounded-full border border-violet-400/60 bg-violet-500/28 px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:border-violet-300 hover:bg-violet-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>Download PDF</span>
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill rounded-full px-5 py-3 font-mono text-xs tracking-[0.16em] text-violet-200 uppercase transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                Open Tab ↗
              </a>
            </div>
          </div>
        </GlassCard>

        {/* Direct Desktop PDF Preview */}
        <GlassCard className="hidden overflow-hidden p-3 md:block">
          <iframe
            src={pdfPath}
            title={resume?.title || 'KARTHIKEYAN G Resume PDF'}
            className="h-[580px] w-full rounded-xl border border-violet-400/20 bg-white"
          />
        </GlassCard>
      </div>
    </section>
  );
}
