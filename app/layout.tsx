import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: '--font-montserrat'
});

export const metadata: Metadata = {
  title: 'Instituto Paredão | Transformando vidas através do esporte e cultura',
  description: 'ONG fundada em 2013 com a missão de transformar a realidade de jovens da comunidade através de atividades socioesportivas e culturais como jiu-jitsu, capoeira e percussão.',
  generator: 'v0.app',
  keywords: ['ONG', 'Instituto Paredão', 'jiu-jitsu', 'capoeira', 'percussão', 'transformação social', 'jovens', 'comunidade', 'São Paulo'],
  icons: {
    icon: '/logo.jpg',
    apple: '/logo.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
