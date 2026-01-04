# Netfly - NFT Marketplace

A modern, pixel-perfect NFT marketplace built with React, Vite, and Tailwind CSS. This application showcases a complete NFT platform with advanced UI features including artwork galleries, live auctions, artist profiles, and real-time trading activity.

![Netfly NFT Marketplace](https://via.placeholder.com/1200x600/080134/01C5BA?text=Netfly+NFT+Marketplace)

## 🎨 Features

### **Modern Design System**
- **Dark Theme**: Premium dark color scheme (#080134, #0B062D)
- **Gradient Accents**: Beautiful blue-to-cyan gradients
- **Custom Typography**: Monument Extended + Epilogue fonts
- **Responsive Layout**: Fully responsive across all devices

### **Key Sections**

1. **Hero Section**
   - Large impactful title with gradient text
   - Platform statistics (3.1M art stored, 250K rare art, etc.)
   - Clear call-to-action

2. **Hot Auction**
   - Featured artwork display
   - Live bidding interface
   - Countdown timer
   - Bid history

3. **Top Artists**
   - Filterable artist list (Most Earning, Most Selling, etc.)
   - Featured artist spotlight
   - Social media links
   - Artist statistics

4. **Artwork Gallery**
   - Grid layout with artwork cards
   - Labels (Rare, Featured)
   - Price and stock information
   - Like/favorite system

5. **Real-Time Trading**
   - Live transaction feed
   - Activity types (Auction, Offer, Purchase)
   - Ethereum price tracking

6. **NFT Marketplace Info**
   - Three-column feature cards
   - Selling, exploring, and learning sections
   - Clear CTAs for each action

7. **How It Works**
   - Step-by-step designer onboarding
   - Visual icons with descriptions
   - Call-to-action to start selling

8. **News & Updates**
   - Latest NFT news cards
   - Category tags
   - Carousel navigation

9. **CTA Banner**
   - Prominent creator recruitment
   - Eye-catching gradient background

10. **Footer**
    - Newsletter subscription
    - Quick links
    - Social media integration

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide Icons** - Beautiful icon library
- **React Router** - Client-side routing

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

## 🎯 Design System

### Colors

```css
/* Primary Colors */
--nft-bg1: #080134        /* Main background */
--nft-bg2: #0B062D        /* Secondary background */
--nft-primary: #01C5BA    /* Primary accent (teal) */
--nft-accent: #08F        /* Blue accent */

/* Neutral Colors */
--nft-neutral-0: #FFF     /* White */
--nft-neutral-10: #E6E6EB /* Light gray */
--nft-neutral-20: #CECCD6 /* Medium gray */
--nft-neutral-80: #393556 /* Dark gray */

/* Gradient */
background: linear-gradient(90deg, #016DB0 1.29%, #01FFCA 99.94%)
```

### Typography

- **Headings**: Monument Extended (geometric sans-serif)
- **Body**: Epilogue (modern sans-serif)
- **Line Heights**: 120% (headings), 160% (body)

### Spacing

- **Container**: Max-width 1440px
- **Padding**: 88px (desktop), 24px (mobile)
- **Gaps**: 8px, 16px, 24px, 32px, 88px

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1440px /* Extra large */
```

## 🧩 Component Structure

```
client/
├── components/
│   ├── Logo.tsx              # Brand logo
│   ├── Navigation.tsx        # Top navigation with mobile menu
│   ├── Footer.tsx            # Footer with newsletter
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── HotAuctionSection.tsx
│   │   ├── ArtistsSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── TradingActivitySection.tsx
│   │   ├── NFTInfoSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── NewsSection.tsx
│   │   └── CTASection.tsx
│   └── ui/                   # Shadcn UI components
├── pages/
│   ├── Index.tsx             # Homepage
│   └── NotFound.tsx          # 404 page
└── global.css                # Global styles
```

## 🎨 Customization

### Adding New Sections

1. Create a new component in `client/components/sections/`
2. Import and add to `client/pages/Index.tsx`
3. Use the existing design system colors and spacing

### Changing Colors

Update `tailwind.config.ts` and `global.css` with your color palette:

```typescript
// tailwind.config.ts
nft: {
  bg1: "#YourColor",
  primary: "#YourAccent",
  // ...
}
```

### Adding Fonts

Add font imports to `global.css`:

```css
@import url("https://fonts.googleapis.com/css2?family=YourFont");
```

## 🔧 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm test` - Run tests
- `pnpm format.fix` - Format code with Prettier

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email support@netfly.io or join our Discord community.

---

Built with ❤️ using React + Vite + Tailwind CSS
