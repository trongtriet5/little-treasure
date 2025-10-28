# 🍼 Little Treasures - Baby Products E-Commerce

Modern, beautiful e-commerce landing page for baby products built with Next.js 14, React 19, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)

## ✨ Features

- 🛍️ **Full Shopping Experience** - Browse products, add to cart, and checkout
- 🎨 **Beautiful UI/UX** - Soft rose/pink color scheme perfect for baby products
- 💳 **Multiple Payment Methods** - COD and QR code payment via VietQR
- 🛒 **Smart Cart System** - Persistent cart with localStorage
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⚡ **Fast & Optimized** - Built with Next.js for excellent performance

## 🚀 Tech Stack

- **Framework**: Next.js 16
- **React**: 19.2.0
- **TypeScript**: 5.0
- **Styling**: Tailwind CSS 4.1
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Payment QR**: VietQR API

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd baby-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```
   
   Or use the custom script:
   ```bash
   npm run install-deps
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run install-deps` - Install with legacy peer deps

## 📁 Project Structure

```
baby-landing-page/
├── app/
│   ├── page.tsx              # Home page
│   ├── products/page.tsx      # Products listing
│   ├── about/page.tsx         # About page
│   ├── contact/page.tsx       # Contact page
│   ├── checkout/page.tsx     # Checkout page
│   └── layout.tsx             # Root layout
├── components/
│   ├── header.tsx             # Navigation header
│   ├── footer.tsx             # Site footer
│   ├── product-card.tsx       # Product card component
│   ├── testimonial-card.tsx   # Testimonial card
│   ├── cart-modal.tsx         # Shopping cart modal
│   └── ui/                    # shadcn/ui components
├── contexts/
│   └── CartContext.tsx        # Cart state management
├── public/                    # Static assets
└── styles/
    └── globals.css            # Global styles
```

## 🛍️ Key Features

### Shopping Cart
- Add products to cart
- View cart contents in modal
- Update quantities
- Remove items
- Persistent storage with localStorage

### Payment Integration
- **COD (Cash on Delivery)**: Pay when receiving
- **QR Code Payment**: Via VietQR API with Techcombank integration
  - Dynamic QR generation
  - Automatically includes order amount
  - Customer name in payment content

### Product Catalog
- Category filtering (Đồ chơi, Quần áo, Phụ kiện, Chăm sóc)
- Load more functionality
- Product details with ratings

## 🎨 Design System

### Color Palette
- **Primary**: Rose (#fb7185, #f43f5e)
- **Accent**: Pink (#ec4899, #db2777)
- **Background**: White to Rose gradients
- **Text**: Gray scale

### Components
All UI components follow modern design principles:
- Rounded corners (rounded-full, rounded-2xl)
- Smooth transitions and animations
- Hover effects with scale and shadow
- Beautiful gradients

## 🔧 Configuration

### Payment Settings

Update bank account info in `app/checkout/page.tsx`:

```typescript
accountNo: "19038133016013"
accountName: "NGUYEN TRONG TRIET"
acqId: "970407" // Techcombank
```

### VietQR Integration

The app uses VietQR API for QR code generation:
```
https://img.vietqr.io/image/{BANKCODE}-{ACCOUNT}-{TEMPLATE}.png
```

Templates available:
- `compact2` - With bank logo
- `qr_only` - QR code only

## 📝 Pages

- **Home** (`/`) - Landing page with hero, features, products, testimonials
- **Products** (`/products`) - Full product catalog with filtering
- **About** (`/about`) - Company information and values
- **Contact** (`/contact`) - Contact form and information
- **Checkout** (`/checkout`) - Payment and shipping details

## 🌟 Features in Detail

### Responsive Design
- Mobile-first approach
- Touch-friendly on mobile devices
- Desktop optimized layouts

### Performance
- Next.js 16 App Router
- Optimized images
- Fast page loads
- Smooth animations

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Screen reader friendly

## 📄 License

This project is private and proprietary.

## 👨‍💻 Development

### Adding New Products

Edit products array in `app/page.tsx` or `app/products/page.tsx`:

```typescript
{
  id: number,
  name: string,
  price: number,
  originalPrice: number,
  rating: number,
  reviews: number,
  image: string,
  badge: string,
  category: string
}
```

### Customizing Colors

Edit color scheme in:
- `app/globals.css` - CSS variables
- Component files - Tailwind classes

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel

```bash
vercel
```

## 📞 Support

For issues or questions, please contact:
- Email: info@littletreasures.vn
- Phone: 1900 1234

## 🎉 Credits

Built with ❤️ using:
- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [VietQR](https://vietqr.io/)

