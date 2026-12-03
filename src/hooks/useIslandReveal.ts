import { useCallback } from "react"
import { all, pinLine, required, textUnit } from "../lib/dom"
import { gsap, ScrollTrigger, SplitText } from "../lib/gsap"
import type { IslandController, IslandElements } from "../types"

const STEP_SPAN = 4
const HIDE_LEAD = 0.5

type StepParts = [text: HTMLElement[], items: HTMLElement[]]

const stepParts = (step: HTMLElement): StepParts =>
  step.matches("h2, h3, p") ? [[step], []] : [all<HTMLElement>(step, "h3, p"), all<HTMLElement>(step, "li")]

// Pin de la sección + texto por pasos con SplitText
function createTextPin({ island, section }: IslandElements): ScrollTrigger | null {
  const stage = island.querySelector(".island-stage")
  const steps = stage ? (Array.from(stage.children) as HTMLElement[]) : []
  if (!steps.length) return null
  const buoy = required<HTMLElement>(section, ".buoy")
  const marker = required<HTMLElement>(section, ".marker")

  const enterAt = (k: number) => 0.15 + k * STEP_SPAN
  const duration = enterAt(steps.length - 1) + 1.7
  const master = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: marker,
      start: () => `center ${Math.round(pinLine(buoy))}px`,
      end: () => "+=" + duration * textUnit(),
      pin: section,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  })
  master.to({}, { duration }, 0)

  SplitText.create(
    steps.flatMap((s) => stepParts(s)[0]),
    {
      type: "lines",
      mask: "lines",
      linesClass: "st-line",
      autoSplit: true,
      onSplit() {
        const tl = gsap.timeline()
        const reveal = (ls: Element[], items: Element[], at: number) => {
          if (ls.length) tl.fromTo(ls, { yPercent: 120 }, { yPercent: 0, duration: 0.8, stagger: 0.09, ease: "power3.out" }, at)
          if (items.length) tl.fromTo(items, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" }, at + 0.15)
        }
        const hide = (ls: Element[], items: Element[], at: number) => {
          if (ls.length) tl.fromTo(ls, { yPercent: 0 }, { yPercent: -120, duration: 0.5, stagger: 0.04, ease: "power2.in", immediateRender: false }, at)
          if (items.length) tl.fromTo(items, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -10, duration: 0.35, stagger: 0.03, ease: "power2.in", immediateRender: false }, at)
        }
        steps.forEach((step, k) => {
          const [text, items] = stepParts(step)
          const ls = text.flatMap((el) => all(el, ".st-line"))
          reveal(ls, items, enterAt(k))
          if (k < steps.length - 1) hide(ls, items, enterAt(k + 1) - HIDE_LEAD)
        })
        master.add(tl, 0)
        return tl
      },
    }
  )

  return master.scrollTrigger ?? null
}

export function useIslandReveal(): (islands: IslandElements[]) => IslandController[] {
  return useCallback(
    (islands: IslandElements[]) =>
      islands.map((els, i): IslandController => {
        const { island } = els
        const float = required<HTMLElement>(island, ".island-float")
        const shape = required<SVGSVGElement>(island, ".island-shape")
        const palm = required<SVGSVGElement>(island, ".palm")
        const body = all<HTMLElement>(island, ".island-body > *")

        gsap.set([shape, palm], { willChange: "transform", force3D: true, backfaceVisibility: "hidden" })
        gsap.set(island, { autoAlpha: 0 })
        gsap.set(shape, { scale: 0.5, y: 70, transformOrigin: "50% 60%" })
        gsap.set(palm, { scale: 0, transformOrigin: "50% 100%" })
        gsap.set(body, { autoAlpha: 0, y: 12 })

        const entry = gsap
          .timeline({ paused: true })
          .to(island, { autoAlpha: 1, duration: 0.5, ease: "none" }, 0)
          .to(shape, { scale: 1, y: 0, duration: 1.15, ease: "power3.out" }, 0)
          .to(palm, { scale: 1, duration: 0.5, ease: "power3.out" }, "-=.6")
          .to(body, { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.35, ease: "power2.out" }, "-=.5")

        const loop = { yoyo: true, repeat: -1, ease: "sine.inOut", paused: true }
        const loops = [
          gsap.to(float, { y: 5, duration: 2.6 + i * 0.35, ...loop }),
          gsap.fromTo(palm, { rotation: -2 }, { rotation: 2, transformOrigin: "50% 100%", duration: 2.2 + i * 0.2, ...loop }),
        ]
        const state = { shown: false, onScreen: false }
        const syncLoops = () => loops.forEach((t) => (state.shown && state.onScreen ? t.play() : t.pause()))

        const pin = createTextPin(els)
        ScrollTrigger.create({
          trigger: island,
          start: "top bottom",
          end: () => "+=" + (window.innerHeight + island.offsetHeight + (pin ? pin.end - pin.start : 0)),
          onToggle: (self) => {
            state.onScreen = self.isActive
            syncLoops()
          },
        })

        return { entry, state, syncLoops, pin }
      }),
    []
  )
}
