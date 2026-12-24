const SLIDE_TRANSITION =
  'transform 680ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out, scale 200ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease, text-shadow 200ms ease';

function getEdgeStyle(visible, hiddenTransform, delayMs = 0) {
  return {
    transform: visible ? 'translate3d(0, 0, 0)' : hiddenTransform,
    opacity: visible ? 1 : 0,
    transition: SLIDE_TRANSITION,
    transitionDelay: visible && delayMs ? `${delayMs}ms, ${delayMs}ms, 0ms, 0ms, 0ms` : '0ms',
  };
}

/**
 * Universal Home perimeter navigation across all devices (mobile, tablet, desktop):
 * Uses explicit GPU transform: translate3d(...) transitions so each section visibly slides
 * smoothly out from its own edge of the screen when Home reveals.
 */
export function FloatingNav({ sections = [], visible, onNavigate }) {
  const handleNavigate = (id) => {
    onNavigate?.(id);
  };

  const getSlotSection = (slot, fallbackIndex) =>
    sections.find((s) => (s.edgeSlot || s.mobileSlot) === slot) ||
    sections[fallbackIndex] ||
    null;

  const leftTop = getSlotSection('left-top', 4);
  const leftBottom = getSlotSection('left-bottom', 5);
  const rightTop = getSlotSection('right-top', 2);
  const rightBottom = getSlotSection('right-bottom', 3);
  const bottomLeft = getSlotSection('bottom-left', 0);
  const bottomRight = getSlotSection('bottom-right', 1);

  return (
    <nav
      aria-label="Portfolio sections"
      aria-hidden={!visible}
      className="pointer-events-none fixed inset-0 z-20"
    >
      {/* Left Vertical Edge: Education & Achievements slide in from the left screen edge */}
      <div className="fixed top-28 bottom-24 left-3.5 flex flex-col items-center justify-between py-2 sm:left-6 md:top-32 md:bottom-28 lg:left-8">
        {leftTop && (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(leftTop.id)}
            style={getEdgeStyle(visible, 'translate3d(-88px, 0, 0)')}
            className={`nav-edge-link cursor-pointer px-1.5 py-2 text-sm font-medium tracking-[0.12em] text-white/95 active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px] ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
              {leftTop.shortLabel || leftTop.title}
            </span>
          </button>
        )}

        {leftBottom && (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(leftBottom.id)}
            style={getEdgeStyle(visible, 'translate3d(-88px, 0, 0)', 80)}
            className={`nav-edge-link cursor-pointer px-1.5 py-2 text-sm font-medium tracking-[0.12em] text-white/95 active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px] ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
              {leftBottom.shortLabel || leftBottom.title}
            </span>
          </button>
        )}
      </div>

      {/* Right Vertical Edge: Projects & Experience slide in from the right screen edge */}
      <div className="fixed top-28 right-3.5 bottom-24 flex flex-col items-center justify-between py-2 sm:right-6 md:top-32 md:bottom-28 lg:right-8">
        {rightTop && (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(rightTop.id)}
            style={getEdgeStyle(visible, 'translate3d(88px, 0, 0)')}
            className={`nav-edge-link cursor-pointer px-1.5 py-2 text-sm font-medium tracking-[0.12em] text-white/95 active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px] ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <span className="[writing-mode:vertical-rl] whitespace-nowrap">
              {rightTop.shortLabel || rightTop.title}
            </span>
          </button>
        )}

        {rightBottom && (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(rightBottom.id)}
            style={getEdgeStyle(visible, 'translate3d(88px, 0, 0)', 80)}
            className={`nav-edge-link cursor-pointer px-1.5 py-2 text-sm font-medium tracking-[0.12em] text-white/95 active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px] ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <span className="[writing-mode:vertical-rl] whitespace-nowrap">
              {rightBottom.shortLabel || rightBottom.title}
            </span>
          </button>
        )}
      </div>

      {/* Bottom Horizontal Edge: About & Skills slide in from the bottom screen edge */}
      <div
        className="fixed inset-x-8 bottom-6 flex items-center justify-center gap-16 sm:bottom-7 sm:gap-28 md:gap-52 lg:bottom-8 lg:gap-72 xl:gap-80"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        {bottomLeft && (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(bottomLeft.id)}
            style={getEdgeStyle(visible, 'translate3d(0, 88px, 0)')}
            className={`nav-edge-link cursor-pointer px-3 py-2 text-sm font-medium tracking-[0.12em] text-white/95 active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px] ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {bottomLeft.shortLabel || bottomLeft.title}
          </button>
        )}

        {bottomRight && (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => handleNavigate(bottomRight.id)}
            style={getEdgeStyle(visible, 'translate3d(0, 88px, 0)', 80)}
            className={`nav-edge-link cursor-pointer px-3 py-2 text-sm font-medium tracking-[0.12em] text-white/95 active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:text-base lg:text-[17px] ${
              visible ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {bottomRight.shortLabel || bottomRight.title}
          </button>
        )}
      </div>
    </nav>
  );
}
