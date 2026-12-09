export function NotchedSvgDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        {/* Facility cards: smooth top-right notched cutout */}
        <clipPath id="notch-top-right" clipPathUnits="objectBoundingBox">
          <path d="
            M 0.06,0
            L 0.54,0
            C 0.59,0 0.61,0.018 0.625,0.055
            C 0.64,0.095 0.665,0.115 0.72,0.115
            L 0.94,0.115
            C 0.978,0.115 1,0.135 1,0.175
            L 1,0.94
            C 1,0.975 0.975,1 0.94,1
            L 0.06,1
            C 0.025,1 0,0.975 0,0.94
            L 0,0.06
            C 0,0.025 0.025,0 0.06,0
            Z
          " />
        </clipPath>

        {/* Coach tilted portrait card: top-right AND bottom-left organic cutouts */}
        <clipPath id="notch-coach-card" clipPathUnits="objectBoundingBox">
          <path d="
            M 0.07,0
            L 0.54,0
            C 0.60,0 0.625,0.02 0.64,0.055
            C 0.655,0.095 0.68,0.11 0.74,0.11
            L 0.93,0.11
            C 0.975,0.11 1,0.135 1,0.175
            L 1,0.93
            C 1,0.972 0.972,1 0.93,1
            L 0.42,1
            C 0.36,1 0.335,0.98 0.32,0.945
            C 0.305,0.905 0.28,0.89 0.22,0.89
            L 0.07,0.89
            C 0.028,0.89 0,0.865 0,0.825
            L 0,0.07
            C 0,0.028 0.028,0 0.07,0
            Z
          " />
        </clipPath>

        {/* Pro Pricing Card: sleek top-right cutout for MOST POPULAR pill */}
        <clipPath id="notch-pro-card" clipPathUnits="objectBoundingBox">
          <path d="
            M 0.07,0
            L 0.55,0
            C 0.60,0 0.625,0.018 0.64,0.052
            C 0.655,0.092 0.68,0.112 0.735,0.112
            L 0.93,0.112
            C 0.972,0.112 1,0.132 1,0.168
            L 1,0.94
            C 1,0.975 0.972,1 0.93,1
            L 0.07,1
            C 0.028,1 0,0.975 0,0.94
            L 0,0.06
            C 0,0.025 0.028,0 0.07,0
            Z
          " />
        </clipPath>

        {/* Top-left 100% stat badge */}
        <clipPath id="notch-stat-badge" clipPathUnits="objectBoundingBox">
          <path d="
            M 0.09,0
            L 0.56,0
            C 0.62,0 0.65,0.025 0.67,0.075
            C 0.69,0.125 0.72,0.155 0.79,0.155
            L 0.91,0.155
            C 0.965,0.155 1,0.185 1,0.235
            L 1,0.91
            C 1,0.96 0.96,1 0.91,1
            L 0.09,1
            C 0.04,1 0,0.96 0,0.91
            L 0,0.09
            C 0,0.04 0.04,0 0.09,0
            Z
          " />
        </clipPath>
      </defs>
    </svg>
  )
}
