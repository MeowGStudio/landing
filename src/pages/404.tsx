import type { HeadFC, PageProps } from "gatsby"
import { MessageIsland } from "../components/MessageIsland"
import { Seo } from "../components/Seo"

export default function NotFoundPage(_props: PageProps) {
  return <MessageIsland tag="404" title="Página no encontrada" text="Aquí no hay ninguna isla." />
}

export const Head: HeadFC = () => (
  <Seo title="Página no encontrada — Yohocat Studio" description="La página que buscas no existe." noindex />
)
