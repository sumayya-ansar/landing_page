import './globals.css'

export const metadata = {
  title: 'Shirees Bakes - Landing',
  description: 'Delicious handcrafted cakes - Landing page',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  )
}
