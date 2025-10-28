import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/contexts/CartContext"
import CartModal from "@/components/cart-modal"
import "./globals.css"

export const metadata: Metadata = {
  title: "Little Treasures - Sản phẩm cho em bé",
  description: "Sản phẩm chất lượng cao cho em bé",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <CartProvider>
          {children}
          <CartModal />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
