import { useRef } from "react"
import { useSeaIdle } from "../hooks/useSeaIdle"

export function SeaBackground() {
  const ref = useRef<SVGSVGElement>(null)
  useSeaIdle(ref)

  return (
    <svg
      ref={ref}
      className="sea"
      viewBox="0 0 1200 1200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="-400" y="-400" width="2000" height="2000" fill="#1d3b4d" />

      <g className="parallax" data-depth="1">
        <g className="idle">
          <path fill="#254b62" transform="rotate(-36 600 600) translate(0, 0)"
            d="M-300 200 Q-240 184 -180 200 Q-120 216  -60 200 Q   0 184   60 200 Q 120 216  180 200 Q 240 184  300 200 Q 360 216  420 200 Q 480 184  540 200 Q 600 216  660 200 Q 720 184  780 200 Q 840 216  900 200 Q 960 184 1020 200 Q1080 216 1140 200 Q1200 184 1260 200 Q1320 216 1380 200 Q1440 184 1500 200 L5000 5000 L-5000 5000 Z" />
        </g>
      </g>

      <g className="parallax" data-depth="2">
        <g className="idle">
          <path fill="#356B8C" transform="rotate(-36 600 600) translate(0, 120)"
            d="M-300 340 Q-240 362 -180 340 Q-120 318  -60 340 Q   0 362   60 340 Q 120 318  180 340 Q 240 362  300 340 Q 360 318  420 340 Q 480 362  540 340 Q 600 318  660 340 Q 720 362  780 340 Q 840 318  900 340 Q 960 362 1020 340 Q1080 318 1140 340 Q1200 362 1260 340 Q1320 318 1380 340 Q1440 362 1500 340 L5000 5000 L-5000 5000 Z" />
        </g>
      </g>

      <g className="parallax" data-depth="3">
        <g className="idle">
          <path fill="#5D90AB" transform="rotate(-36 600 600) translate(0, 240)"
            d="M-300 480 Q-240 452 -180 480 Q-120 508  -60 480 Q   0 452   60 480 Q 120 508  180 480 Q 240 452  300 480 Q 360 508  420 480 Q 480 452  540 480 Q 600 508  660 480 Q 720 452  780 480 Q 840 508  900 480 Q 960 452 1020 480 Q1080 508 1140 480 Q1200 452 1260 480 Q1320 508 1380 480 Q1440 452 1500 480 L5000 5000 L-5000 5000 Z" />
        </g>
      </g>

      <g className="parallax" data-depth="4">
        <g className="idle">
          <path fill="#80B1C6" transform="rotate(-36 600 600) translate(0, 320)"
            d="M-300 620 Q-240 654 -180 620 Q-120 586  -60 620 Q   0 654   60 620 Q 120 586  180 620 Q 240 654  300 620 Q 360 586  420 620 Q 480 654  540 620 Q 600 586  660 620 Q 720 654  780 620 Q 840 586  900 620 Q 960 654 1020 620 Q1080 586 1140 620 Q1200 654 1260 620 Q1320 586 1380 620 Q1440 654 1500 620 L5000 5000 L-5000 5000 Z" />
        </g>
      </g>

      <g className="parallax" data-depth="5">
        <g className="idle">
          <path fill="#A8D6E5" transform="rotate(-36 600 600) translate(0, 380)"
            d="M-300 760 Q-240 720 -180 760 Q-120 800  -60 760 Q   0 720   60 760 Q 120 800  180 760 Q 240 720  300 760 Q 360 800  420 760 Q 480 720  540 760 Q 600 800  660 760 Q 720 720  780 760 Q 840 800  900 760 Q 960 720 1020 760 Q1080 800 1140 760 Q1200 720 1260 760 Q1320 800 1380 760 Q1440 720 1500 760 L5000 5000 L-5000 5000 Z" />
        </g>
      </g>

      <g className="parallax" data-depth="6">
        <g className="idle">
          <path fill="#EEF7FA" transform="rotate(-36 600 600) translate(0, 360)"
            d="M-300 900 Q-240 946 -180 900 Q-120 854  -60 900 Q   0 946   60 900 Q 120 854  180 900 Q 240 946  300 900 Q 360 854  420 900 Q 480 946  540 900 Q 600 854  660 900 Q 720 946  780 900 Q 840 854  900 900 Q 960 946 1020 900 Q1080 854 1140 900 Q1200 946 1260 900 Q1320 854 1380 900 Q1440 946 1500 900 L5000 5000 L-5000 5000 Z" />
        </g>
      </g>
    </svg>
  )
}
