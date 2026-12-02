import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/lib/scroll';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#f4f2ee',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://vigneshportfolio-roan.vercel.app'),
  title: 'Vignesh S — Java Full Stack Developer',
  description: 'Java Full Stack Developer who builds complete web applications end to end using Spring Boot, React.js and MySQL.',
  authors: [{ name: 'Vignesh S', url: 'https://github.com/Erormaker' }],
  openGraph: {
    title: 'Vignesh S — Java Full Stack Developer',
    description: 'Java Full Stack Developer who builds complete web applications end to end using Spring Boot, React.js and MySQL.',
    url: 'https://vigneshportfolio-roan.vercel.app/',
    siteName: 'Vignesh S Portfolio',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Vignesh S — Java Full Stack Developer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: `
          :root {
            --paper: #f4f2ee;
            --card: #ffffff;
            --ink: #0d0d0d;
            --ink-2: #3a3a3a;
            --mute: #77756f;
            --faint: #a9a6a0;
            --line: rgba(13, 13, 13, 0.1);
            --soft: #e9e6e0;
            --ease: cubic-bezier(0.16, 1, 0.3, 1);
            --gutter: clamp(18px, 4vw, 64px);
          }
          html, body {
            background-color: #f4f2ee !important;
            color: #0d0d0d !important;
          }
        `}} />
      </head>
      <body className="antialiased min-h-screen bg-[#f4f2ee] text-[#0d0d0d] selection:bg-[#0d0d0d] selection:text-[#f4f2ee]">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
