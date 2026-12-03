import { useState } from "react"
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect"

// null en SSR e hidratación, para que servidor y cliente rendericen lo mismo.
export function useReducedMotion(): boolean | null {
  const [reduced, setReduced] = useState<boolean | null>(null)

  useIsomorphicLayoutEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  return reduced
}
