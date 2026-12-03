import type { GatsbyConfig } from "gatsby"

// Sin pathPrefix: el sitio vive en la raíz del dominio.
const config: GatsbyConfig = {
  siteMetadata: {
    siteUrl: "https://yohocatstudio.com",
  },
  jsxRuntime: "automatic",
  trailingSlash: "always",
  plugins: [],
}

export default config
