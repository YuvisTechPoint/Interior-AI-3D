import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import type { Metadata } from 'next';
import Script from 'next/script';

// Configure the Inter font
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Configure the Playfair Display font
const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Interior AI 3D - Laminate Design Finder',
  description: 'Find the perfect laminate design for your interior with our 3D visualization tool',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-gray-50">
        {children}
        
        {/* Add Three.js from CDN as a fallback */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
} 