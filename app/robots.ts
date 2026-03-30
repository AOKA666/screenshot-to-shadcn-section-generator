import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://screenshot-to-shadcn-section-genera.vercel.app/sitemap.xml'
  };
}
