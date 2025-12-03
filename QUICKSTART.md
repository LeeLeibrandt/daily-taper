# DAILY TAPER - Quick Start Guide

Get your DAILY TAPER e-commerce site running in 5 minutes.

## Installation

```bash
# Navigate to project directory
cd daily-taper

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see your site.

## What You Get

✅ Complete e-commerce storefront
✅ 7 pages (Home, Shop, Product, Size Guide, About, Contact, 404)
✅ Responsive design (mobile, tablet, desktop)
✅ Shopify Buy Button integration
✅ 6 sample products with images
✅ Professional UI components
✅ Japanese minimalist design
✅ Clean TypeScript codebase

## File Overview

```
src/
├── components/
│   ├── ui/           → Buttons, Cards, Modals, etc.
│   ├── layout/       → Navbar, Footer
│   └── shop/         → Product cards, Gallery, Size selector
├── pages/            → All page components
├── data/
│   ├── products.json → Product catalog
│   └── sizeGuide.json → Size measurements
├── hooks/            → React hooks for data fetching
├── utils/            → Shopify integration
└── styles/           → Global CSS & design system
```

## Customize Your Site

### 1. Update Brand Colors
Edit `src/styles/index.css`:
```css
:root {
  --color-charcoal: #1A1A1A;  /* Change these */
  --color-sand: #CBBBA0;
  /* ... */
}
```

### 2. Add Your Products
Edit `src/data/products.json`:
```json
{
  "id": "your-product-id",
  "name": "Your Product",
  "price": 1299,
  "images": ["https://..."],
  ...
}
```

### 3. Connect Shopify
See `SHOPIFY_SETUP.md` for detailed instructions.

Quick version:
1. Get Shopify credentials
2. Update `src/utils/shopify.ts`
3. Add product IDs to `products.json`

### 4. Update Contact Info
Edit `src/pages/contact/ContactPage.tsx` and `src/components/layout/Footer.tsx`

## Build for Production

```bash
npm run build
```

Deploy the `dist/` folder to:
- Vercel (recommended)
- Netlify
- Any static hosting

## Key Features

### Design System
- 8px spacing grid
- Consistent typography scale
- Minimal color palette
- Subtle shadows
- Clean component architecture

### Pages

**Home** `/`
- Hero section
- Featured products
- Collection teasers
- Brand story

**Shop** `/shop`
- Product grid
- Fit filters
- Responsive layout

**Product** `/product/:id`
- Image gallery
- Size selector
- Fit & fabric info
- Shopify checkout

**Size Guide** `/size-guide`
- Measurement table
- How to measure
- Fit descriptions

**About** `/about`
- Brand story
- Values
- Process

**Contact** `/contact`
- Contact form
- Email & social
- Location info

### Components

All components are fully typed with TypeScript and use CSS Modules.

**UI Components:**
- Button (4 variants)
- Card
- Heading
- Text
- Grid
- Divider
- Modal
- Skeleton (loading states)

**Shop Components:**
- ProductCard
- ProductGallery
- SizeSelector
- FitInfoBox
- FabricInfoBox
- CareInstructions
- SizeGuideTable
- ShopifyBuyButton

## Next Steps

1. **Replace Placeholder Images**
   - Use your actual product photography
   - Recommended size: 800x1200px
   - Format: JPG or WebP

2. **Set Up Shopify**
   - Follow `SHOPIFY_SETUP.md`
   - Test checkout flow
   - Configure shipping & payments

3. **Customize Content**
   - Update About page story
   - Add your brand images
   - Adjust product descriptions

4. **Deploy**
   - Push to GitHub
   - Connect to Vercel/Netlify
   - Set environment variables
   - Launch!

## Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

**Build errors?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Styling issues?**
- Check browser console for errors
- CSS Modules should auto-import
- Make sure all .module.css files exist

## Support

Check these files for detailed info:
- `README.md` - Full documentation
- `SHOPIFY_SETUP.md` - Shopify integration guide

## Performance Tips

- Optimize images (use WebP format)
- Enable Vite's build optimizations
- Use lazy loading for images
- Consider CDN for static assets

---

Built with React + TypeScript + Vite
Styled with CSS Modules
E-commerce powered by Shopify

**Ready to customize?** Start with `src/data/products.json` and `src/styles/index.css`
