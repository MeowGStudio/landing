const SITE_URL = "https://yohocatstudio.com"
const SITE_NAME = "Yohocat Studio"
const IMAGE = `${SITE_URL}/images/logo.png`

interface SeoProps {
  title: string
  description: string
  // Ruta con barra final; si se omite (404) no hay canonical
  pathname?: string
  twitterDescription?: string
  noindex?: boolean
}

export function Seo({ title, description, pathname, twitterDescription, noindex }: SeoProps) {
  const url = pathname ? `${SITE_URL}${pathname}` : undefined

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={IMAGE} />
      <meta property="og:image:alt" content="Logotipo de Yohocat Studio" />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={twitterDescription ?? description} />
      <meta name="twitter:image" content={IMAGE} />
      <script type="application/ld+json">
        {JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` })}
      </script>
    </>
  )
}
