import Script from 'next/script'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import {
  Cormorant_Garamond,
  Lora,
  Petrona,
  Playfair_Display,
} from 'next/font/google'
import { Providers } from '@/components/providers'
import { getLocationFromAcceptLanguage } from '@/lib/store/utils'
import './globals.css'

const spiritualDisplay = Cormorant_Garamond({
  variable: '--font-spiritual-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
})

const spiritualItalic = Playfair_Display({
  variable: '--font-spiritual-italic',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['italic'],
  display: 'swap',
})

const spiritualClassic = Lora({
  variable: '--font-spiritual-classic',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
})

const petronaLight = Petrona({
  variable: '--font-petrona-light',
  subsets: ['latin'],
  weight: '300',
  display: 'swap',
})

const META_PIXEL_SCRIPT = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1688723086083158');
fbq('track', 'PageView');`

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? 'localhost:3000'}`,
  ),
  title: 'AURA ✦ Spiritual Practice & Meditation Space',
  description:
    'A space for sharing, discovering, and promoting meditation, Reiki, sound therapy, and energy practices.',
  openGraph: {
    type: 'website',
    siteName: 'AURA',
    title: 'AURA ✦ Spiritual Practice & Meditation Space',
    description:
      'A space for sharing, discovering, and promoting meditation, Reiki, sound therapy, and energy practices.',
    images: [
      {
        url: '/social.jpg',
        width: 1024,
        height: 601,
        alt: 'AURA meditation and spiritual practice space',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURA ✦ Spiritual Practice & Meditation Space',
    description:
      'A space for sharing, discovering, and promoting meditation, Reiki, sound therapy, and energy practices.',
    images: ['/social.jpg'],
  },
}

export const instant = false

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const requestHeaders = await headers()
  const initialLocale =
    getLocationFromAcceptLanguage(requestHeaders.get('accept-language')) ?? 'en'

  return (
    <html
      lang={initialLocale === 'ua' ? 'uk' : initialLocale}
      className={`${spiritualDisplay.variable} ${spiritualItalic.variable} ${spiritualClassic.variable} ${petronaLight.variable}`}
    >
      <head>
        <Script id='meta-pixel' strategy='beforeInteractive'>
          {META_PIXEL_SCRIPT}
        </Script>
      </head>
      <body>
        <noscript>
          <img
            height='1'
            width='1'
            style={{ display: 'none' }}
            src='https://www.facebook.com/tr?id=1688723086083158&ev=PageView&noscript=1'
            alt=''
          />
        </noscript>
        <Providers initialLocale={initialLocale}>{children}</Providers>
      </body>
    </html>
  )
}
