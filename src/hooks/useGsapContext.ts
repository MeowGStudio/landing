import { gsap } from "../lib/gsap"
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect"

export function useGsapContext(
  scope: React.RefObject<Element>,
  setup: (ctx: gsap.Context) => void | (() => void),
  deps: React.DependencyList
): void {
  useIsomorphicLayoutEffect(() => {
    if (!scope.current) return
    let cleanup: void | (() => void)
    const ctx = gsap.context((self) => {
      cleanup = setup(self)
    }, scope.current)

    return () => {
      cleanup?.()
      ctx.revert()
    }
  }, deps)
}
