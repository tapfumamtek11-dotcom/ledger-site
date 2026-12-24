import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Ledger — The 6 PM Pocket Accountant for Zimbabwe SMEs',
  description:
    'Know your exact daily profit before you lock your shop. Turn daily USD, ZiG, EcoCash, and InnBucks sales into plain-English profit summaries and bank-ready records in 10 seconds a day.',
  openGraph: {
    title: 'Ledger — Know Your Exact Daily Profit Before You Lock Your Shop',
    description:
      'Built for Harare retail, auto workshops, hardware stores, and salons. Plain English, multi-currency, bank-ready.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
