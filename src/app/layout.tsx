
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { CookieBanner } from '@/components/layout/cookie-banner';

export const metadata: Metadata = {
  title: {
    default: 'Book Your Medical | Your Health, Simplified',
    template: '%s | Book Your Medical',
  },
  description: 'Easily book medical appointments online. Find doctors, clinics, and specialists near you with Book Your Medical.',
  keywords: ['medical booking', 'doctor appointment', 'online booking', 'healthcare'],
  openGraph: {
    title: 'Book Your Medical | Your Health, Simplified',
    description: 'Easily book medical appointments online. Find doctors, clinics, and specialists near you with Book Your Medical.',
    type: 'website',
    locale: 'en_US',
    url: 'https://bookyourmedical.com',
    siteName: 'Book Your Medical',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:px-4 focus:py-3 focus:top-4 focus:left-4 focus:bg-background focus:text-foreground focus:border focus:rounded-md">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <Toaster />
      </body>
    </html>
  );
}
