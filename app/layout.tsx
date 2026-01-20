import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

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