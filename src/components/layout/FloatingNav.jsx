import { useEffect, useState } from 'react';

/**
 * Bottom Floating Glass Dock for desktop and compact expandable glass drawer for mobile.
 * Visible ONLY on the Home page, listing the core discovery sections without duplicating
 * Home, Resume, or Contact from the top bar.
 */
export function FloatingNav({
  sections,
  visible,
  mobileExploreLabel,
  mobileOpenLabel,
  mobileCloseLabel,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!visible) {
      setMobileOpen(false);
    }
  }, [visible]);

  const handleNavigate = (id) => {
    setMobileOpen(false);
    onNavigate?.(id);
  };

  return (
    <nav
      aria-label="Portfolio sections"
      aria-hidden={!visible}
      className={`fixed right-0 bottom-4 left-0 z-40 flex flex-col items-center px-4 transition-[opacity,transform] duration-300 ease-out sm:bottom-6 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Mobile Expandable Glass Drawer */}
      {mobileOpen && visible && (
        <div className="glass-surface mb-3 w-full max-w-sm rounded-2xl p-3 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {sections.map((section, idx) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavigate(section.id)}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-transparent px-3 py-2.5 text-left text-xs font-medium text-white transition-colors duration-200 hover:border-violet-400/25 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span className="font-mono text-[10px] text-violet-200">
                  {section.index || String(idx + 1).padStart(2, '0')}
                </span>
                <span className="truncate">{section.shortLabel || section.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Compact Dock Pill */}
      <div className="glass-surface flex w-full max-w-xs items-center justify-between rounded-full px-4 py-2 md:hidden">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-400" />
          <span className="text-xs font-medium tracking-wide text-white">
            {mobileExploreLabel}
          </span>
        </div>

        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="glass-pill flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider text-violet-200 uppercase transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <span>{mobileOpen ? mobileCloseLabel : mobileOpenLabel}</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className={`transition-transform duration-200 ${
              mobileOpen ? 'rotate-45' : ''
            }`}
          >
            {mobileOpen ? (
              <path
                d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M1.5 3.5H10.5M1.5 6H10.5M1.5 8.5H10.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Desktop Bottom Floating Glass Dock (single clean row) */}
      <div className="glass-surface hidden max-w-[calc(100vw-2rem)] items-center justify-center gap-1 rounded-full p-1.5 md:flex">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(section.id)}
            className="relative flex cursor-pointer items-center rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white/95 transition-colors duration-200 hover:bg-white/[0.08] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:px-4"
          >
            <span>{section.shortLabel || section.title}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
