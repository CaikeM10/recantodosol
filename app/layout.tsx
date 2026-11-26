import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Recanto do Sol | Espaço de Piscina & Lazer',
  description: 'Seu momento de descanso começa aqui. Consulte datas, valores e informações do Recanto do Sol pelo WhatsApp.',
  applicationName: 'Recanto do Sol',
  openGraph: {
    title: 'Recanto do Sol | Espaço de Piscina & Lazer',
    description: 'Conforto, diversão e tranquilidade em um só lugar.',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logorecantodosol-lNkcIdqBlymruVbgTGQDhya52oEn3e.jpg', width: 1080, height: 1080, alt: 'Logo do Recanto do Sol' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Recanto do Sol | Espaço de Piscina & Lazer',
    description: 'Seu momento de descanso começa aqui.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logorecantodosol-lNkcIdqBlymruVbgTGQDhya52oEn3e.jpg'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFF8E9',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
