"use client"

import { useState } from "react"
import { ShoppingCart, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ProductCard from "@/components/product-card"
import Header from "@/components/header"
import Footer from "@/components/footer"

const allProducts = [
  {
    id: 1,
    name: "Bộ đồ chơi xếp hình thông minh",
    price: 450000,
    originalPrice: 599000,
    rating: 4.8,
    reviews: 234,
    image: "/baby-stacking-blocks-toy-colorful.jpg",
    badge: "Bán chạy",
    category: "Đồ chơi",
  },
  {
    id: 2,
    name: "Gối ngủ hình thú cưng",
    price: 320000,
    originalPrice: 420000,
    rating: 4.9,
    reviews: 189,
    image: "/cute-animal-pillow-for-baby-soft.jpg",
    badge: "Mới",
    category: "Phụ kiện",
  },
  {
    id: 3,
    name: "Bộ quần áo cotton hữu cơ",
    price: 280000,
    originalPrice: 380000,
    rating: 4.7,
    reviews: 156,
    image: "/organic-cotton-baby-clothes-set.jpg",
    badge: "Giảm giá",
    category: "Quần áo",
  },
  {
    id: 4,
    name: "Xe đẩy đồ chơi gỗ",
    price: 550000,
    originalPrice: 750000,
    rating: 4.9,
    reviews: 201,
    image: "/wooden-baby-walker-toy-cart.jpg",
    badge: "Bán chạy",
    category: "Đồ chơi",
  },
  {
    id: 5,
    name: "Bộ chăm sóc da em bé",
    price: 380000,
    originalPrice: 520000,
    rating: 4.8,
    reviews: 178,
    image: "/baby-skincare-set-organic-natural.jpg",
    badge: "Chất lượng",
    category: "Chăm sóc",
  },
  {
    id: 6,
    name: "Nệm chống trào ngược",
    price: 890000,
    originalPrice: 1200000,
    rating: 4.9,
    reviews: 267,
    image: "/anti-reflux-baby-mattress-comfortable.jpg",
    badge: "Bán chạy",
    category: "Phụ kiện",
  },
  {
    id: 7,
    name: "Bộ quần áo sơ sinh cao cấp",
    price: 320000,
    originalPrice: 450000,
    rating: 4.6,
    reviews: 142,
    image: "/organic-cotton-baby-clothes-set.jpg",
    badge: "Mới",
    category: "Quần áo",
  },
  {
    id: 8,
    name: "Đồ chơi giáo dục cho bé 1 tuổi",
    price: 590000,
    originalPrice: 750000,
    rating: 4.7,
    reviews: 198,
    image: "/baby-stacking-blocks-toy-colorful.jpg",
    badge: "Bán chạy",
    category: "Đồ chơi",
  },
  {
    id: 9,
    name: "Sữa tắm organic cho em bé",
    price: 150000,
    originalPrice: 200000,
    rating: 4.8,
    reviews: 326,
    image: "/baby-skincare-set-organic-natural.jpg",
    badge: "Mới",
    category: "Chăm sóc",
  },
]

const categories = ["Tất cả", "Đồ chơi", "Quần áo", "Phụ kiện", "Chăm sóc"]

export default function ProductsPage() {
  const [displayCount, setDisplayCount] = useState(6)
  const [selectedCategory, setSelectedCategory] = useState("Tất cả")

  // Filter products by category
  const filteredProducts = selectedCategory === "Tất cả" 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory)

  // Products to display
  const displayedProducts = filteredProducts.slice(0, displayCount)
  const hasMore = displayedProducts.length < filteredProducts.length

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rose-50 via-pink-50 to-rose-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Khám phá sản phẩm của chúng tôi
            </h1>
            <p className="text-lg text-gray-600">
              Bộ sưu tập đa dạng các sản phẩm chất lượng cao cho sự phát triển khỏe mạnh của em bé
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                onClick={() => {
                  setSelectedCategory(category)
                  setDisplayCount(6)
                }}
                className={`rounded-full border-rose-300 transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-rose-400 text-white border-rose-400"
                    : "text-gray-600 hover:bg-rose-100 hover:border-rose-400 hover:text-rose-600"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          {displayedProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">Không tìm thấy sản phẩm nào trong danh mục này.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-3 gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Load More */}
              {hasMore && (
                <div className="text-center mt-12">
                  <Button 
                    size="lg" 
                    onClick={handleLoadMore}
                    className="bg-rose-400 hover:bg-rose-500 text-white shadow-lg shadow-rose-200/50 hover:shadow-xl transition-all duration-300 rounded-full"
                  >
                    Xem thêm sản phẩm
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}

