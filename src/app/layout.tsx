import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/providers/theme-provider';
import { LenisProvider } from '@/providers/lenis-provider';
import { Preloader } from '@/components/preloader/Preloader';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import {
  generatePortfolioMetadata,
  buildPersonJsonLd,
  buildWebSiteJsonLd,
} from '@/lib/seo';
import { ResumeProvider } from '@/context/ResumeContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = generatePortfolioMetadata({
  type: 'profile',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = buildPersonJsonLd();
  const webSiteJsonLd = buildWebSiteJsonLd();

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased`}
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Summary" />
        {/* Structured Data (JSON-LD only): Person, WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative selection:bg-indigo-600 selection:text-white">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LenisProvider>
            <ResumeProvider>
              {/* Preloader intro sequence */}
              <Preloader />

              {/* Global floating navigation */}
              <Navbar />

              {/* Main content landmark */}
              <div id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
                {children}
              </div>

              {/* Global footer */}
              <Footer />
            </ResumeProvider>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
