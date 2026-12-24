import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Lightweight animated role switcher cycling smoothly with GPU-only
 * opacity + translate3d transitions (zero layout reflow or zoom lag).
 */
function AnimatedRoleText({ roles, active }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('visible');

  useEffect(() => {
    if (!active || !roles?.length || roles.length < 2) {
      setPhase('visible');
      return undefined;
    }

    let switchTimerId = null;
    let rafId1 = null;
    let rafId2 = null;
    const intervalId = window.setInterval(() => {
      setPhase('exiting');
      switchTimerId = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setPhase('entering');
        rafId1 = window.requestAnimationFrame(() => {
          rafId2 = window.requestAnimationFrame(() => {
            setPhase('visible');
          });
        });
      }, 260);
    }, 2600);

    return () => {
      window.clearInterval(intervalId);
      if (switchTimerId) window.clearTimeout(switchTimerId);
      if (rafId1) window.cancelAnimationFrame(rafId1);
      if (rafId2) window.cancelAnimationFrame(rafId2);
    };
  }, [active, roles]);

  const currentRole = roles?.[index] || '';

  return (
    <p
      aria-live="polite"
      className="inline-flex min-h-[1.6rem] items-center justify-center font-mono text-[11px] font-medium tracking-[0.2em] text-white uppercase sm:text-sm sm:tracking-[0.26em]"
    >
      <span
        className="inline-block transition-[opacity,transform] duration-300 ease-out"
        style={{
          opacity: phase === 'visible' ? 1 : 0,
          transform:
            phase === 'exiting'
              ? 'translate3d(0, -8px, 0)'
              : phase === 'entering'
                ? 'translate3d(0, 8px, 0)'
                : 'translate3d(0, 0, 0)',
        }}
      >
        {currentRole}
      </span>
    </p>
  );
}

/**
 * Smoothly expands or collapses a wordmark substring during the intro sequence.
 * Once the intro finishes, observers disconnect and expanded segments settle to width:auto
 * so browser zooming triggers zero layout re-measurement or transition lag.
 */
function ExpandableSegment({
  text,
  expanded,
  settled = false,
  collapseOnly = false,
  allowOverflowWhenExpanded = false,
  outerStyle = {},
  innerClassName = '',
  glowClassName = '',
  durationMs = 620,
}) {
  const innerRef = useRef(null);
  const [measuredWidth, setMeasuredWidth] = useState(null);

  useLayoutEffect(() => {
    if (settled) return undefined;
    const el = innerRef.current;
    if (!el) return undefined;

    const updateWidth = () => {
      setMeasuredWidth(el.scrollWidth);
    };

    updateWidth();

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateWidth);
      observer.observe(el);
    }

    return () => {
      observer?.disconnect();
    };
  }, [settled, text]);

  if (settled && !expanded) {
    return null;
  }

  const targetWidth = settled
    ? 'auto'
    : expanded
      ? measuredWidth !== null
        ? `${measuredWidth}px`
        : 'auto'
      : '0px';

  return (
    <span
      className={`inline-block align-middle ${
        allowOverflowWhenExpanded && expanded ? 'overflow-visible' : 'overflow-hidden'
      }`}
      style={{
        width: targetWidth,
        opacity: collapseOnly ? 1 : expanded ? 1 : 0,
        transition: settled
          ? 'none'
          : collapseOnly
            ? `width ${durationMs}ms cubic-bezier(0.4, 0, 0.2, 1)`
            : `width ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${Math.round(
                durationMs * 0.7
              )}ms ease, transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        ...outerStyle,
      }}
    >
      <span
        ref={innerRef}
        className={`relative inline-block whitespace-nowrap ${innerClassName}`}
      >
        {glowClassName && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 select-none ${glowClassName}`}
          >
            {text}
          </span>
        )}
        <span className="relative">{text}</span>
      </span>
    </span>
  );
}

/**
 * Homepage Hero featuring the KARTHIKEYAN central wordmark
 * and the 4-stage intro choreography:
 * 1. ARTIST pans forward along Z-axis in vivid yellow
 * 2. IST flickers and fades out while ART remains
 * 3. K and HIKEYAN appear in pure white at both ends of yellow ART
 * 4. ART smoothly transitions to pure white -> final KARTHIKEYAN wordmark
 */
export function HeroSection({
  fontsReady,
  introStage,
  isVisible = true,
  hero,
  heroAction,
  onNavigate,
}) {
  const { greeting, name, intro, roleTitle, roles, tagline, ctaButtons } = hero || {};
  const actionButtons =
    ctaButtons?.length > 0
      ? ctaButtons
      : heroAction
        ? [{ id: heroAction.id, label: heroAction.shortLabel || heroAction.title }]
        : [];
  const prefix = intro?.prefix ?? 'K';
  const anchor = intro?.anchor ?? 'ART';
  const suffix = intro?.suffix ?? 'HIKEYAN';
  const fadeSuffix = intro?.fadeSuffix ?? 'IST';
  const fullName = name || `${prefix}${anchor}${suffix}`;

  const showISTTrack =
    introStage === 'idle' || introStage === 'artist' || introStage === 'flicker';
  const isFlickeringIST = introStage === 'flicker';
  const showNameEdges = introStage === 'reveal' || introStage === 'complete';
  const isArtYellow = introStage !== 'complete';
  const heroReady = introStage === 'complete';
  const showAmbientHalo = introStage !== 'idle' && introStage !== 'artist';

  return (
    <section
      id="home"
      aria-hidden={!isVisible}
      className={`absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-center px-11 py-20 transition-[opacity,scale] duration-300 ease-out sm:px-16 sm:py-24 md:px-20 lg:px-24 ${
        isVisible
          ? 'opacity-100 scale-100'
          : 'pointer-events-none opacity-0 scale-[0.97]'
      }`}
    >
      {/* Central atmospheric halo behind the name (stays dark during initial ARTIST pan) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 h-72 w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 sm:h-88 ${
          showAmbientHalo ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: isArtYellow
            ? 'radial-gradient(ellipse at center, rgba(255, 224, 20, 0.16) 0%, rgba(139, 92, 246, 0.14) 42%, transparent 72%)'
            : 'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.24) 0%, rgba(109, 40, 217, 0.12) 45%, transparent 72%)',
        }}
      />

      {/* Optical centerpiece with 3D perspective active only during Z-axis intro */}
      <div
        className="relative flex w-full max-w-6xl flex-col items-center text-center"
        style={introStage !== 'complete' ? { perspective: '1000px' } : undefined}
      >
        {/* Wordmark block with left-aligned plain category-style greeting above KARTHIKEYAN */}
        <div className="inline-flex max-w-full flex-col items-start">
          {greeting && (
            <p
              className={`mb-2 pl-0.5 font-sans text-sm font-medium tracking-[0.12em] text-violet-100 transition-[opacity,translate] duration-500 ease-out sm:mb-3 sm:text-base ${
                heroReady
                  ? 'translate-y-0 opacity-100'
                  : '-translate-y-2 opacity-0 pointer-events-none'
              }`}
            >
              {greeting}
            </p>
          )}

          {/* Central wordmark with Z-axis ARTIST -> ART -> KARTHIKEYAN morph */}
          <h1
            aria-label={fullName}
            className={`relative flex max-w-full cursor-default items-center justify-center font-display text-[clamp(1.18rem,5.9vw,5.8rem)] font-extrabold uppercase select-none whitespace-nowrap ${
              !fontsReady ? 'opacity-0' : ''
            } ${
              fontsReady && introStage !== 'complete' ? 'animate-artist-z-pan' : ''
            }`}
            style={{
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
            }}
          >
            <span aria-hidden="true" className="inline-flex items-center justify-center">
              {/* Leading prefix in pure white */}
              <ExpandableSegment
                text={prefix}
                expanded={showNameEdges}
                settled={heroReady}
                durationMs={620}
                innerClassName="text-white"
                outerStyle={{
                  transform: showNameEdges ? 'translateX(0px)' : 'translateX(12px)',
                }}
              />

              {/* Persistent anchor: vivid yellow during intro, transitions to pure white at final */}
              <span className="relative inline-block">
                {isArtYellow && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 select-none text-[#ffe600] opacity-55 blur-[8px]"
                  >
                    {anchor}
                  </span>
                )}
                <span
                  className={`relative transition-colors duration-500 ease-out ${
                    isArtYellow ? 'text-[#ffe600]' : 'text-white'
                  }`}
                >
                  {anchor}
                </span>
              </span>

              {/* Trailing suffix in pure white */}
              <ExpandableSegment
                text={suffix}
                expanded={showNameEdges}
                settled={heroReady}
                durationMs={620}
                innerClassName="text-white"
                outerStyle={{
                  transform: showNameEdges ? 'translateX(0px)' : 'translateX(-12px)',
                }}
              />

              {/* Trailing intro suffix: flickers & fades out with unclipped glow, then collapses */}
              <ExpandableSegment
                text={fadeSuffix}
                expanded={showISTTrack}
                settled={heroReady}
                collapseOnly
                allowOverflowWhenExpanded
                durationMs={260}
                glowClassName="text-[#ffe600] blur-[8px] opacity-55"
                innerClassName={`text-[#ffe600] ${
                  isFlickeringIST ? 'animate-ist-flicker' : ''
                } ${!showISTTrack ? 'opacity-0' : ''}`}
              />
            </span>
          </h1>
        </div>

        {/* Crisp luminous violet hairline divider */}
        <div
          aria-hidden="true"
          className={`mt-5 flex items-center justify-center gap-2.5 transition-opacity duration-500 sm:mt-8 sm:gap-3 md:mt-9 ${
            heroReady ? 'w-36 opacity-100 sm:w-56 md:w-64' : 'w-10 opacity-0'
          }`}
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-400/65 to-violet-300/90" />
          <span className="h-1.5 w-1.5 rotate-45 border border-violet-200 bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-violet-400/65 to-violet-300/90" />
        </div>

        {/* Animated roles / roleTitle, optional tagline, and centered CTA buttons */}
        {(roles?.length > 0 || roleTitle || tagline || actionButtons.length > 0) && (
          <div
            className={`mt-5 max-w-xl px-2 transition-[opacity,translate] duration-500 sm:mt-7 sm:max-w-2xl ${
              heroReady
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0 pointer-events-none'
            }`}
          >
            {roles?.length > 0 ? (
              <AnimatedRoleText roles={roles} active={heroReady && isVisible} />
            ) : (
              roleTitle && (
                <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-white uppercase sm:text-sm sm:tracking-[0.26em]">
                  {roleTitle}
                </p>
              )
            )}
            {tagline && (
              <p className="mt-2.5 text-xs leading-relaxed text-white sm:mt-3 sm:text-base">
                {tagline}
              </p>
            )}

            {/* Centered Hero CTA buttons sharing identical electric-purple styling */}
            {actionButtons.length > 0 && (
              <div className="mt-6 flex flex-col items-center justify-center gap-3.5 sm:mt-7 md:flex-row md:gap-4">
                {actionButtons.map((btn) => (
                  <a
                    key={btn.id}
                    href={`#${btn.id}`}
                    tabIndex={heroReady && isVisible ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(btn.id);
                    }}
                    className="cta-primary rounded-full px-6 py-2.5 font-mono text-xs font-medium whitespace-nowrap tracking-[0.16em] text-white uppercase transition-[border-color,box-shadow,background] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 sm:px-7 sm:py-3"
                  >
                    {btn.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
