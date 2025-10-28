import { Star } from "lucide-react"
import { Card } from "@/components/ui/card"

interface Testimonial {
  name: string
  role: string
  content: string
  rating: number
  image: string
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="p-6 border-0 bg-gradient-to-br from-rose-50 to-pink-50/50 hover:shadow-xl transition-all duration-300 rounded-2xl hover:-translate-y-1">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm animate-in zoom-in duration-700" style={{ animationDelay: `${i * 100}ms` }} />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.content}"</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.image || "/placeholder.svg"}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-200"
        />
        <div>
          <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
          <p className="text-xs text-gray-600">{testimonial.role}</p>
        </div>
      </div>
    </Card>
  )
}
