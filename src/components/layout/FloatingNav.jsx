/**
 * Responsive Home navigation:
 * - Desktop (md+): bottom floating glass dock in a single clean row.
 * - Mobile (<md): clean edge text navigation matching the mobile Home layout
 *   (Education & Achievements on left, Projects & Experience on right, About & Skills at bottom).
 * Visible ONLY on the Home page.
 */
export function FloatingNav({ sections = [], visible, onNavigate }) {
  const handleNavigate = (id) => {
    onNavigate?.(id);
  };

  const getSlotSection = (slot, fallbackIndex) =>
    sections.find((s) => s.mobileSlot === slot) || sections[fallbackIndex] || null;

  const leftTop = getSlotSection('left-top', 4);
  const leftBottom = getSlotSection('left-bottom', 5);
  const rightTop = getSlotSection('right-top', 2);
  const rightBottom = getSlotSection('right-bottom', 3);
  const bottomLeft = getSlotSection('bottom-left', 0);
  const bottomRight = getSlotSection('bottom-right', 1);

  return (
    <>
      {/* Mobile Perimeter Edge Navigation (Home only, < md — pure text, zero extra lines) */}
      <nav
        aria-label="Mobile portfolio sections"
        aria-hidden={!visible}
        className={`pointer-events-none fixed inset-0 z-20 transition-opacity duration-300 ease-out md:hidden ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Left Vertical Edge: Education (top) & Achievements (bottom) */}
        <div className="fixed top-20 bottom-16 left-1.5 flex flex-col items-center justify-between py-4">
          {leftTop && (
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => handleNavigate(leftTop.id)}
              className={`cursor-pointer px-1.5 py-2 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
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
              className={`cursor-pointer px-1.5 py-2 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                visible ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                {leftBottom.shortLabel || leftBottom.title}
              </span>
            </button>
          )}
        </div>

        {/* Right Vertical Edge: Projects (top) & Experience (bottom) */}
        <div className="fixed top-20 right-1.5 bottom-16 flex flex-col items-center justify-between py-4">
          {rightTop && (
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => handleNavigate(rightTop.id)}
              className={`cursor-pointer px-1.5 py-2 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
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
              className={`cursor-pointer px-1.5 py-2 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                visible ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <span className="[writing-mode:vertical-rl] whitespace-nowrap">
                {rightBottom.shortLabel || rightBottom.title}
              </span>
            </button>
          )}
        </div>

        {/* Bottom Horizontal Edge: About (left) & Skills (right) */}
        <div
          className="fixed inset-x-10 bottom-4 flex items-center justify-between"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          {bottomLeft && (
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => handleNavigate(bottomLeft.id)}
              className={`cursor-pointer px-3 py-2 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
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
              className={`cursor-pointer px-3 py-2 text-xs font-medium tracking-[0.12em] text-white/90 transition-colors duration-200 hover:text-white active:text-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                visible ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {bottomRight.shortLabel || bottomRight.title}
            </button>
          )}
        </div>
      </nav>

      {/* Desktop Bottom Floating Glass Dock (md+, single clean row) */}
      <nav
        aria-label="Portfolio sections"
        aria-hidden={!visible}
        className={`fixed right-0 bottom-6 left-0 z-40 hidden flex-col items-center px-4 transition-[opacity,transform] duration-300 ease-out md:flex ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="glass-surface flex max-w-[calc(100vw-2rem)] items-center justify-center gap-1 rounded-full p-1.5">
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
    </>
  );
}
