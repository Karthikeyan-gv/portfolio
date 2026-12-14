/**
 * Single-element zero-overhead atmospheric background.
 * Uses pure layered CSS gradients with zero blur filters, zero infinite animations,
 * and zero extra DOM layers so zooming and scrolling stay at 100% native framerate.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundColor: '#05040A',
        backgroundImage: [
          'radial-gradient(ellipse 65% 55% at 15% 15%, rgba(139, 92, 246, 0.24) 0%, rgba(91, 33, 182, 0.08) 45%, transparent 72%)',
          'radial-gradient(ellipse 60% 55% at 86% 85%, rgba(168, 85, 247, 0.2) 0%, rgba(76, 29, 149, 0.07) 45%, transparent 72%)',
          'radial-gradient(ellipse 75% 55% at 50% 48%, rgba(124, 58, 237, 0.16) 0%, rgba(44, 20, 86, 0.24) 48%, #05040A 100%)',
          'linear-gradient(to right, rgba(167, 139, 250, 0.045) 1px, transparent 1px)',
          'linear-gradient(to bottom, rgba(167, 139, 250, 0.045) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 64px 64px, 64px 64px',
      }}
    />
  );
}
