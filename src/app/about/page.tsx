import { AboutView } from '@/components/about/AboutView'
import { generatePageMetadata, generateAboutJsonLd } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = generatePageMetadata({
  title: 'About',
  description:
    'Ajaypal Singh is Founder & CEO, Ojaven — the all-in-one platform for marketing agencies. The story of how curiosity about technology turned into founding Ojaven.',
  path: '/about',
  image: '/og/about.png',
  type: 'profile',
})

export default function AboutPage() {
  const jsonLd = generateAboutJsonLd()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutView />
    </>
  )
}
