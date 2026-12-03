import type { IslandData } from "../types"

const LAYERS = [
  ["i-lagoon", 1],
  ["i-foam", 0.95],
  ["i-sand", 0.915],
  ["i-land", 0.89],
] as const

export function IslandShape({ blob }: { blob: IslandData["blob"] }) {
  return (
    <svg className="island-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {LAYERS.map(([className, scale]) => (
        <use
          key={className}
          href={`#blob${blob}`}
          className={className}
          transform={`translate(50 50) scale(${scale}) translate(-50 -50)`}
        />
      ))}
    </svg>
  )
}
