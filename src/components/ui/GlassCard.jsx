/**
 * Reusable lightweight glass card with translucent plum-violet gradient,
 * crisp specular top border, and fast hover feedback.
 */
export function GlassCard({ children, className = '', hoverable = false }) {
  return (
    <div
      className={`glass-surface relative overflow-hidden rounded-2xl transition-[border-color,box-shadow,transform] duration-200 ${
        hoverable
          ? 'hover:-translate-y-0.5 hover:border-purple-400/75 hover:shadow-[0_14px_32px_rgba(124,58,237,0.28)]'
          : ''
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/55 to-transparent"
      />
      {children}
    </div>
  );
}
