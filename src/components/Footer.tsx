import { Link } from "gatsby"
import { forwardRef } from "react"

export const Footer = forwardRef<HTMLElement>(function Footer(_props, ref) {
  return (
    <footer ref={ref} className="site-footer">
      <p>Hecho con papel, píxeles y un gato curioso. Yohocat Studio, 2026.</p>
      <Link className="footer-link" to="/shop/">
        Tienda
      </Link>
    </footer>
  )
})
