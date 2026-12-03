// Cascarón del sendero. Los hijos de .trail-prints son imperativos: React no los toca.
export function FootprintsTrail() {
  return (
    <div
      className="trail-clip"
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", willChange: "clip-path" }}
    >
      <svg className="trail" preserveAspectRatio="none">
        <path className="trail-guide" />
        <g className="trail-prints" />
      </svg>
    </div>
  )
}
