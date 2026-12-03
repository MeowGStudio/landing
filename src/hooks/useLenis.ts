import Lenis from "lenis"
import { useRef } from "react"
import { gsap, ScrollTrigger } from "../lib/gsap"

export function useLenis(): React.MutableRefObject<Lenis | null> {
  return useRef<Lenis | null>(null)
}

// Lo arranca el orquestador, para controlar el orden de creación y limpieza.
export function startLenis(ref: React.MutableRefObject<Lenis | null>): () => void {
  const lenis = new Lenis({ lerp: 0.05, wheelMultiplier: 0.9 })
  const raf = (time: number) => lenis.raf(time * 1000)
  lenis.on("scroll", () => ScrollTrigger.update())
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  ref.current = lenis

  return () => {
    gsap.ticker.remove(raf)
    gsap.ticker.lagSmoothing(500, 33)
    lenis.destroy()
    ref.current = null
  }
}
