import type { IconName } from "../types"

// Rejillas 8x8: "#" es un píxel encendido
const ICONS: Record<IconName, string> = {
  heart: ".##..##.########################.######...####.....##...........",
  flag: "#####...######..#######.######..#####...#.......#.......#.......",
  eye: "..........####...######.###..######..###.######...####..........",
  star: "...##......##...########.######...####...##..##..#....#.........",
  mail: "........##########....###.#..#.##..##..##......#########........",
  boat: "...#.......##......###.....####....#....########.######...####..",
}

export function PixelIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 8 8" aria-hidden="true">
      {Array.from(ICONS[name]).map((c, i) =>
        c === "#" ? <rect key={i} x={i % 8} y={i >> 3} width="1" height="1" /> : null
      )}
    </svg>
  )
}
