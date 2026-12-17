/**
 * Minimal responsive top bar driven by portfolioData.site & navigation.sections.
 * On Home (all devices): keeps top-left clear and shows plain-text Contact at top-right.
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
    <header className="fixed top-0 right-0 left-0 z-30 flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6 md:px-10 lg:px-14 lg:py-8">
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

      {/* Right actions: plain-text top-right action on Home across all devices, pinned Back to Home inside sections */}
      {introComplete && (
        showHomeNav ? (
          <div className="flex items-center gap-4 md:mr-4 lg:mr-8">
            {topActions
              .filter((action) => action.edgeSlot !== 'hero-cta')
              .map((action) => (
                <a
                  key={action.id}
                  href={`#${action.id}`}
                  onClick={(e) => handleNavClick(e, action.id)}
                  className="px-2 py-1 text-sm font-medium tracking-[0.12em] text-white/95 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px]"
                >
                  {action.shortLabel || action.title}
                </a>
              ))}
          </div>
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
