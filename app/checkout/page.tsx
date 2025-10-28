"use client"

import { useState, useMemo } from "react"
import { ArrowLeft, CreditCard, QrCode, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useCart } from "@/contexts/CartContext"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, getTotalPrice, clearCart } = useCart()
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "qr">("cod")
  const [orderPlaced, setOrderPlaced] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    note: "",
  })

  // Function to remove Vietnamese accents and normalize to lowercase
  const removeVietnameseAccents = (str: string): string => {
    if (!str) return ""
    
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
  }

  // Format payment content without accents
  const getPaymentContent = (customerName: string): string => {
    if (!customerName) return "Thanh toan don hang"
    const nameWithoutAccents = removeVietnameseAccents(customerName)
    return `Khach hang ${nameWithoutAccents} thanh toan don hang`
  }

  // Generate VietQR URL
  const qrCodeUrl = useMemo(() => {
    const amount = getTotalPrice().toString()
    const addInfoEncoded = encodeURIComponent(getPaymentContent(formData.name))
    const accountNameEncoded = encodeURIComponent("NGUYEN TRONG TRIET")
    
    return `https://img.vietqr.io/image/970407-19038133016013-qr_only.png?amount=${amount}&addInfo=${addInfoEncoded}&accountName=${accountNameEncoded}`
  }, [getTotalPrice, formData.name])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would send this data to a backend
    console.log("Order placed:", { formData, paymentMethod, cart })
    setOrderPlaced(true)
    clearCart()
  }

  if (cart.length === 0 && !orderPlaced) {
    router.push("/products")
    return null
  }

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <Card className="max-w-2xl mx-auto p-12 text-center bg-gradient-to-br from-rose-50 to-pink-50">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Đặt hàng thành công!</h1>
            <p className="text-gray-600 mb-8">
              Cảm ơn bạn đã mua sắm tại Little Treasures. Đơn hàng của bạn đã được xác nhận.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => router.push("/products")}
                className="bg-rose-400 hover:bg-rose-500 rounded-full"
              >
                Tiếp tục mua sắm
              </Button>
              <Button variant="outline" onClick={() => router.push("/")} className="rounded-full">
                Về trang chủ
              </Button>
            </div>
          </Card>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-pink-50/30">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rose-50 via-pink-50 to-rose-50 py-12">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4 text-gray-600 hover:text-rose-400"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Thanh toán</h1>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-0 bg-white shadow-md rounded-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Thông tin giao hàng</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Địa chỉ *
                  </label>
                  <input
                    type="text"
                    id="address"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                    Thành phố *
                  </label>
                  <input
                    type="text"
                    id="city"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
                    Ghi chú
                  </label>
                  <textarea
                    id="note"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all duration-300"
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  />
                </div>

                {/* Payment Method */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Phương thức thanh toán</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Card
                      className={`p-4 cursor-pointer transition-all duration-300 ${
                        paymentMethod === "cod"
                          ? "border-2 border-rose-400 bg-rose-50"
                          : "border border-gray-200 hover:border-rose-300"
                      }`}
                      onClick={() => setPaymentMethod("cod")}
                    >
                      <CreditCard className="w-8 h-8 text-rose-400 mb-2" />
                      <h4 className="font-bold text-gray-900 mb-1">Thanh toán COD</h4>
                      <p className="text-sm text-gray-600">Thanh toán khi nhận hàng</p>
                    </Card>

                    <Card
                      className={`p-4 cursor-pointer transition-all duration-300 ${
                        paymentMethod === "qr"
                          ? "border-2 border-rose-400 bg-rose-50"
                          : "border border-gray-200 hover:border-rose-300"
                      }`}
                      onClick={() => setPaymentMethod("qr")}
                    >
                      <QrCode className="w-8 h-8 text-rose-400 mb-2" />
                      <h4 className="font-bold text-gray-900 mb-1">Chuyển khoản QR</h4>
                      <p className="text-sm text-gray-600">Quét mã QR ngân hàng</p>
                    </Card>
                  </div>

                  {/* QR Code Display */}
                  {paymentMethod === "qr" && (
                    <div className="mt-6 p-6 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border border-rose-200">
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Quét mã QR sau để thanh toán
                      </p>
                      <p className="text-lg font-bold text-rose-400 mb-4">
                        {getTotalPrice().toLocaleString("vi-VN")}₫
                      </p>
                      <div className="flex justify-center">
                        <div className="w-64 h-64 bg-white p-3 rounded-xl shadow-lg">
                          <img
                            src={qrCodeUrl}
                            alt="Mã QR thanh toán"
                            className="w-full h-full object-contain rounded"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 text-center mt-4">
                        Quét mã QR bằng ứng dụng ngân hàng của bạn
                      </p>
                      <div className="mt-4 p-3 bg-white rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">
                          <strong>Số tài khoản:</strong> 19038133016013
                        </p>
                        <p className="text-xs text-gray-600 mb-1">
                          <strong>Tên tài khoản:</strong> NGUYEN TRONG TRIET
                        </p>
                        <p className="text-xs text-gray-600 mb-1">
                          <strong>Ngân hàng:</strong> Techcombank
                        </p>
                        <p className="text-xs text-gray-600">
                          <strong>Nội dung chuyển khoản:</strong> {getPaymentContent(formData.name)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-rose-400 hover:bg-rose-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mt-6"
                >
                  Đặt hàng
                </Button>
              </form>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50 shadow-md rounded-2xl sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Đơn hàng</h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
                      <p className="text-sm text-gray-600">Số lượng: {item.quantity}</p>
                      <p className="text-rose-400 font-bold">
                        {(item.price * item.quantity).toLocaleString("vi-VN")}₫
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính:</span>
                  <span>{getTotalPrice().toLocaleString("vi-VN")}₫</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Phí vận chuyển:</span>
                  <span>Miễn phí</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-200 pt-3">
                  <span>Tổng cộng:</span>
                  <span className="text-rose-400">{getTotalPrice().toLocaleString("vi-VN")}₫</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

