import type { Metadata, Viewport } from 'next'
import { Newsreader, IBM_Plex_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from '@vercel/analytics/next'
import { experience, profile, toolkit } from '@/lib/content'
import './globals.css'

const SITE_URL = 'https://www.aaryanshrestha00.com.np'
// Preview deployments are built with VERCEL_ENV=preview and must stay out of the index,
// otherwise every alias competes with the production URL for the same query.
const isProduction = process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === 'production'
const SITE_TITLE = 'Aaryan Shrestha — Full Stack Developer'
const SITE_DESCRIPTION =
  'Portfolio of Aaryan Shrestha, a full stack developer in Kathmandu, Nepal. Web applications, APIs and data dashboards built with Java, Python, React and Next.js.'

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s — Aaryan Shrestha',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Aaryan Shrestha',
    'Aaryan Shrestha portfolio',
    'full stack developer Nepal',
    'full stack developer Kathmandu',
    'web developer Kathmandu',
    'Java developer Nepal',
    'Next.js developer Nepal',
    'REST API development',
    'data dashboards',
  ],
  authors: [{ name: 'Aaryan Shrestha', url: profile.github }],
  creator: 'Aaryan Shrestha',
  publisher: 'Aaryan Shrestha',
  category: 'Portfolio',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: 'Aaryan Shrestha',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: 'en_US',
    profile: { firstName: profile.first, lastName: profile.last },
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Aaryan Shrestha — Full Stack Developer, Kathmandu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image.png'],
  },
  robots: isProduction
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
      }
    : { index: false, follow: false },
  formatDetection: { email: false, address: false, telephone: false },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0f0f' },
  ],
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    givenName: profile.first,
    familyName: profile.last,
    jobTitle: profile.role,
    url: SITE_URL,
    image: `${SITE_URL}${profile.portrait}`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.place,
      addressRegion: 'Bagmati',
      addressCountry: 'NP',
    },
    sameAs: [profile.github],
    worksFor: {
      '@type': 'Organization',
      name: experience[0].company,
      url: experience[0].url,
    },
    alumniOf: [
      { '@type': 'EducationalOrganization', name: 'St. Lawrence College' },
      { '@type': 'EducationalOrganization', name: 'Valley Public High School' },
    ],
    knowsAbout: toolkit.flatMap((group) => group.items),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Aaryan Shrestha',
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#person` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#person` },
  },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${newsreader.variable} ${plexMono.variable} bg-bg font-serif text-body antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
