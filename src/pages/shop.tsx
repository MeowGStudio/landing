import type { HeadFC, PageProps } from "gatsby"
import { MessageIsland } from "../components/MessageIsland"
import { Seo } from "../components/Seo"

// Contenido temporal: reemplazar cuando exista el copy de la tienda
export default function ShopPage(_props: PageProps) {
  return (
    <MessageIsland tag="Tienda" title="Tienda en construcción" text="Estamos preparando este espacio. Vuelve pronto." />
  )
}

export const Head: HeadFC = () => (
  <Seo
    title="Tienda — Yohocat Studio"
    pathname="/shop/"
    description="La tienda de Yohocat Studio está en construcción. Vuelve pronto."
  />
)
