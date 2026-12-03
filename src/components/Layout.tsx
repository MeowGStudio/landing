import { useMemo, useRef } from "react"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { LayoutContext } from "./LayoutContext"
import { SeaBackground } from "./SeaBackground"
import { SvgDefs } from "./svg/SvgDefs"

export function Layout({ children }: { children: React.ReactNode }) {
  const hud = useRef<HTMLElement>(null)
  const footer = useRef<HTMLElement>(null)
  const refs = useMemo(() => ({ hud, footer }), [])

  return (
    <LayoutContext.Provider value={refs}>
      <SeaBackground />
      <SvgDefs />
      <Header ref={hud} />
      {children}
      <Footer ref={footer} />
    </LayoutContext.Provider>
  )
}
