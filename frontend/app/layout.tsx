import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'

/**
 * Applique le thème avant l'hydratation à partir de la préférence stockée
 * (`edupredict:theme`) ou de `prefers-color-scheme` (mode Système), pour
 * éviter tout flash de thème incorrect au chargement.
 */
const themeInitScript = `(function(){try{var stored=localStorage.getItem('edupredict:theme');var theme=stored==='dark'||stored==='light'?stored:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var isDark=theme==='dark';var classes=document.documentElement.classList;classes.remove('light','dark');classes.add(isDark?'dark':'light');document.documentElement.style.colorScheme=isDark?'dark':'light';}catch(e){}})();`

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'EduPredict — Prédiction des performances académiques',
    template: '%s · EduPredict',
  },
  description:
    "EduPredict analyse le profil académique d'un étudiant et estime son niveau de performance grâce à un modèle de Machine Learning.",
  applicationName: 'EduPredict',
  authors: [{ name: 'EduPredict' }],
  keywords: [
    'prédiction académique',
    'machine learning',
    'réussite scolaire',
    'analyse pédagogique',
    'EduPredict',
  ],
  openGraph: {
    title: 'EduPredict — Prédiction des performances académiques',
    description:
      "Estimez le niveau de performance d'un étudiant à partir de ses données académiques et de ses habitudes d'étude.",
    type: 'website',
    locale: 'fr_FR',
    siteName: 'EduPredict',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f9fd' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0b0d' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
