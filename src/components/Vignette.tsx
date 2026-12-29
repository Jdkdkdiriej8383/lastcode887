export const Vignette: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`fixed inset-0 z-0 pointer-events-none ${className}`}
    style={{
      background:
        'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0%, rgba(14,14,14,0.35) 55%, rgba(14,14,14,0.85) 100%)',
    }}
    aria-hidden="true"
  />
)
