import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SGX RFP2 - Backtesting',
  description: 'Backtesting application for SGX RFP2'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
