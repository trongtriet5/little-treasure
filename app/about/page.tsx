import { Heart, Users, Award, Target, CheckCircle } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "Về chúng tôi - Little Treasures",
  description: "Tìm hiểu về Little Treasures - cam kết mang đến những sản phẩm chất lượng cao nhất cho em bé yêu của bạn.",
}

const values = [
  {
    icon: Heart,
    title: "Tình yêu thương",
    description: "Mỗi sản phẩm của chúng tôi được chọn lựa với tình yêu thương chân thành dành cho em bé",
  },
  {
    icon: Award,
    title: "Chất lượng cao",
    description: "Cam kết về chất lượng với tất cả sản phẩm được kiểm định an toàn quốc tế",
  },
  {
    icon: Target,
    title: "Mục tiêu rõ ràng",
    description: "Mang đến những sản phẩm tốt nhất cho sự phát triển toàn diện của trẻ",
  },
  {
    icon: CheckCircle,
    title: "Đáng tin cậy",
    description: "Hơn 10.000 khách hàng tin tưởng và hài lòng với dịch vụ của chúng tôi",
  },
]

const stats = [
  { number: "10K+", label: "Khách hàng hài lòng" },
  { number: "500+", label: "Sản phẩm chất lượng" },
  { number: "15+", label: "Năm kinh nghiệm" },
  { number: "4.9", label: "Đánh giá trung bình" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rose-50 via-pink-50 to-rose-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Về Little Treasures
            </h1>
            <p className="text-lg text-gray-600">
              Chúng tôi tin rằng mỗi em bé đều xứng đáng nhận được những điều tốt đẹp nhất
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-3xl blur-3xl opacity-50 animate-pulse"></div>
              <img
                src="/happy-baby-playing-with-toys.jpg"
                alt="Em bé vui vẻ"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Câu chuyện của chúng tôi
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Little Treasures được thành lập với sứ mệnh mang đến những sản phẩm chất lượng cao nhất 
                cho em bé. Chúng tôi hiểu rằng cha mẹ luôn muốn điều tốt nhất cho con cái, và đó cũng chính 
                là động lực của chúng tôi.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Với hơn 15 năm kinh nghiệm trong ngành sản phẩm trẻ em, chúng tôi tự hào về việc cung cấp 
                những sản phẩm an toàn, được kiểm định chất lượng quốc tế và được thiết kế với tình yêu 
                thương chân thành.
              </p>
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-rose-400">15+</p>
                  <p className="text-sm text-gray-600">Năm kinh nghiệm</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-rose-400">10K+</p>
                  <p className="text-sm text-gray-600">Khách hàng tin tưởng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-pink-50/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-rose-400 mb-2">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-gray-600 text-lg">
              Những điều chúng tôi cam kết và đem đến cho khách hàng
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 hover:shadow-xl transition-all duration-300 rounded-2xl">
                <value.icon className="w-12 h-12 text-rose-400 mb-4" />
                <h3 className="font-bold text-lg text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-rose-300 via-rose-400 to-pink-400 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-3xl mx-auto">
            <Heart className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Sứ mệnh của chúng tôi
            </h2>
            <p className="text-rose-50 text-lg leading-relaxed">
              Little Treasures cam kết mang đến những sản phẩm an toàn, chất lượng cao và đáng tin cậy 
              cho sự phát triển khỏe mạnh của em bé. Chúng tôi tin rằng mỗi đứa trẻ đều là một kho báu 
              quý giá, và xứng đáng nhận được những điều tốt đẹp nhất.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

