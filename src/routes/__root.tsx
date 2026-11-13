import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { OG_CARD_HEIGHT, OG_CARD_WIDTH, SITE_NAME, ogCard } from '@/lib/site'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: SITE_NAME },
      { name: 'author', content: SITE_NAME },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      // Site default card. Article routes override these four with their own photo.
      { property: 'og:image', content: ogCard() },
      { property: 'og:image:width', content: String(OG_CARD_WIDTH) },
      { property: 'og:image:height', content: String(OG_CARD_HEIGHT) },
      {
        property: 'og:image:alt',
        content: 'PublicSafetyFactsHawaii, firefighter pay and labor facts',
      },
      { name: 'twitter:image', content: ogCard() },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', type: 'image/jpeg', href: '/logo.jpg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'alternate', type: 'application/rss+xml', title: SITE_NAME, href: '/rss.xml' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <main id="main-content">{children}</main>
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <>
      <SiteHeader />
      <div className="article-wrap">
        <div className="article-body">
          <h1>Page not found</h1>
          <p>
            That page does not exist or has moved.{' '}
            <Link to="/" className="disclaimer-link">
              Go to the home page
            </Link>
            .
          </p>
        </div>
      </div>
      <SiteFooter />
    </>
  )
}
