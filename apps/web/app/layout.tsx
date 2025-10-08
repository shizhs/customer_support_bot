import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { QueryProvider } from '@/components/providers/query-provider';
import { AuthProvider } from '@/components/providers/auth-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: process.env.NEXT_PUBLIC_APP_NAME || 'Travel Support',
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME || 'Travel Support'}`,
  },
  description: 'AI-powered customer support for all your travel needs',
  keywords: [
    'travel',
    'support',
    'booking',
    'flights',
    'hotels',
    'car rental',
    'customer service',
  ],
  authors: [
    {
      name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Travel Company',
    },
  ],
  creator: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Travel Company',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: process.env.NEXT_PUBLIC_APP_NAME || 'Travel Support',
    description: 'AI-powered customer support for all your travel needs',
    siteName: process.env.NEXT_PUBLIC_APP_NAME || 'Travel Support',
  },
  twitter: {
    card: 'summary_large_image',
    title: process.env.NEXT_PUBLIC_APP_NAME || 'Travel Support',
    description: 'AI-powered customer support for all your travel needs',
    creator: '@travelcompany',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${inter.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <AuthProvider>
              <div className='relative flex min-h-screen flex-col'>
                <div className='flex-1'>{children}</div>
              </div>
              <Toaster />
            </AuthProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}