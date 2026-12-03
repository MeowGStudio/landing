import type Lenis from "lenis"
import { gsap } from "./gsap"

export function goTo(y: number, lenis: Lenis | null): void {
  const duration = Math.min(2.2, Math.max(0.8, Math.abs(y - window.scrollY) / 3000))
  if (lenis) lenis.scrollTo(y, { duration })
  // Respaldo silencioso por si Lenis no está activo
  else gsap.to(window, { scrollTo: y, duration, ease: "power3.inOut", overwrite: true })
}
