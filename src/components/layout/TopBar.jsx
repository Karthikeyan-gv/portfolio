/**
 * Minimal responsive top bar driven by portfolioData.site & navigation.sections.
 * On Home: keeps top-left clear and renders top-placement quick actions on top-right.
 * Inside sections: shows brandName on top-left and a pinned Back to Home button on top-right.
 */
export function TopBar({
  introStage,
  showHomeNav,
  brandName,
  backHomeLabel,
  topActions = [],
  onNavigate,
}) {
  const introComplete = introStage === 'complete';

  const handleNavClick = (event, id) => {
    event.preventDefault();
    onNavigate?.(id);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6 lg:px-10 lg:py-7">
      {/* Brand identity inside sections only (hidden on Home) */}
      {!showHomeNav && brandName ? (
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className={`inline-flex items-center rounded-full py-1 font-mono text-[11px] font-medium tracking-[0.24em] text-white uppercase transition-[opacity,transform,color] duration-300 hover:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 sm:text-xs ${
            !introComplete
              ? 'pointer-events-none opacity-0 -translate-y-1'
              : 'opacity-100 translate-y-0'
          }`}
          aria-label={`${brandName} Home`}
        >
          {brandName}
        </a>
      ) : (
        <span aria-hidden="true" />
      )}

      {/* Right actions: topActions on Home (desktop pills, mobile plain Contact text), pinned Back to Home inside sections */}
      {introComplete && (
        showHomeNav ? (
          <>
            {/* Mobile Home Top-Right: plain text action(s) with mobileSlot === 'top-right' */}
            <div className="flex items-center gap-4 md:hidden">
              {topActions
                .filter((action) => action.mobileSlot !== 'hero-cta')
                .map((action) => (
                  <a
                    key={action.id}
                    href={`#${action.id}`}
                    onClick={(e) => handleNavClick(e, action.id)}
                    className="px-1.5 py-1 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {action.shortLabel || action.title}
                  </a>
                ))}
            </div>

            {/* Desktop Home Top-Right: original pill buttons */}
            <div className="hidden items-center gap-3 md:flex">
              {topActions.map((action, idx) => {
                const isPrimary = idx === topActions.length - 1;
                return (
                  <a
                    key={action.id}
                    href={`#${action.id}`}
                    onClick={(e) => handleNavClick(e, action.id)}
                    className={
                      isPrimary
                        ? 'rounded-full border border-violet-400/50 bg-violet-500/24 px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:border-violet-300/75 hover:bg-violet-500/38 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
                        : 'glass-pill rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] text-violet-200 uppercase transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
                    }
                  >
                    {action.shortLabel || action.title}
                  </a>
                );
              })}
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate?.('home')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-400/50 bg-violet-500/22 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:border-violet-300/80 hover:bg-violet-500/36 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-4 sm:text-[11px]"
          >
            <span aria-hidden="true">←</span>
            <span>{backHomeLabel}</span>
          </button>
        )
      )}
    </header>
  );
}
