import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'MediVault',
  description: 'Your secure digital medical vault.',
};
// Note: we explicitly add icons below so you can place favicon files under /public
// and control which files are served to browsers. Next's App Router also serves
// src/app/favicon.ico automatically; to prefer the files in /public, remove
// src/app/favicon.ico or keep only the public versions.

export const icons = {
  icon: [
    { url: '/favicon.ico' },
    { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
  apple: '/apple-touch-icon.png',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body
        className={cn(
          'relative h-full font-body antialiased'
        )}
      >
        <main className="relative flex flex-col min-h-screen">
          <div className="flex-grow flex-1">{children}</div>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
