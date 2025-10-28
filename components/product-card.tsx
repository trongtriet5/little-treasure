"use client"

import { memo, useMemo, useCallback } from "react"
import { Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/contexts/CartContext"

interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
  badge: string
}

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()
  
  const discount = useMemo(() => 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
    [product.originalPrice, product.price]
  )

  const handleAddToCart = useCallback(() => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      badge: product.badge,
    })
  }, [addToCart, product])
  
  const stars = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => i < Math.floor(product.rating))
  }, [product.rating])

  return (
    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white rounded-2xl hover:-translate-y-1 group">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-rose-50 to-pink-50 h-64 rounded-t-2xl">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Badge */}
        <div className="absolute top-3 right-3 bg-rose-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
          {product.badge}
        </div>
        {/* Discount */}
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            -{discount}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 text-sm">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            {stars.map((isFilled, i) => (
              <Star
                key={i}
                className={`w-4 h-4 transition-all ${
                  isFilled ? "fill-yellow-400 text-yellow-400 drop-shadow-sm" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-bold text-rose-400">{product.price.toLocaleString("vi-VN")}₫</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">{product.originalPrice.toLocaleString("vi-VN")}₫</span>
          )}
        </div>

        {/* Button */}
        <Button
          onClick={handleAddToCart}
          className="w-full bg-rose-400 hover:bg-rose-500 text-white gap-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
        >
          <ShoppingCart className="w-4 h-4" />
          Thêm vào giỏ
        </Button>
      </div>
    </Card>
  )
}

export default memo(ProductCard)
