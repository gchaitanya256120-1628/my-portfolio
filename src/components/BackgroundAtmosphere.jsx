export default function BackgroundAtmosphere() {
  return (
    <div className="bg-atmosphere" aria-hidden="true">
      <div className="bg-orb bg-orb--top" />
      <div className="bg-orb bg-orb--right" />
      <div className="bg-orb bg-orb--bottom" />
      <div className="bg-grid" />
      <svg
        className="bg-sweep"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="sweepStroke" x1="0" y1="820" x2="1440" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(168,85,247,0)" />
            <stop offset="45%" stopColor="rgba(168,85,247,0.22)" />
            <stop offset="75%" stopColor="rgba(192,132,252,0.34)" />
            <stop offset="100%" stopColor="rgba(168,85,247,0)" />
          </linearGradient>
        </defs>
        <path
          d="M-120 830C340 760 980 510 1540 60"
          stroke="url(#sweepStroke)"
          strokeWidth="1.2"
        />
        <path
          d="M220 920C680 790 1120 560 1520 220"
          stroke="rgba(168, 85, 247, 0.1)"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
