// Desde GSAP 3.13 SplitText viene en el paquete público "gsap": sin token ni registro privado.
import { gsap } from "gsap"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, ScrollToPlugin, SplitText)
}

export { gsap, ScrollTrigger, SplitText }
