const NS = "http://www.w3.org/2000/svg"

export const FOOTPRINT = {
  desktop: { size: 28, gap: 84, side: 13 },
  mobile: { size: 18, gap: 62, side: 9 },
} as const

export interface Point {
  x: number
  y: number
}

export interface Circle extends Point {
  r: number
}

interface FootprintSize {
  size: number
  gap: number
  side: number
}

export function createLayer(parent: SVGGElement): SVGGElement {
  return parent.appendChild(document.createElementNS(NS, "g"))
}

export function placeFootprints(
  guide: SVGPathElement,
  layerFor: (p: Point) => SVGGElement,
  { size, gap, side }: FootprintSize,
  avoid: Circle[]
): void {
  const total = guide.getTotalLength()
  const half = size / 2
  for (let i = 0, s = gap * 0.6; s < total; i++, s += gap) {
    const p = guide.getPointAtLength(s)
    if (avoid.some((a) => Math.hypot(p.x - a.x, p.y - a.y) < a.r + half)) continue
    const a = guide.getPointAtLength(Math.max(s - 4, 0))
    const b = guide.getPointAtLength(Math.min(s + 4, total))
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.hypot(dx, dy) || 1
    const off = i % 2 ? side : -side
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90
    const print = document.createElementNS(NS, "use")
    const attrs: Record<string, string> = {
      href: "#footprint",
      class: "footprint",
      x: String(-half),
      y: String(-half),
      width: String(size),
      height: String(size),
      transform: `translate(${(p.x - (dy / len) * off).toFixed(1)} ${(p.y + (dx / len) * off).toFixed(1)}) rotate(${angle.toFixed(1)})`,
    }
    Object.entries(attrs).forEach(([key, value]) => print.setAttribute(key, value))
    layerFor(p).append(print)
  }
}
