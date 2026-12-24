/**
 * Minimal responsive top bar driven by portfolioData.site & navigation.sections.
 * On Home (all devices): slides the glass K logo in at top-left and plain-text Contact at top-right.
 * Inside sections: hides Home logo, shows brandName on top-left and pinned Back to Home on top-right.
 */
export function TopBar({
  introStage,
  showHomeNav,
  brandName,
  brandLogo,
  brandLogoAlt,
  backHomeLabel,
  logo,
  logoAlt,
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
      {/* Left slot: Home-only glass K logo (slides down on Home) vs section-only brandName */}
      <div className="relative flex min-h-[2.75rem] items-center">
        {logo && (
          <div
            aria-hidden={!showHomeNav}
            style={{
              transform: showHomeNav ? 'translate3d(0, 0, 0)' : 'translate3d(0, -96px, 0)',
              opacity: showHomeNav ? 1 : 0,
              transition: 'transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center select-none md:ml-4 lg:ml-6"
          >
            <div className="relative h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14">
              <img
                src={logo}
                alt={logoAlt || ''}
                draggable={false}
                className="relative h-full w-full object-contain"
              />
              {/* Alpha-masked white sweep wrapped in outer drop-shadow so ONLY the sweeping band radiates outward */}
              {showHomeNav && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    filter:
                      'drop-shadow(0 0 5px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.55))',
                  }}
                >
                  <div
                    className="h-full w-full overflow-hidden"
                    style={{
                      WebkitMaskImage: `url(${logo})`,
                      maskImage: `url(${logo})`,
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                    }}
                  >
                    <span
                      className="animate-logo-gloss-sweep relative block h-[56%] w-full mix-blend-plus-lighter"
                      style={{
                        background:
                          'linear-gradient(174deg, transparent 0%, rgba(255, 255, 255, 0.32) 26%, rgba(255, 255, 255, 1) 44%, #ffffff 50%, rgba(255, 255, 255, 1) 56%, rgba(255, 255, 255, 0.32) 74%, transparent 100%)',
                      }}
                    >
                      <span
                        className="absolute inset-x-0 top-[28%] h-[44%] mix-blend-plus-lighter"
                        style={{
                          background:
                            'linear-gradient(174deg, transparent 0%, rgba(255, 255, 255, 0.85) 50%, transparent 100%)',
                        }}
                      />
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {!showHomeNav && (brandLogo || brandName) ? (
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className={`inline-flex items-center rounded-lg py-0.5 transition-opacity duration-300 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 ${
              !introComplete ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
            aria-label={`${brandName || 'Portfolio'} Home`}
          >
            {brandLogo ? (
              <div className="relative h-8 sm:h-9 lg:h-10">
                <img
                  src={brandLogo}
                  alt={brandLogoAlt || brandName || 'Karthikeyan G'}
                  draggable={false}
                  className="h-full w-auto object-contain opacity-80"
                />
                {/* Gentle left-to-right white glow sweeping calmly across karthikeyan G */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    filter:
                      'drop-shadow(0 0 4px rgba(255, 255, 255, 0.85)) drop-shadow(0 0 10px rgba(255, 255, 255, 0.42))',
                  }}
                >
                  <div
                    className="h-full w-full overflow-hidden"
                    style={{
                      WebkitMaskImage: `url(${brandLogo})`,
                      maskImage: `url(${brandLogo})`,
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'left center',
                      maskPosition: 'left center',
                    }}
                  >
                    <span
                      className="animate-wordmark-gloss-sweep block h-full w-[28%] mix-blend-plus-lighter"
                      style={{
                        background:
                          'linear-gradient(104deg, transparent 0%, rgba(255, 255, 255, 0.28) 28%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0.28) 72%, transparent 100%)',
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <span className="font-mono text-[11px] font-medium tracking-[0.24em] text-white uppercase sm:text-xs">
                {brandName}
              </span>
            )}
          </a>
        ) : (
          <span aria-hidden="true" />
        )}
      </div>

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
