import { Heart, Truck, Shield, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ProductCard from "@/components/product-card"
import TestimonialCard from "@/components/testimonial-card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"

export const metadata = {
  title: "Little Treasures - Sản phẩm chất lượng cho em bé | Mua hàng trực tuyến",
  description:
    "Khám phá bộ sưu tập sản phẩm cho em bé chất lượng cao từ Little Treasures. Đồ chơi, quần áo, và phụ kiện an toàn cho bé yêu của bạn.",
  keywords: "sản phẩm em bé, đồ chơi trẻ em, quần áo bé, phụ kiện em bé, mua hàng trực tuyến",
  openGraph: {
    title: "Little Treasures - Sản phẩm chất lượng cho em bé",
    description: "Khám phá bộ sưu tập sản phẩm cho em bé chất lượng cao",
    type: "website",
  },
}

const products = [
  {
    id: 1,
    name: "Bộ đồ chơi xếp hình thông minh",
    price: 450000,
    originalPrice: 599000,
    rating: 4.8,
    reviews: 234,
    image: "/baby-stacking-blocks-toy-colorful.jpg",
    badge: "Bán chạy",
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
  },
]

const testimonials = [
  {
    name: "Nguyễn Thị Hương",
    role: "Mẹ của Bảo Anh",
    content: "Sản phẩm rất chất lượng, bé yêu tôi rất thích. Giao hàng nhanh và đóng gói cẩn thận.",
    rating: 5,
    image: "/happy-mother-portrait.jpg",
  },
  {
    name: "Trần Văn Minh",
    role: "Bố của Minh Anh",
    content: "Giá cả hợp lý, chất lượng tốt. Tôi đã mua nhiều lần và luôn hài lòng.",
    rating: 5,
    image: "/happy-father-portrait.jpg",
  },
  {
    name: "Lê Thị Lan",
    role: "Mẹ của Gia Bảo",
    content: "Đội ngũ hỗ trợ khách hàng rất tuyệt vời. Họ giúp tôi chọn sản phẩm phù hợp.",
    rating: 5,
    image: "/satisfied-customer-woman-portrait.jpg",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50/50 via-white to-rose-50/50 py-20 md:py-32 animate-in fade-in duration-1000">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 md:gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight text-balance animate-in slide-in-from-bottom-4 duration-700">
                Sản phẩm chất lượng cho <span className="text-rose-400">em bé yêu</span> của bạn
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Khám phá bộ sưu tập sản phẩm an toàn, chất lượng cao được chọn lọc kỹ lưỡng cho sự phát triển khỏe mạnh
                của bé.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-rose-400 hover:bg-rose-500 text-white shadow-lg shadow-rose-200/50 hover:shadow-xl transition-all duration-300 rounded-full">
                    Khám phá sản phẩm
                  </Button>
                </Link>
                <Link href="/products">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-rose-300 text-rose-400 hover:bg-rose-50 bg-transparent rounded-full hover:shadow-md transition-all duration-300"
                  >
                    Xem bộ sưu tập
                  </Button>
                </Link>
              </div>
              <div className="flex gap-8 pt-4">
                <div className="transition-transform hover:scale-110 duration-300">
                  <p className="text-2xl font-bold text-rose-400">10K+</p>
                  <p className="text-sm text-gray-600">Khách hàng hài lòng</p>
                </div>
                <div className="transition-transform hover:scale-110 duration-300">
                  <p className="text-2xl font-bold text-rose-400">500+</p>
                  <p className="text-sm text-gray-600">Sản phẩm chất lượng</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-3xl blur-3xl opacity-50 animate-pulse"></div>
              <img
                src="/happy-baby-playing-with-toys.jpg"
                alt="Em bé vui vẻ chơi đồ chơi"
                className="relative rounded-3xl shadow-2xl w-full transition-transform hover:scale-105 duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-pink-50/30">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 text-balance">
            Tại sao chọn Little Treasures?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <Card className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-2xl">
              <Shield className="w-12 h-12 text-rose-400 mb-4" />
              <h3 className="font-bold text-lg text-gray-900 mb-2">An toàn tuyệt đối</h3>
              <p className="text-gray-600 text-sm">Tất cả sản phẩm đều được kiểm định chất lượng quốc tế</p>
            </Card>
            <Card className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-2xl">
              <Truck className="w-12 h-12 text-rose-400 mb-4" />
              <h3 className="font-bold text-lg text-gray-900 mb-2">Giao hàng nhanh</h3>
              <p className="text-gray-600 text-sm">Miễn phí vận chuyển cho đơn hàng trên 500K</p>
            </Card>
            <Card className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-2xl">
              <Heart className="w-12 h-12 text-rose-400 mb-4" />
              <h3 className="font-bold text-lg text-gray-900 mb-2">Chất lượng cao</h3>
              <p className="text-gray-600 text-sm">Sản phẩm từ các thương hiệu uy tín hàng đầu</p>
            </Card>
            <Card className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 rounded-2xl">
              <Users className="w-12 h-12 text-rose-400 mb-4" />
              <h3 className="font-bold text-lg text-gray-900 mb-2">Hỗ trợ 24/7</h3>
              <p className="text-gray-600 text-sm">Đội ngũ chuyên viên sẵn sàng giúp đỡ bạn</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-pink-50/30 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">Sản phẩm nổi bật</h2>
            <p className="text-gray-600 text-lg">Những sản phẩm được yêu thích nhất của khách hàng</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" className="bg-rose-400 hover:bg-rose-500 text-white shadow-lg shadow-rose-200/50 hover:shadow-xl transition-all duration-300 rounded-full">
                Xem tất cả sản phẩm
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-pink-50/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">
              Khách hàng nói gì về chúng tôi
            </h2>
            <p className="text-gray-600 text-lg">Hàng ngàn phụ huynh tin tưởng Little Treasures</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-rose-300 via-rose-400 to-pink-400 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance drop-shadow-lg">
            Hãy bắt đầu mua sắm cho em bé ngay hôm nay
          </h2>
          <p className="text-rose-50 text-lg mb-8 max-w-2xl mx-auto">
            Nhận ưu đãi đặc biệt 15% cho đơn hàng đầu tiên của bạn
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-white text-rose-500 hover:bg-rose-50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 rounded-full">
              Mua sắm ngay
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
