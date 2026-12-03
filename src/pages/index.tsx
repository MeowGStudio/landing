import type { HeadFC, PageProps } from "gatsby"
import { useMemo, useRef } from "react"
import { FootprintsTrail } from "../components/FootprintsTrail"
import { HeroSection } from "../components/HeroSection"
import { IslandSection } from "../components/IslandSection"
import { useLayoutRefs } from "../components/LayoutContext"
import { Seo } from "../components/Seo"
import { ISLANDS } from "../content/islands"
import { useHomeExperience } from "../hooks/useHomeExperience"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function HomePage(_props: PageProps) {
  const main = useRef<HTMLElement>(null)
  const layout = useLayoutRefs()
  const refs = useMemo(() => ({ main, ...layout }), [layout])
  const animated = useReducedMotion() === false

  useHomeExperience(refs, animated)

  return (
    <main ref={main} className="main">
      <FootprintsTrail />
      <HeroSection />
      {ISLANDS.map((island) => (
        <IslandSection key={island.id} data={island} animated={animated} />
      ))}
    </main>
  )
}

export const Head: HeadFC = () => (
  <Seo
    title="Yohocat Studio"
    pathname="/"
    description="En Yohocat Studio hacemos videojuegos que arañan más allá de lo evidente. Nuestro primer juego está en desarrollo; compartimos arte y tecnología con jóvenes."
    twitterDescription="Videojuegos independientes con garra, arte hecho a mano y gestión cultural."
  />
)
