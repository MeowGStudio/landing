// Utilidades que solo se llaman desde efectos (nunca durante el render).
export const isMobile = (): boolean => window.innerWidth <= 760

export const centerOf = (el: Element): { x: number; y: number } => {
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY }
}

export const pinLine = (buoy: HTMLElement): number =>
  isMobile() ? buoy.offsetHeight / 2 + Math.max(16, window.innerHeight * 0.02) : window.innerHeight / 2

export const textUnit = (): number => Math.max(isMobile() ? 250 : 300, window.innerHeight * 0.4)

export function required<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector)
  if (!el) throw new Error(`Falta el elemento ${selector}`)
  return el
}

export const all = <T extends Element>(root: ParentNode, selector: string): T[] =>
  Array.from(root.querySelectorAll<T>(selector))
