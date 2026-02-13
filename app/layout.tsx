import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'

import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'i-Interim | Recrutement & Interim Aeroportuaire',
  description:
    "Agence d'interim specialisee dans les metiers aeroportuaires : assistance en escale, surete, handling, piste, accueil passagers. Trouvez votre mission des aujourd'hui.",
  keywords: ['interim', 'aeroportuaire', 'emploi', 'recrutement', 'aeroport', 'handling', 'surete'],
}

export const viewport: Viewport = {
  themeColor: '#1a3f6f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
