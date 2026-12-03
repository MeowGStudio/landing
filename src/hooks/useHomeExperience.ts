import { all, required } from "../lib/dom"
import { gsap, ScrollTrigger } from "../lib/gsap"
import { goTo } from "../lib/scroll"
import type { Cleanup, HomeRefs, IslandElements, JourneyElements } from "../types"
import { useBoatJourney } from "./useBoatJourney"
import { useHudSync } from "./useHudSync"
import { useIslandReveal } from "./useIslandReveal"
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect"
import { startLenis, useLenis } from "./useLenis"

const HERO_FONT_TIMEOUT = 1500

function bindPressables(links: HTMLElement[]): Cleanup {
  const cleanups = links.map((el) => {
    const lift = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3.out" })
    const handlers: [string, (e: Event) => void][] = [
      ["pointerenter", (e) => void ((e as PointerEvent).pointerType === "mouse" && lift(-3))],
      ["pointerleave", () => void lift(0)],
      ["pointerdown", () => void lift(-3)],
      ["pointerup", (e) => void ((e as PointerEvent).pointerType !== "mouse" && lift(0))],
      ["pointercancel", () => void lift(0)],
    ]
    handlers.forEach(([type, fn]) => el.addEventListener(type, fn))
    return () => handlers.forEach(([type, fn]) => el.removeEventListener(type, fn))
  })
  return () => cleanups.forEach((c) => c())
}

function createBuoys(buoys: HTMLElement[], pins: (ScrollTrigger | null)[]): void {
  buoys.forEach((buoy, i) => {
    const marker = required<HTMLElement>(buoy, ".marker")
    const ripple = required<HTMLElement>(buoy, ".ripple")
    const accent = getComputedStyle(buoy).getPropertyValue("--accent").trim()
    const on = gsap
      .timeline({ paused: true, defaults: { duration: 0.45, ease: "back.out(2.2)" } })
      .to(buoy, { scale: 1.05 }, 0)
      .to(marker, { backgroundColor: accent, rotation: -6 }, 0)
    const wave = gsap.fromTo(
      ripple,
      { scale: 1, opacity: 0.8 },
      { scale: 1.7, opacity: 0, duration: 2, ease: "power1.out", repeat: -1, paused: true }
    )

    const pin = pins[i]
    ScrollTrigger.create({
      ...(pin
        ? { start: () => pin.start, end: () => Math.max(pin.end, pin.start + 1) }
        : { trigger: buoy, start: "center 60%", end: "center 40%" }),
      onToggle: (self) => {
        if (self.isActive) {
          on.play()
          wave.play(0)
        } else {
          on.reverse()
          wave.pause()
          gsap.set(ripple, { opacity: 0 })
        }
      },
    })
  })
}

// Navegación por anclas cuando no hay animaciones (prefers-reduced-motion)
function bindSlots(slots: HTMLAnchorElement[], onSelect: (index: number) => void): Cleanup {
  const cleanups = slots.map((slot, i) => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault() // también evita que <Link> navegue
      onSelect(i)
    }
    slot.addEventListener("click", onClick)
    return () => slot.removeEventListener("click", onClick)
  })
  return () => cleanups.forEach((c) => c())
}

export function useHomeExperience(refs: HomeRefs, enabled: boolean): void {
  const lenisRef = useLenis()
  const createIslands = useIslandReveal()
  const createJourney = useBoatJourney()
  const createHud = useHudSync()

  useIsomorphicLayoutEffect(() => {
    const main = refs.main.current
    const hud = refs.hud.current
    if (!main || !hud) return
    const slots = all<HTMLAnchorElement>(hud, ".hud-slot")
    const stops = all<HTMLElement>(main, ".stop")

    if (!enabled) {
      return bindSlots(slots, (i) => {
        window.location.hash = stops[i]?.id ?? ""
      })
    }

    let cancelled = false
    let fontTimer: number | undefined
    const root = document.documentElement

    gsap.config({ force3D: true })
    const stopLenis = startLenis(lenisRef)
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })
    const normalized = ScrollTrigger.isTouch === 1
    if (normalized) ScrollTrigger.normalizeScroll(true)

    const buoys = all<HTMLElement>(main, ".buoy:not(.buoy--start)")
    const letters = all<HTMLElement>(main, ".hero-letter")
    const copy = all<HTMLElement>(main, ".hero-sub, .hero-lead")
    const islands: IslandElements[] = all<HTMLElement>(main, ".island").map((island) => ({
      island,
      section: island.closest<HTMLElement>(".stop") as HTMLElement,
    }))
    const journey: JourneyElements = {
      main,
      boat: required<HTMLElement>(main, ".boat"),
      logo: required<SVGSVGElement>(main, ".logo-boat"),
      startBuoy: required<HTMLElement>(main, ".buoy--start"),
      buoys,
      trail: {
        wrap: required<HTMLElement>(main, ".trail-clip"),
        svg: required<SVGSVGElement>(main, ".trail"),
        guide: required<SVGPathElement>(main, ".trail-guide"),
        prints: required<SVGGElement>(main, ".trail-prints"),
      },
    }

    let stopJourney: Cleanup = () => {}
    let stopPressables: Cleanup = () => {}
    let stopSlots: Cleanup = () => {}
    let stopHud: Cleanup = () => {}

    // El orden importa: pins → barco → hero → boyas → HUD
    const ctx = gsap.context(() => {
      const ctls = createIslands(islands)

      let jumpToHash = () => {}
      stopJourney = createJourney(journey, ctls, () => jumpToHash())

      gsap.set([...letters, ...copy], { opacity: 0 })
      const bob = required<HTMLElement>(main, ".boat-bob")
      const float = { yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 85%" }
      gsap.to(bob, { y: 4, duration: 1.7, ...float })
      gsap.fromTo(bob, { rotation: -1.5 }, { rotation: 1.5, duration: 2.3, ...float })

      createBuoys(buoys, ctls.map((c) => c.pin))

      const hudCtl = createHud(
        { slots, stops, bar: required<HTMLElement>(hud, ".hud-xp i"), footer: refs.footer.current },
        ctls
      )
      stopHud = hudCtl.cleanup
      stopSlots = bindSlots(slots, (i) => goTo(hudCtl.targetOf(i), lenisRef.current))
      stopPressables = bindPressables(all<HTMLElement>(main, ".links a"))

      // Llegada desde otra ruta (/shop → /#mision): saltar con los pins ya creados
      jumpToHash = () => {
        const index = stops.findIndex((s) => `#${s.id}` === window.location.hash)
        if (index < 1) return
        const y = hudCtl.targetOf(index)
        lenisRef.current?.resize()
        if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true, force: true })
        else window.scrollTo(0, y)
        ScrollTrigger.update()
      }
    }, main)

    root.classList.add("motion-ready")

    // Entrada del título cuando carguen las fuentes
    const fonts = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => (fontTimer = window.setTimeout(resolve, HERO_FONT_TIMEOUT))),
    ])
    void fonts.then(() => {
      if (cancelled) return
      ctx.add(() => {
        gsap
          .timeline()
          .fromTo(letters, { y: 70, rotation: -8 }, { y: 0, rotation: 0, opacity: 1, stagger: 0.06, duration: 0.7, ease: "back.out(2)" })
          .fromTo(copy, { y: 16 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.6, ease: "power2.out" }, "-=.35")
      })
    })

    return () => {
      cancelled = true
      window.clearTimeout(fontTimer)
      stopSlots()
      stopPressables()
      stopHud()
      stopJourney()
      ctx.revert() // quita los pin-spacer antes de que React toque el DOM
      stopLenis()
      if (normalized) ScrollTrigger.normalizeScroll(false)
      ScrollTrigger.clearScrollMemory()
      root.classList.remove("motion-ready")
    }
  }, [enabled])
}
