import type { GatsbyBrowser } from "gatsby"
import { Layout } from "./src/components/Layout"
import "./src/styles/global.css"

export const wrapPageElement: GatsbyBrowser["wrapPageElement"] = ({ element }) => <Layout>{element}</Layout>

// Al llegar a "/#seccion", la home salta cuando los pins ya existen.
export const shouldUpdateScroll: GatsbyBrowser["shouldUpdateScroll"] = ({ routerProps: { location } }) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  return !(location.pathname === "/" && location.hash && location.hash !== "#inicio" && !reduced)
}
