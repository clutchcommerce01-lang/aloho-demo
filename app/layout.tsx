import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/shared/WhatsAppFloat';
import Providers from '@/components/layout/Providers';
import { Toaster } from 'react-hot-toast';

const siteUrl = 'https://aloho.es';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Aloho Visión y Audio | Óptica en Ceutí, Murcia',
    template: '%s | Aloho – Óptica Ceutí, Murcia',
  },
  description:
    'Óptica en Ceutí, Murcia. Especialistas en optometría, gafas graduadas, gafas de sol y lentes de contacto. Atención personalizada y familiar.',
  keywords: [
    'óptica ceutí', 'óptica murcia', 'gafas murcia', 'optometrista ceutí',
    'gafas graduadas murcia', 'gafas de sol murcia', 'lentes de contacto murcia',
    'control miopía', 'optometría pediátrica murcia',
    'óptica cerca de mí', 'Aloho visión audio',
  ],
  authors: [{ name: 'Almudena Guillén Vigueras', url: siteUrl }],
  creator: 'Aloho Visión y Audio',
  publisher: 'Aloho Visión y Audio',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: siteUrl,
    siteName: 'Aloho Visión y Audio',
    title: 'Aloho Visión y Audio | Óptica en Ceutí, Murcia',
    description: 'Tu centro de salud visual en Ceutí, Murcia.',
    images: [{ url: '/images/logos/LOGO ALOHO.png', width: 1200, height: 630, alt: 'Aloho Visión y Audio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aloho Visión y Audio | Óptica en Ceutí, Murcia',
    description: 'Tu centro de salud visual en Ceutí, Murcia.',
    images: ['/images/logos/LOGO ALOHO.png'],
  },
  alternates: { canonical: siteUrl },
  verification: { google: '' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <head>
        {/* Schema.org LocalBusiness – SEO local Ceutí, Murcia */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['Optician', 'LocalBusiness'],
              name: 'Aloho Visión y Audio',
              image: `${siteUrl}/images/logos/LOGO%20ALOHO.png`,
              description: 'Centro especializado en salud visual en Ceutí, Murcia. Optometría, gafas y lentes de contacto.',
              url: siteUrl,
              telephone: '+34868946046',
              email: 'alohovisionyaudio@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Calle Huete, 71',
                addressLocality: 'Ceutí',
                addressRegion: 'Murcia',
                postalCode: '30562',
                addressCountry: 'ES',
              },
              geo: { '@type': 'GeoCoordinates', latitude: 38.0769, longitude: -1.2782 },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '10:00', closes: '13:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '17:00', closes: '20:00',
                },
              ],
              sameAs: [
                'https://instagram.com/aloho_visionaudio',
                'https://facebook.com/alohovisionyaudio',
                'https://tiktok.com/@aloho_visionaudio',
              ],
              priceRange: '€€',
              currenciesAccepted: 'EUR',
              paymentAccepted: 'Efectivo, Tarjeta, PayPal, Stripe',
              areaServed: ['Ceutí', 'Murcia', 'Lorquí', 'Archena', 'Molina de Segura'],
              hasMap: 'https://maps.google.com/?q=Calle+Huete+71+Ceutí+Murcia',
              founder: {
                '@type': 'Person',
                name: 'Almudena Guillén Vigueras',
                jobTitle: 'Optometrista',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ fontFamily: 'Lato, sans-serif' }}>
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <Toaster position="bottom-right" />
        </Providers>
      </body>
    </html>
  );
}
