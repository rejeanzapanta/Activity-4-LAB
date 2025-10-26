import './globals.css'

export const metadata = {
  title: 'Rejean Zapanta - Portfolio',
  description: 'Professional portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}