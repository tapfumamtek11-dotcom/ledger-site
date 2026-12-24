import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ledger — Pocket Accountant for Zimbabwean SMEs',
  description:
    'Know your exact daily profit before you lock your shop. USD, ZiG, EcoCash, and InnBucks reconciled in 10 seconds a day.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#FAFAFA] text-[#09090B] antialiased selection:bg-[#09090B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
