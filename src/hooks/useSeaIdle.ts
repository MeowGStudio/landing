import { gsap } from "../lib/gsap"
import { useGsapContext } from "./useGsapContext"

export function useSeaIdle(ref: React.RefObject<SVGSVGElement>): void {
  useGsapContext(
    ref,
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      ref.current?.querySelectorAll(".idle").forEach((g, i) => {
        gsap.to(g, {
          x: (i % 2 ? 1 : -1) * (30 + i * 6),
          y: 18 + i * 3,
          duration: 4.5 + i * 0.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        })
      })
    },
    []
  )
}
