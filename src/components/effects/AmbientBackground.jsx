/**
 * Single-element zero-overhead atmospheric background.
 * Stays pure pitch-black during initial load & ARTIST pan, flickers alive in lockstep
 * with the IST flicker-out sequence (pure GPU opacity keyframes, zero blur filters).
 */
export function AmbientBackground({ introStage = 'complete' }) {
  const isSettled =
    introStage === 'hold-art' ||
    introStage === 'reveal' ||
    introStage === 'complete';
  const isFlickering = introStage === 'flicker';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 ${
        isSettled
          ? 'opacity-100'
          : isFlickering
            ? 'animate-bg-flicker-in'
            : 'opacity-0'
      }`}
      style={{
        backgroundColor: '#05020C',
        backgroundImage: [
          'radial-gradient(ellipse 60% 52% at 15% 20%, rgba(109, 40, 217, 0.6) 0%, rgba(76, 29, 149, 0.3) 44%, transparent 74%)',
          'radial-gradient(ellipse 58% 50% at 84% 84%, rgba(147, 51, 234, 0.5) 0%, rgba(107, 33, 168, 0.24) 45%, transparent 75%)',
          'radial-gradient(ellipse 75% 50% at 46% 52%, rgba(91, 33, 182, 0.28) 0%, rgba(59, 7, 100, 0.24) 48%, transparent 78%)',
          'radial-gradient(ellipse 100% 95% at 50% 50%, transparent 42%, rgba(5, 2, 12, 0.9) 100%)',
        ].join(', '),
      }}
    />
  );
}
