/**
 * Minimal responsive top bar driven by portfolioData.site & navigation.sections.
 * On Home (all devices): keeps top-left clear and slides plain-text Contact smoothly down from the top edge.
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
          className={`inline-flex items-center rounded-full py-1 font-mono text-[11px] font-medium tracking-[0.24em] text-white uppercase transition-opacity duration-300 hover:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 sm:text-xs ${
            !introComplete ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          aria-label={`${brandName} Home`}
        >
          {brandName}
        </a>
      ) : (
        <span aria-hidden="true" />
      )}

      {/* Right actions: Home Contact slides down from top edge without layout shift */}
      <div className="relative flex min-h-[2.25rem] items-center justify-end">
        <div
          aria-hidden={!showHomeNav}
          style={{
            transform: showHomeNav ? 'translate3d(0, 0, 0)' : 'translate3d(0, -88px, 0)',
            opacity: showHomeNav ? 1 : 0,
            transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
          }}
          className={`absolute inset-y-0 right-0 flex items-center gap-4 md:mr-4 lg:mr-8 ${
            showHomeNav ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {topActions
            .filter((action) => action.edgeSlot !== 'hero-cta')
            .map((action) => (
              <a
                key={action.id}
                href={`#${action.id}`}
                tabIndex={showHomeNav ? 0 : -1}
                onClick={(e) => handleNavClick(e, action.id)}
                className="px-2 py-1 text-sm font-medium whitespace-nowrap tracking-[0.12em] text-white/95 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px]"
              >
                {action.shortLabel || action.title}
              </a>
            ))}
        </div>

        {introComplete && !showHomeNav && (
          <button
            type="button"
            onClick={() => onNavigate?.('home')}
            className="cta-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white uppercase transition-[border-color,box-shadow,background] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:px-4 sm:text-[11px]"
          >
            <span aria-hidden="true">←</span>
            <span>{backHomeLabel}</span>
          </button>
        )}
      </div>
    </header>
  );
}
