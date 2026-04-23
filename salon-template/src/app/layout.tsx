import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bella Donna - Salón de Belleza Femenina',
  description: 'Experimenta un cuidado capilar excepcional en un ambiente de lujo y tranquilidad. Tu belleza es nuestra pasión.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
