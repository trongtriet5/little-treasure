"use client"

import { useState, memo, useCallback } from "react"
import { ShoppingCart, Menu, X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/CartContext"

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { setIsOpen: setCartOpen, getTotalItems } = useCart()
  
  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev)
  }, [])
  
  const handleCartClick = useCallback(() => {
    setCartOpen(true)
  }, [setCartOpen])

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 hover:scale-105 transition-transform duration-300">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-400 rounded-xl flex items-center justify-center shadow-md">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">Little Treasures</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/" className="text-gray-600 hover:text-rose-400 transition-all duration-300 hover:scale-105">
              Trang chủ
            </a>
            <a href="/products" className="text-gray-600 hover:text-rose-400 transition-all duration-300 hover:scale-105">
              Sản phẩm
            </a>
            <a href="/about" className="text-gray-600 hover:text-rose-400 transition-all duration-300 hover:scale-105">
              Về chúng tôi
            </a>
            <a href="/contact" className="text-gray-600 hover:text-rose-400 transition-all duration-300 hover:scale-105">
              Liên hệ
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-gray-600 hover:text-rose-400 hover:bg-rose-50 rounded-full transition-all duration-300">
              <Heart className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative text-gray-600 hover:text-rose-400 hover:bg-rose-50 rounded-full transition-all duration-300"
              onClick={handleCartClick}
            >
              <ShoppingCart className="w-5 h-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-xs rounded-full flex items-center justify-center shadow-md font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <button onClick={toggleMenu} className="md:hidden text-gray-600 hover:text-rose-400 transition-colors">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <a href="/" className="block px-4 py-2 text-gray-600 hover:text-rose-400 hover:bg-rose-50 rounded-lg transition-all duration-300">
              Trang chủ
            </a>
            <a href="/products" className="block px-4 py-2 text-gray-600 hover:text-rose-400 hover:bg-rose-50 rounded-lg transition-all duration-300">
              Sản phẩm
            </a>
            <a href="/about" className="block px-4 py-2 text-gray-600 hover:text-rose-400 hover:bg-rose-50 rounded-lg transition-all duration-300">
              Về chúng tôi
            </a>
            <a href="/contact" className="block px-4 py-2 text-gray-600 hover:text-rose-400 hover:bg-rose-50 rounded-lg transition-all duration-300">
              Liên hệ
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

export default memo(Header)
