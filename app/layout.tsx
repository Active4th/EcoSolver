import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EcoSolver — Erasmus+ KA220-HED Partnership',
  description:
    'Interdisciplinary Research-Based Education Framework for Sustainable Urban Infrastructure. International Erasmus+ KA220-HED consortium invitation.',
  openGraph: {
    title: 'EcoSolver — Erasmus+ KA220-HED Partnership',
    description:
      'Interdisciplinary Research-Based Education Framework for Sustainable Urban Infrastructure. International Erasmus+ KA220-HED consortium invitation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoSolver — Erasmus+ KA220-HED Partnership',
    description:
      'Interdisciplinary Research-Based Education Framework for Sustainable Urban Infrastructure.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F7F6F2] text-[#141A1F] font-sans antialiased selection:bg-[#14532D]/15 selection:text-[#14532D]"
      >
        {children}
      </body>
    </html>
  );
}
