import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: "#c5a059",
}

export const metadata: Metadata = {
  metadataBase: new URL('https://react-modular-datepicker.vercel.app'),
  applicationName: 'React Modular Datepicker',
  title: {
    template: '%s | React Modular Datepicker',
    default: 'React Modular Datepicker - Headless & Modular React Calendar Component',
  },
  description: 'A modular, lightweight, accessible, and type-safe React datepicker library. Customizable styling, single/range modes, localized calendars, and a headless useDates hook.',
  keywords: [
    'react',
    'datepicker',
    'date-picker',
    'calendar',
    'react-calendar',
    'date-range-picker',
    'headless-ui',
    'tailwind-css',
    'css-variables',
    'typescript',
    'react-component',
    'useDates',
    'dayjs',
    'modular-datepicker',
    'accessible-datepicker',
    'wai-aria',
  ],
  creator: 'https://www.spidfair.com',
  openGraph: {
    type: 'website',
    locale: 'en',
    url: 'https://react-modular-datepicker.vercel.app',
    title: 'React Modular Datepicker - Headless & Modular React Calendar Component',
    description: 'Modular, lightweight, accessible, and type-safe React datepicker library. Customizable styling with single/range modes and headless hook support.',
    siteName: 'React Modular Datepicker',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'React Modular Datepicker - Modular, Lightweight & Type-Safe Datepicker',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'React Modular Datepicker',
    description: 'Modular, lightweight, accessible, and type-safe React datepicker library.',
    images: ['/opengraph-image'],
  },
  verification: {
    google: 'cPwTWWsKpgpJaiwv1lo8Q16c19J9l6bztgp4-o5BXiw',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'React Modular Datepicker',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  url: 'https://react-modular-datepicker.vercel.app',
  description:
    'A modular, lightweight, accessible, and type-safe React datepicker library with customizable styling, single/multiple/range modes, localized calendars, and a headless useDates hook.',
  license: 'https://opensource.org/licenses/MIT',
  creator: {
    '@type': 'Person',
    url: 'https://www.spidfair.com',
  },
  sameAs: [
    'https://github.com/Dragate/react-modular-datepicker',
    'https://www.npmjs.com/package/react-modular-datepicker',
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <RootProvider>{children}</RootProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
        {process.env.NODE_ENV === 'production' && <SpeedInsights />}
      </body>
    </html>
  );
}
