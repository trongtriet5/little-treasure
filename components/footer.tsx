import { Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-gray-300 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4 hover:scale-105 transition-transform duration-300">
              <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-pink-400 rounded-lg flex items-center justify-center shadow-md">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white">Little Treasures</span>
            </div>
            <p className="text-sm text-gray-400">Sản phẩm chất lượng cao cho sự phát triển khỏe mạnh của em bé.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Sản phẩm</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Đồ chơi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Quần áo
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Phụ kiện
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Chăm sóc
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-white mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Chính sách
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-400 transition-all duration-300 hover:translate-x-1 inline-block">
                  Điều khoản
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Liên hệ</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-rose-400 transition-colors">Email: info@littletreasures.vn</li>
              <li className="hover:text-rose-400 transition-colors">Điện thoại: 1900 1234</li>
              <li className="hover:text-rose-400 transition-colors">Địa chỉ: TP. Hồ Chí Minh</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">© 2025 Little Treasures. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-rose-400 hover:scale-110 transition-all duration-300">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-rose-400 hover:scale-110 transition-all duration-300">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-rose-400 hover:scale-110 transition-all duration-300">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
