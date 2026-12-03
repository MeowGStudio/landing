import type { Accent } from "../types"
import { BoatJourney } from "./BoatJourney"
import { HeroCloud } from "./svg/HeroCloud"

const SHADOWS: Accent[] = ["sky", "yellow", "green", "orange", "brown", "sky", "yellow"]
const WORDS = [
  { text: "YOHOCAT", className: "hero-word", offset: 0 },
  { text: "STUDIO", className: "hero-word sub", offset: 8 },
]

export function HeroSection() {
  return (
    <div>
      <section className="stop stop--hero" id="inicio">
        <div className="hero-text">
          <div className="hero-cloud" aria-hidden="true">
            <HeroCloud />
          </div>
          <h1 className="hero-title" aria-label="Yohocat Studio">
            {WORDS.map((word) => (
              <span key={word.text} className={word.className}>
                {Array.from(word.text).map((letter, i) => (
                  <span
                    key={i}
                    className="hero-letter"
                    aria-hidden="true"
                    style={{ "--c": `var(--${SHADOWS[(word.offset + i) % SHADOWS.length]})` } as React.CSSProperties}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-sub">Videojuegos con garra</p>
          <p className="hero-lead">
            Zarpamos con historias que se juegan y mundos que se sienten vivos. Nuestro primer videojuego está en
            desarrollo.
          </p>
        </div>

        <div className="buoy buoy--start">
          <BoatJourney />
        </div>

        <p className="scroll-hint">Baja, el barco conoce el camino</p>
      </section>
    </div>
  )
}
