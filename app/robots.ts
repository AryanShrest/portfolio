import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://www.aaryanshrestha00.com.np/sitemap.xml',
    host: 'www.aaryanshrestha00.com.np',
  }
}
