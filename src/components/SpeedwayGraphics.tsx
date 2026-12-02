import { Play } from 'lucide-react'

export function HelmetFourStripe({ className = '' }: { className?: string }) {
  return (
    <div className={`helmet-4-bar ${className}`} aria-hidden="true">
      <div className="bg-[var(--helmet-red)]" />
      <div className="bg-[var(--helmet-blue)]" />
      <div className="bg-[var(--helmet-white)]" />
      <div className="bg-[var(--helmet-yellow)]" />
    </div>
  )
}

export function SpeedwayHelmetSvg({
  color,
  size = 20,
}: {
  color: 'red' | 'blue' | 'white' | 'yellow'
  size?: number
}) {
  const fillMap = {
    red: '#ef4444',
    blue: '#0ea5e9',
    white: '#f8fafc',
    yellow: '#facc15',
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Helmet shell + dirt peak */}
      <path
        d="M5 16.5C5 10.2 9.6 5.5 15.6 5.5C20.5 5.5 24 8.6 24.5 13L26.5 14.2L23.5 15.5L23.8 19.5C23.8 21.2 22.3 22.5 20.4 22.5H11.5C7.9 22.5 5 19.9 5 16.5Z"
        fill={fillMap[color]}
        stroke="#0c0e12"
        strokeWidth="1.5"
      />
      {/* Goggle cutout */}
      <path
        d="M16.5 12.2H23.2L22.6 16.6H16.5C15.2 16.6 14.3 15.7 14.3 14.4C14.3 13.1 15.2 12.2 16.5 12.2Z"
        fill="#0c0e12"
      />
      {/* Chin vent */}
      <path d="M18.5 19.2H22" stroke="#0c0e12" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

interface SpeedwayTrackOvalProps {
  selectedWindowNum: 1 | 2 | 3 | 4
  onSelectWindow: (win: 1 | 2 | 3 | 4) => void
  isHeatPreview: boolean
  activeLabel: string
}

export function SpeedwayTrackOvalSvg({
  selectedWindowNum,
  onSelectWindow,
  isHeatPreview,
  activeLabel,
}: SpeedwayTrackOvalProps) {
  const windowHotspots: {
    win: 1 | 2 | 3 | 4
    cx: number
    cy: number
    short: string
    sub: string
  }[] = [
    { win: 1, cx: 145, cy: 52, short: 'Po 4. biegu', sub: '24’ meczu' },
    { win: 2, cx: 375, cy: 52, short: 'Po 7. biegu', sub: '48’ meczu' },
    { win: 3, cx: 375, cy: 198, short: 'Po 10. biegu', sub: '72’ meczu' },
    { win: 4, cx: 145, cy: 198, short: 'Po 13. biegu', sub: '98’ meczu' },
  ]

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 520 250"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Schemat toru żużlowego z czterema przerwami na równanie nawierzchni"
      >
        <defs>
          <radialGradient id="shaleTrackGrad" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#1c2129" />
            <stop offset="75%" stopColor="#151920" />
            <stop offset="100%" stopColor="#0f1217" />
          </radialGradient>
        </defs>

        {/* Outer Air-Fence / Banda */}
        <rect
          x="18"
          y="18"
          width="484"
          height="214"
          rx="107"
          fill="url(#shaleTrackGrad)"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="3"
        />

        {/* Red/White Air-Fence Accent Segments on Bends */}
        <path
          d="M125 18 A107 107 0 0 0 125 232"
          fill="none"
          stroke="#ef4444"
          strokeWidth="4"
          strokeDasharray="14 10"
          opacity="0.75"
        />
        <path
          d="M395 18 A107 107 0 0 1 395 232"
          fill="none"
          stroke="#ef4444"
          strokeWidth="4"
          strokeDasharray="14 10"
          opacity="0.75"
        />

        {/* Tractor Grading Grooves OR Wide Racing Line */}
        <rect
          x="38"
          y="38"
          width="444"
          height="174"
          rx="87"
          fill="none"
          stroke={isHeatPreview ? '#38bdf8' : '#f59e0b'}
          strokeWidth="1.8"
          strokeDasharray={isHeatPreview ? '8 4' : '4 6'}
          opacity="0.55"
        />
        <rect
          x="56"
          y="56"
          width="408"
          height="138"
          rx="69"
          fill="none"
          stroke={isHeatPreview ? 'rgba(255,255,255,0.25)' : '#f59e0b'}
          strokeWidth="1.4"
          strokeDasharray="3 7"
          opacity="0.45"
        />

        {/* Inner Green Infield / Murawa */}
        <rect
          x="78"
          y="78"
          width="364"
          height="94"
          rx="47"
          fill="#102019"
          stroke="#f8fafc"
          strokeWidth="2.2"
        />

        {/* Starting Gate / Taśma Startowa (Bottom Straight) */}
        <line
          x1="248"
          y1="172"
          x2="248"
          y2="232"
          stroke="#f8fafc"
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        {/* 4 Helmet Gate Dots at the Starting Tape */}
        <circle cx="238" cy="182" r="4" fill="#ef4444" />
        <circle cx="238" cy="195" r="4" fill="#0ea5e9" />
        <circle cx="238" cy="208" r="4" fill="#f8fafc" />
        <circle cx="238" cy="221" r="4" fill="#facc15" />

        {/* Bend Labels */}
        <text
          x="52"
          y="129"
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize="11"
          fontWeight="700"
          fontFamily="Barlow Condensed, sans-serif"
          letterSpacing="1"
        >
          I ŁUK
        </text>
        <text
          x="468"
          y="129"
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize="11"
          fontWeight="700"
          fontFamily="Barlow Condensed, sans-serif"
          letterSpacing="1"
        >
          II ŁUK
        </text>

        {/* Center Infield Telemetry Text */}
        <text
          x="260"
          y="119"
          textAnchor="middle"
          fill="#f8fafc"
          fontSize="16"
          fontWeight="800"
          fontFamily="Barlow Condensed, sans-serif"
          letterSpacing="0.6"
        >
          {activeLabel.toUpperCase()}
        </text>
        <text
          x="260"
          y="139"
          textAnchor="middle"
          fill="#a2abb8"
          fontSize="10.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {isHeatPreview
            ? '60 sekund pełnego gazu na 4 okrążeniach'
            : 'Traktory na torze — kibice sięgają po telefony'}
        </text>

        {/* 4 Clickable Tractor Window Nodes on the Track */}
        {windowHotspots.map((spot) => {
          const active = spot.win === selectedWindowNum
          return (
            <g
              key={spot.win}
              onClick={() => onSelectWindow(spot.win)}
              className="cursor-pointer"
            >
              <rect
                x={spot.cx - 48}
                y={spot.cy - 16}
                width="96"
                height="32"
                rx="8"
                fill={active ? '#f59e0b' : '#14181f'}
                stroke={active ? '#fef3c7' : 'rgba(245,158,11,0.55)'}
                strokeWidth={active ? '2' : '1.2'}
              />
              <text
                x={spot.cx}
                y={spot.cy - 1}
                textAnchor="middle"
                fill={active ? '#0c0e12' : '#f8fafc'}
                fontSize="11"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {spot.short}
              </text>
              <text
                x={spot.cx}
                y={spot.cy + 11}
                textAnchor="middle"
                fill={active ? '#1f2937' : '#a2abb8'}
                fontSize="9"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {spot.sub}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function YoutubeThumbnailPreview({
  imageSrc,
  overlayHeadline,
  durationBadge,
  videoTitle,
}: {
  imageSrc: string
  overlayHeadline: string
  durationBadge: string
  videoTitle: string
}) {
  return (
    <div className="rounded-xl overflow-hidden bg-[#11141a] border border-[var(--line-strong)]">
      <div className="relative aspect-video w-full overflow-hidden">
        <img
          src={imageSrc}
          alt={videoTitle}
          className="w-full h-full object-cover scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        {/* Play circle */}
        <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-lg">
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </div>

        {/* Duration */}
        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/85 text-white font-tabular text-xs font-semibold">
          {durationBadge}
        </span>

        {/* Big Bold Thumbnail Copy */}
        <div className="absolute bottom-3 left-3 right-16">
          <span className="inline-block bg-amber-400 text-slate-950 font-display font-extrabold italic text-lg sm:text-xl uppercase px-2.5 py-0.5 leading-tight tracking-wide shadow">
            {overlayHeadline}
          </span>
        </div>
      </div>

      <div className="p-3.5 space-y-1">
        <p className="text-sm font-bold text-white leading-snug">{videoTitle}</p>
        <p className="text-xs text-[var(--text-dust)]">
          Propozycja pod nowych widzów • wysoka klikalność ze strony głównej YouTube
        </p>
      </div>
    </div>
  )
}
