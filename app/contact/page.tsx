import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata = {
  title: "Liên hệ - Little Treasures",
  description: "Liên hệ với Little Treasures để được tư vấn về sản phẩm cho em bé. Chúng tôi luôn sẵn sàng hỗ trợ bạn.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Điện thoại",
    content: "1900 1234",
    description: "Hotline hỗ trợ 24/7",
    color: "bg-rose-400",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@littletreasures.vn",
    description: "Gửi email cho chúng tôi",
    color: "bg-pink-400",
  },
  {
    icon: MapPin,
    title: "Địa chỉ",
    content: "123 Đường ABC, Quận XYZ",
    description: "TP. Hồ Chí Minh, Việt Nam",
    color: "bg-rose-400",
  },
  {
    icon: Clock,
    title: "Giờ làm việc",
    content: "Thứ 2 - Chủ Nhật",
    description: "8:00 - 20:00",
    color: "bg-pink-400",
  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rose-50 via-pink-50 to-rose-50 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Liên hệ với chúng tôi
            </h1>
            <p className="text-lg text-gray-600">
              Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn về mọi vấn đề liên quan đến sản phẩm
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="p-6 border-0 bg-gradient-to-br from-white to-rose-50/50 hover:shadow-xl transition-all duration-300 rounded-2xl hover:-translate-y-2"
              >
                <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2 text-center">{info.title}</h3>
                <p className="text-rose-400 font-semibold text-center mb-1">{info.content}</p>
                <p className="text-gray-600 text-sm text-center">{info.description}</p>
              </Card>
            ))}
          </div>

          {/* Contact Form Section */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Gửi tin nhắn cho chúng tôi</h2>
                <p className="text-gray-600">
                  Điền form bên dưới và chúng tôi sẽ phản hồi trong vòng 24 giờ
                </p>
              </div>

              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    placeholder="Nhập họ và tên của bạn"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    placeholder="0900 000 000"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Tin nhắn
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    placeholder="Nhập tin nhắn của bạn..."
                  />
                </div>

                <Button
                  size="lg"
                  className="w-full bg-rose-400 hover:bg-rose-500 text-white shadow-lg shadow-rose-200/50 hover:shadow-xl transition-all duration-300 rounded-full gap-2"
                >
                  <Send className="w-5 h-5" />
                  Gửi tin nhắn
                </Button>
              </form>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-3xl blur-3xl opacity-50 animate-pulse"></div>
              <Card className="relative p-8 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 rounded-3xl">
                <div className="mb-6">
                  <MessageCircle className="w-12 h-12 text-rose-400 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Tại sao chọn chúng tôi?</h3>
                  <p className="text-gray-600">
                    Đội ngũ chuyên viên của chúng tôi luôn sẵn sàng tư vấn và hỗ trợ bạn
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-rose-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Hỗ trợ 24/7</h4>
                      <p className="text-sm text-gray-600">Luôn có mặt để giúp đỡ bạn bất cứ lúc nào</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Phản hồi nhanh</h4>
                      <p className="text-sm text-gray-600">Trả lời trong vòng 24 giờ</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-rose-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Tư vấn miễn phí</h4>
                      <p className="text-sm text-gray-600">Được tư vấn chuyên nghiệp hoàn toàn miễn phí</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

