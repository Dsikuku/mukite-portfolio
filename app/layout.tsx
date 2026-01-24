import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { Metadata, Viewport } from 'next';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  // Simplified to white since we are forcing light mode
  themeColor: '#ffffff',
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
    /* colorScheme: 'light' is the key to stopping the "glassy/invisible" text bug on iOS */
    <html lang="en" className={`${playfair.variable} ${inter.variable} light`} style={{ colorScheme: 'light' }}>
      <body className="antialiased bg-white text-black">
        {children}
      </body>
    </html>
  );
}