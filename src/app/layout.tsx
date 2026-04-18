import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <header className="main-header">
          <div className="header-container">
            <Link href="/" className="header-logo">WeatherNow</Link>
            <nav className="header-nav">
              <Link href="/">Início</Link>
              <Link href="/sobre">Sobre</Link>
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  )
}