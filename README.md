# DAILY TAPER

Modern, premium e-commerce storefront for DAILY TAPER - a unisex Japanese-inspired trousers brand focusing on balloon, barrel, and straight taper silhouettes.

## Brand Identity

- **Brand Name:** DAILY TAPER
- **Tagline:** "Modern Shapes for Daily Wear"
- **Aesthetic:** Japanese minimal everyday wear (Uniqlo + GU + Tokyo street basics)
- **Made In:** Cape Town, South Africa

### Color Palette

- **Charcoal Black:** `#1A1A1A`
- **Washed Navy:** `#2E3A4A`
- **Dark Chocolate:** `#4A2E21`
- **Soft Stone:** `#E8E6E3`
- **Warm Sand:** `#CBBBA0`
- **Sage:** `#B8C0B0`
- **Rust Clay:** `#9E6040`

### Typography

- **Primary Font:** Inter
- **Secondary Font:** Noto Sans JP

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Styling:** CSS Modules
- **E-commerce:** Shopify Buy Button SDK

## Project Structure

```
daily-taper/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Heading.tsx
│   │   │   ├── Text.tsx
│   │   │   ├── Grid.tsx
│   │   │   ├── Divider.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Skeleton.tsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── shop/            # Shop-specific components
│   │       ├── ProductCard.tsx
│   │       ├── ProductGallery.tsx
│   │       ├── SizeSelector.tsx
│   │       ├── FitInfoBox.tsx
│   │       ├── FabricInfoBox.tsx
│   │       ├── CareInstructions.tsx
│   │       ├── SizeGuideTable.tsx
│   │       └── ShopifyBuyButton.tsx
│   ├── pages/
│   │   ├── home/            # Home page sections
│   │   ├── shop/            # Shop page
│   │   ├── product/         # Product detail page
│   │   ├── size-guide/      # Size guide page
│   │   ├── about/           # About page
│   │   ├── contact/         # Contact page
│   │   └── not-found/       # 404 page
│   ├── hooks/               # Custom React hooks
│   │   └── useProducts.ts
│   ├── utils/               # Utilities
│   │   ├── loadScript.ts
│   │   └── shopify.ts
│   ├── types/               # TypeScript types
│   │   └── product.ts
│   ├── data/                # Static data
│   │   ├── products.json
│   │   └── sizeGuide.json
│   ├── styles/              # Global styles
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
cd daily-taper
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Shopify Integration

### Setup Shopify Buy Button

1. **Get Your Shopify Credentials:**
   - Go to your Shopify Admin
   - Navigate to: Apps → Develop apps → Create an app
   - Get your Storefront API access token

2. **Update Configuration:**

Open `src/utils/shopify.ts` and update:

```typescript
export const SHOPIFY_CONFIG = {
  domain: 'your-store.myshopify.com', // Replace with your domain
  storefrontAccessToken: 'your-token', // Replace with your token
};
```

3. **Add Product IDs:**

Update the `shopifyProductId` in `src/data/products.json`:

```json
{
  "id": "balloon-charcoal-001",
  "shopifyProductId": "gid://shopify/Product/YOUR_PRODUCT_ID",
  ...
}
```

### Using Shopify Buy Button

The Shopify Buy Button integration is in `src/utils/shopify.ts`. Example usage:

```typescript
import { initializeShopify, createShopifyButton, SHOPIFY_CONFIG } from '@/utils';

// Initialize Shopify
const ui = await initializeShopify(
  SHOPIFY_CONFIG.domain,
  SHOPIFY_CONFIG.storefrontAccessToken
);

// Create buy button
if (ui) {
  createShopifyButton(
    ui,
    'your-product-id',
    'button-container-id'
  );
}
```

## Customization

### Adding New Products

1. Add product data to `src/data/products.json`
2. Include high-quality images (recommended: 800x1200px)
3. Add Shopify product ID for checkout integration

### Updating Brand Colors

Edit CSS variables in `src/styles/index.css`:

```css
:root {
  --color-primary: #1A1A1A;
  /* Update other colors */
}
```

### Modifying Components

All components use CSS Modules for styling. To customize:

1. Locate the component in `src/components/`
2. Edit the `.tsx` file for structure
3. Edit the `.module.css` file for styling

## Design System

### Spacing System

Based on 8px grid:
- `--space-1`: 8px
- `--space-2`: 16px
- `--space-3`: 24px
- `--space-4`: 32px
- `--space-6`: 48px
- `--space-8`: 64px
- `--space-10`: 80px
- `--space-12`: 96px

### Typography Scale

- `--text-xs`: 12px
- `--text-sm`: 14px
- `--text-base`: 16px
- `--text-lg`: 18px
- `--text-xl`: 20px
- `--text-2xl`: 24px
- `--text-3xl`: 30px
- `--text-4xl`: 36px
- `--text-5xl`: 48px

### Component Usage

```tsx
import { Button, Card, Heading, Text } from '@/components/ui';

<Card padding="lg">
  <Heading level={2}>Title</Heading>
  <Text>Body text</Text>
  <Button variant="primary" size="lg">Click Me</Button>
</Card>
```

## Pages

### Home (`/`)
- Hero section with CTA
- Featured products grid
- Collection teasers (Balloon, Barrel, Straight)
- Brand story section

### Shop (`/shop`)
- Product grid with filtering
- Filter by fit type (Balloon, Barrel, Straight)
- Responsive layout

### Product (`/product/:id`)
- Image gallery with thumbnails
- Product details and pricing
- Size selector
- Fit, fabric, and care information
- Shopify checkout integration

### Size Guide (`/size-guide`)
- Comprehensive size chart
- How to measure instructions
- Fit notes for each silhouette
- Sizing tips

### About (`/about`)
- Brand story
- Values and philosophy
- Manufacturing process

### Contact (`/contact`)
- Contact form
- Email and social links
- Location information

## Performance Optimization

- Lazy loading images
- CSS Modules for component isolation
- Minimal JavaScript bundle
- Optimized production build with Vite

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy

## Environment Variables

Create a `.env` file for sensitive data:

```env
VITE_SHOPIFY_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_TOKEN=your-storefront-token
```

Access in code:
```typescript
const domain = import.meta.env.VITE_SHOPIFY_DOMAIN;
```

## Future Enhancements

- [ ] Add product search functionality
- [ ] Implement wishlist feature
- [ ] Add Instagram feed integration
- [ ] Set up email newsletter signup
- [ ] Add product reviews
- [ ] Implement currency conversion
- [ ] Add animation on scroll
- [ ] Set up analytics tracking

## License

Proprietary - All rights reserved

## Contact

For questions or support:
- Email: hello@dailytaper.com
- Instagram: [@dailytaper](https://instagram.com/dailytaper)

---

Built with care in Cape Town 🇿🇦
