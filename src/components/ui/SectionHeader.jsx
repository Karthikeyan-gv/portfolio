/**
 * Consistent section header with monospace index, display title, and violet accent rule.
 * Return-to-Home lives pinned in TopBar so it stays visible at any scroll position.
 */
export function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="mb-3 flex items-center gap-3">
        <span className="glass-pill inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.22em] text-violet-300 uppercase">
          {index}
        </span>
        <span className="h-px w-14 bg-gradient-to-r from-violet-400/60 to-transparent sm:w-24" />
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
