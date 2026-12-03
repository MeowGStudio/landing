import { createContext, useContext } from "react"
import type { HomeRefs } from "../types"

export type LayoutRefs = Pick<HomeRefs, "hud" | "footer">

export const LayoutContext = createContext<LayoutRefs | null>(null)

export function useLayoutRefs(): LayoutRefs {
  const refs = useContext(LayoutContext)
  if (!refs) throw new Error("useLayoutRefs debe usarse dentro de <Layout>")
  return refs
}
