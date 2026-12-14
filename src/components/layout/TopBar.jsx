/**
 * Minimal responsive top bar.
 * On Home: shows the quiet K. monogram and top-right recruiter quick actions (Resume & Contact).
 * Inside sections: shows K. KARTHIKEYAN on the left and a pinned Back to Home button on the right
 * so returning Home stays visible regardless of scroll position.
 */
export function TopBar({ introStage, showHomeNav, onNavigate }) {
  const introComplete = introStage === 'complete';

  const handleNavClick = (event, id) => {
    event.preventDefault();
    onNavigate?.(id);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6 lg:px-10 lg:py-7">
      {/* Monogram identity (returns to Home) */}
      <a
        href="#home"
        onClick={(e) => handleNavClick(e, 'home')}
        className={`group inline-flex items-center gap-2.5 rounded-full transition-[opacity,transform] duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 ${
          !introComplete
            ? 'pointer-events-none opacity-0 -translate-y-1'
            : 'opacity-100 translate-y-0'
        }`}
        aria-label="KARTHIKEYAN Home"
      >
        <span className="glass-pill flex h-8 w-8 items-center justify-center rounded-full font-display text-[11px] font-bold tracking-wider text-white transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-xs">
          K<span className="text-violet-400">.</span>
        </span>
        {!showHomeNav && (
          <span className="hidden font-mono text-[11px] tracking-[0.26em] text-white uppercase sm:inline-block">
            KARTHIKEYAN
          </span>
        )}
      </a>

      {/* Right actions: Resume & Contact on Home, pinned Back to Home inside any section */}
      {introComplete && (
        showHomeNav ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#resume"
              onClick={(e) => handleNavClick(e, 'resume')}
              className="glass-pill rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-violet-200 uppercase transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-4 sm:text-[11px]"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="rounded-full border border-violet-400/50 bg-violet-500/24 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:border-violet-300/75 hover:bg-violet-500/38 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-4 sm:text-[11px]"
            >
              Contact
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate?.('home')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-400/50 bg-violet-500/22 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white uppercase transition-colors duration-200 hover:border-violet-300/80 hover:bg-violet-500/36 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:px-4 sm:text-[11px]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </button>
        )
      )}
    </header>
  );
}
