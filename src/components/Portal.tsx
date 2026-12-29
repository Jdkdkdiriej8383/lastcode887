export interface PortalProps {
  width?: number
  height?: number
  className?: string
}

export const Portal: React.FC<PortalProps> = ({ width = 40, height = 320, className }) => (
  <svg
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="portalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0e0e0e" stopOpacity="0" />
        <stop offset="50%" stopColor="#85ed75" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#0e0e0e" stopOpacity="0" />
      </linearGradient>
      <filter id="portalGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <rect
      x="0"
      y="0"
      width={width}
      height={height}
      rx="0"
      fill="url(#portalGrad)"
      filter="url(#portalGlow)"
    />
    <rect x="0" y="0" width={width} height={height} stroke="#85ed75" strokeWidth="1" opacity="0.35" />
  </svg>
)
