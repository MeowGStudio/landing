import type { GatsbySSR } from "gatsby"
import { Layout } from "./src/components/Layout"

const FONTS =
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Silkscreen:wght@400;700&display=swap"

// Oculta lo que se va a animar; si el JS no arranca, lo vuelve a mostrar.
const NO_FLASH = `(function(){var d=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");setTimeout(function(){if(!d.classList.contains("motion-ready"))d.classList.remove("motion")},4000)})()`

export const wrapPageElement: GatsbySSR["wrapPageElement"] = ({ element }) => <Layout>{element}</Layout>

export const onRenderBody: GatsbySSR["onRenderBody"] = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: "es" })
  setHeadComponents([
    <script key="no-flash" dangerouslySetInnerHTML={{ __html: NO_FLASH }} />,
    <link key="icon" rel="icon" type="image/png" href="/images/favicon.png" />,
    <link key="apple-icon" rel="apple-touch-icon" href="/images/favicon.png" />,
    <link key="pc-fonts" rel="preconnect" href="https://fonts.googleapis.com" />,
    <link key="pc-gstatic" rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />,
    <link key="fonts" rel="stylesheet" href={FONTS} />,
  ])
}
