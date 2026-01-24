import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { Metadata, Viewport } from 'next';

// Configure the Editorial font
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair', // This creates a CSS variable
  display: 'swap',
});

// Configure the Body font
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover', // This is the crucial line for iPhones
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export const metadata: Metadata = {
  title: 'Mukite Wa Nameme | Portfolio',
  description: 'Professional Model Portfolio',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}