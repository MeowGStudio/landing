import { writeFile } from "node:fs/promises"
import path from "node:path"
import type { GatsbyNode } from "gatsby"

interface SitemapQuery {
  site: { siteMetadata: { siteUrl: string } }
  allSitePage: { nodes: { path: string }[] }
}

export const onPostBuild: GatsbyNode["onPostBuild"] = async ({ graphql, reporter }) => {
  const result = await graphql<SitemapQuery>(`
    {
      site {
        siteMetadata {
          siteUrl
        }
      }
      allSitePage {
        nodes {
          path
        }
      }
    }
  `)

  if (result.errors || !result.data) {
    reporter.panicOnBuild("No se pudo generar sitemap.xml", result.errors)
    return
  }

  const { siteUrl } = result.data.site.siteMetadata
  const today = new Date().toISOString().slice(0, 10)
  const urls = result.data.allSitePage.nodes
    .map((node) => node.path)
    .filter((p) => !/^\/(404|dev-404-page)/.test(p))
    .sort()
    .map((p) =>
      [
        "  <url>",
        `    <loc>${siteUrl}${p}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        "    <changefreq>monthly</changefreq>",
        `    <priority>${p === "/" ? "1.0" : "0.7"}</priority>`,
        "  </url>",
      ].join("\n")
    )

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n")

  await writeFile(path.resolve("public", "sitemap.xml"), xml, "utf8")
  reporter.info(`sitemap.xml generado con ${urls.length} URL(s)`)
}
