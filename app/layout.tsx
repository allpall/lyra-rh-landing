import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Lyntra RH - Transformamos la Gestión del Talento',
  description: 'Soluciones integrales de recursos humanos que impulsan el crecimiento de tu empresa en México',
  keywords: 'recursos humanos, reclutamiento, nómina, outsourcing, consultoría RH, México',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}