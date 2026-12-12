import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProfileChat from '@/components/ProfileChat'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Francesco Lucignano – PMO | ICT | Business Analyst',
  description: 'Portfolio professionale di Francesco Lucignano. Specializzato in Project Management, ICT e Business Analysis con oltre 15 anni di esperienza.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <a href="#contenuto" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:p-4">Vai al contenuto</a>
          <Header />
          <main id="contenuto" tabIndex={-1} className="flex-grow scroll-mt-20">
            {children}
          </main>
          <Footer />
          <ProfileChat />
        </div>
      </body>
    </html>
  )
}
