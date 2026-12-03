import { Link } from "gatsby"
import { forwardRef } from "react"
import { NAV_ITEMS } from "../content/nav"
import { PixelIcon } from "./PixelIcon"

export const Header = forwardRef<HTMLElement>(function Header(_props, ref) {
  return (
    <nav ref={ref} className="hud" aria-label="Secciones">
      <ul className="hud-list">
        {NAV_ITEMS.map((item, i) => (
          <li key={item.id}>
            <Link className="hud-slot" to={`/#${item.id}`} style={{ "--c": `var(--${item.color})` } as React.CSSProperties}>
              <span className="hud-key" aria-hidden="true">
                {i + 1}
              </span>
              <span className="hud-icon" aria-hidden="true">
                <PixelIcon name={item.icon} />
              </span>
              <span className="hud-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hud-xp" aria-hidden="true">
        <i />
      </div>
    </nav>
  )
})
