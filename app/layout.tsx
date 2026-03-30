import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://screenshot-to-shadcn-section-genera.vercel.app';
const title = 'Screenshot to shadcn/ui Section Generator';
const description =
  'Upload a landing page screenshot and convert it into clean shadcn/ui + Tailwind section code for Next.js workflows.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'screenshot to shadcn',
    'screenshot to shadcn ui',
    'screenshot to tailwind',
    'section generator',
    'nextjs ui generator'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: title,
    url: siteUrl,
    description
  };

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        {children}
      </body>
    </html>
  );
}
