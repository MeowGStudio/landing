import { useCallback } from "react"
import { centerOf, pinLine, required, textUnit } from "../lib/dom"
import { ScrollTrigger } from "../lib/gsap"
import type { Cleanup, HudElements, IslandController } from "../types"

export interface HudController {
  cleanup: Cleanup
  // Posición de scroll a la que debe ir el slot i
  targetOf: (index: number) => number
}

export function useHudSync(): (els: HudElements, ctls: IslandController[]) => HudController {
  return useCallback(({ slots, stops, bar, footer }: HudElements, ctls: IslandController[]): HudController => {
    footer?.classList.add("is-floating")

    const startOf = (i: number): number =>
      i
        ? ctls[i - 1]?.pin?.start ??
          centerOf(required(stops[i], ".marker")).y - pinLine(required<HTMLElement>(stops[i], ".buoy"))
        : 0
    const endOf = (i: number): number => (i ? ctls[i - 1]?.pin?.end ?? startOf(i) : 0)
    const current = (y: number): number =>
      stops.reduce((a, _, i) => (i && y >= (endOf(i - 1) + startOf(i)) / 2 ? i : a), 0)

    let active = -1
    const sync = (y: number = window.scrollY) => {
      const now = current(y)
      if (now === active) return
      active = now
      bar.style.backgroundColor = slots[now]?.style.getPropertyValue("--c").trim() || "var(--yellow)"
      footer?.classList.toggle("is-visible", now === stops.length - 1)
      slots.forEach((slot, i) => {
        slot.classList.toggle("is-active", i === now)
        if (i === now) slot.setAttribute("aria-current", "location")
        else slot.removeAttribute("aria-current")
      })
    }

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        sync(self.scroll())
        bar.style.transform = `scaleX(${self.progress})`
      },
    })
    const onRefresh = () => sync()
    ScrollTrigger.addEventListener("refresh", onRefresh)
    sync()

    return {
      targetOf: (i) => (i ? Math.round(startOf(i)) + (ctls[i - 1]?.pin ? textUnit() : 2) : 0),
      cleanup: () => {
        ScrollTrigger.removeEventListener("refresh", onRefresh)
        trigger.kill()
        footer?.classList.remove("is-floating", "is-visible")
        bar.removeAttribute("style")
        slots.forEach((slot) => {
          slot.classList.remove("is-active")
          slot.removeAttribute("aria-current")
        })
      },
    }
  }, [])
}
