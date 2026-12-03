import { useCallback } from "react"
import { centerOf, isMobile, pinLine } from "../lib/dom"
import { createLayer, FOOTPRINT, placeFootprints, type Point } from "../lib/footprints"
import { gsap, ScrollTrigger } from "../lib/gsap"
import type { Cleanup, IslandController, JourneyElements } from "../types"

const BOAT_OFFSET = 192
const ROW_GAP = 12

interface Segment {
  dur: number
  path: string
  layer?: number
}

export function useBoatJourney(): (els: JourneyElements, ctls: IslandController[], onFirstBuild?: () => void) => Cleanup {
  return useCallback((els: JourneyElements, ctls: IslandController[], onFirstBuild?: () => void) => {
    const { main, boat, logo, startBuoy, buoys, trail } = els
    const { wrap, svg, guide, prints } = trail
    let ctx: gsap.Context | undefined
    let cancelled = false
    let built = false
    let timer: number | undefined
    let frame: number | undefined

    const clear = () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      ctx?.revert()
      ctx = undefined
      prints.replaceChildren()
      guide.removeAttribute("d")
    }

    const build = () => {
      if (cancelled) return
      clear()
      ScrollTrigger.refresh()
      ctx = gsap.context(() => {
        const m = isMobile()
        const vw = window.innerWidth
        const start = centerOf(boat)
        const bw = boat.offsetWidth
        const bh = boat.offsetHeight
        const S0 = gsap.utils.clamp(0, ScrollTrigger.maxScroll(window), centerOf(startBuoy).y - window.innerHeight / 2)

        const stops = buoys.map((buoy, i) => {
          const c = centerOf(buoy.querySelector(".marker") ?? buoy)
          const pin = ctls[i]?.pin
          const line = pinLine(buoy)
          const s0 = pin ? pin.start : c.y - line
          const side = c.x < vw / 2 ? 1 : -1
          return {
            buoy,
            line,
            s0,
            cx: c.x,
            s1: pin ? Math.max(pin.end, s0) : s0,
            bx: m ? c.x + side * ((buoy.offsetWidth + bw) / 2 + ROW_GAP) : c.x,
            by: m ? line : line - Math.min(BOAT_OFFSET, line - bh / 2 - 12),
          }
        })
        if (!stops.length) return

        // Medidas del sendero
        const mr = main.getBoundingClientRect()
        const br = boat.getBoundingClientRect()
        const w = main.offsetWidth
        const h = main.offsetHeight
        const origin = { x: br.left + br.width / 2 - mr.left, y: br.top + br.height / 2 - mr.top }
        svg.setAttribute("width", String(w))
        svg.setAttribute("height", String(h))
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`)
        wrap.style.clipPath = `inset(0 0 ${h}px 0)`

        const segs: Segment[] = []
        const pts: { y: number; hold: number }[] = []
        let d = `M${origin.x} ${origin.y}`
        let prev = { x: 0, y: 0 }
        let at = S0
        stops.forEach((p, i) => {
          const a = { x: p.bx - start.x, y: p.s0 + p.by - start.y }
          const hold = p.s1 - p.s0
          const dy = Math.max(a.y - prev.y, 1)
          const c1 = prev.y + dy * 0.55
          const c2 = a.y - dy * 0.55
          segs.push({ dur: Math.max(p.s0 - at, 1), path: `M${prev.x} ${prev.y}C${prev.x} ${c1} ${a.x} ${c2} ${a.x} ${a.y}` })
          d += `C${prev.x + origin.x} ${c1 + origin.y} ${a.x + origin.x} ${c2 + origin.y} ${a.x + origin.x} ${a.y + origin.y}`
          pts.push({ y: a.y, hold })
          prev = a
          at = p.s0
          if (hold > 0) {
            segs.push({ dur: hold, path: `M${a.x} ${a.y}L${a.x} ${a.y + hold}`, layer: i })
            prev = { x: a.x, y: a.y + hold }
            at = p.s1
            d += `M${prev.x + origin.x} ${prev.y + origin.y}`
          }
        })
        guide.setAttribute("d", d)

        const avoid = [
          { x: origin.x, y: origin.y, r: startBuoy.offsetWidth / 2 },
          ...stops.flatMap((p) =>
            [p.s0, p.s1].map((s) => ({
              x: p.cx - start.x + origin.x,
              y: s + p.line - start.y + origin.y,
              r: p.buoy.offsetWidth / 2,
            }))
          ),
        ]
        // Una capa por parada: se desplaza con el pin
        const layers = stops.map(() => createLayer(prints))
        const layerFor = (p: Point): SVGGElement => {
          const index = pts.findIndex(
            (t, i) => p.y <= t.y + origin.y + 1 && (!i || p.y >= pts[i - 1].y + pts[i - 1].hold + origin.y)
          )
          return layers[index] ?? layers[layers.length - 1]
        }
        placeFootprints(guide, layerFor, m ? FOOTPRINT.mobile : FOOTPRINT.desktop, avoid)

        const pad = m ? 0.08 : 0
        const windows = pts.map((p, i) => {
          const top = i ? pts[i - 1].y + pts[i - 1].hold : 0
          const bottom = p.y + p.hold
          const next = pts[i + 1]?.y
          return {
            on: (top + p.y) / 2 - pad * (p.y - top),
            off: next === undefined ? Infinity : (bottom + next) / 2 + pad * (next - bottom),
          }
        })

        const tilt = gsap.quickTo(logo, "rotation", { duration: 0.5, ease: "power2.out" })
        const maxTilt = m ? 5 : 12
        let lastX = 0
        const sync = () => {
          const x = Number(gsap.getProperty(boat, "x"))
          const y = Number(gsap.getProperty(boat, "y"))
          tilt(gsap.utils.clamp(-maxTilt, maxTilt, (x - lastX) * 1.2))
          lastX = x
          wrap.style.clipPath = `inset(0 0 ${Math.max(0, h - origin.y - y)}px 0)`
          ctls.slice(0, windows.length).forEach((c, i) => {
            const show = y >= windows[i].on && y < windows[i].off
            if (show === c.state.shown) return
            c.state.shown = show
            if (show) c.entry.timeScale(m ? 0.55 : 1).play()
            else c.entry.timeScale(m ? 0.85 : 1.4).reverse()
            c.syncLoops()
          })
        }

        const total = Math.max(segs.reduce((t, g) => t + g.dur, 0), 1)
        const journey = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: sync,
          scrollTrigger: { start: S0, end: S0 + total, scrub: true },
        })
        let t = 0
        segs.forEach((g) => {
          journey.to(boat, { duration: g.dur, motionPath: { path: g.path, autoRotate: false } }, t)
          if (g.layer !== undefined) journey.to(layers[g.layer], { y: g.dur, duration: g.dur }, t)
          t += g.dur
        })
        frame = requestAnimationFrame(sync)
      })

      if (!built) {
        built = true
        onFirstBuild?.()
      }
    }

    const onLoad = () => void document.fonts.ready.then(build)
    if (document.readyState === "complete") onLoad()
    else window.addEventListener("load", onLoad, { once: true })

    let lastW = window.innerWidth
    const onResize = () => {
      if (window.innerWidth === lastW) return
      lastW = window.innerWidth
      window.clearTimeout(timer)
      timer = window.setTimeout(build, 200)
    }
    window.addEventListener("resize", onResize)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      window.removeEventListener("load", onLoad)
      window.removeEventListener("resize", onResize)
      clear()
      wrap.style.clipPath = ""
    }
  }, [])
}
