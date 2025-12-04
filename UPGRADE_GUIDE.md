# DAILY TAPER V2 - Upgrade Guide

## What's New

Your DAILY TAPER site has been transformed with bold, engaging design inspired by Uniqlo and Reworked. The new version creates immediate visual impact and makes users want to explore and spend.

### Key Improvements

✨ **Full-Screen Immersive Hero**
- Cinematic parallax effect
- Animated typography
- Floating info cards
- Scroll indicator

✨ **Split-Screen Product Showcase**
- Interactive fit navigator
- Smooth image transitions
- Sticky layouts for desktop
- Feature highlights

✨ **Enhanced Product Cards**
- Hover to reveal alternate images
- Quick view overlay
- Animated color swatches
- Badge system

✨ **Scroll-Triggered Animations**
- Elements fade in as you scroll
- Staggered product animations
- Smooth parallax effects
- Professional timing

✨ **Bold Typography & Statements**
- Large Japanese-inspired headings
- Animated text reveals
- Brand manifesto section
- Marquee scrolling text

✨ **Engaging Micro-Interactions**
- Magnetic buttons
- Smooth hover effects
- Loading animations
- Cursor interactions

## File Changes

### New Files Added

```
src/
├── styles/
│   └── animations.css                     # Animation library
├── hooks/
│   └── useScrollAnimation.ts              # Scroll animation hook
├── components/shop/
│   ├── ProductCardV2.tsx                  # Enhanced product card
│   └── ProductCardV2.module.css
└── pages/home/
    ├── HomePageV2.tsx                     # New homepage
    ├── HomePageV2.module.css
    ├── HeroSectionV2.tsx                  # Immersive hero
    ├── HeroSectionV2.module.css
    ├── SplitShowcase.tsx                  # Split-screen section
    ├── SplitShowcase.module.css
    ├── FeaturedProductsV2.tsx             # Animated products
    ├── FeaturedProductsV2.module.css
    ├── ManifestoSection.tsx               # Brand manifesto
    ├── ManifestoSection.module.css
    ├── MarqueeSection.tsx                 # Scrolling text
    └── MarqueeSection.module.css
```

### Modified Files

- `src/App.tsx` - Updated to use new HomePage
- `src/main.tsx` - Added animations.css import
- `src/styles/index.css` - Added selection & cursor styles

### Original Files (Still Available)

The original components are still in the codebase:
- `HomePage.tsx` → Use `HomePageV2.tsx` instead
- `ProductCard.tsx` → Use `ProductCardV2.tsx` for enhanced version

## Features Breakdown

### 1. Hero Section (HeroSectionV2)

**What it does:**
- Full viewport height immersive experience
- Parallax scrolling on background image
- Staggered animation on title words
- Animated "New Collection" badge with pulsing dot
- Floating info cards (Balloon, Barrel, Straight)
- Scroll indicator with animation

**Customization:**
```tsx
// Change hero image
<img src="YOUR_IMAGE_URL" alt="Daily Taper" />

// Update tagline
<p className={styles.tagline}>
  Your custom tagline here
</p>
```

### 2. Split Showcase (SplitShowcase)

**What it does:**
- Split-screen layout (image + content)
- Interactive fit selector
- Smooth image transitions
- Sticky image on desktop
- Feature checkmarks

**Customization:**
```tsx
// Edit showcase items in SplitShowcase.tsx
const showcaseItems = [
  {
    id: 'balloon',
    title: 'Your Title',
    subtitle: 'Your Subtitle',
    description: 'Your description',
    image: 'YOUR_IMAGE_URL',
    ...
  }
];
```

### 3. Marquee Section (MarqueeSection)

**What it does:**
- Infinite scrolling text
- Pauses on hover
- Bold typography
- Brand messaging

**Customization:**
```tsx
// Change marquee text
const text = 'YOUR TEXT • GOES HERE • ';
```

### 4. Featured Products (FeaturedProductsV2)

**What it does:**
- Scroll-triggered animations
- Staggered product reveal
- Animated section header
- "View All" link with hover effect

**Uses:**
- Intersection Observer for scroll detection
- Custom `useScrollAnimation` hook
- ProductCardV2 with hover effects

### 5. Product Card V2 (ProductCardV2)

**What it does:**
- Image crossfade on hover
- Quick view overlay
- Animated color swatches
- Fit type badge
- Zoom effect on images

**Key Features:**
- Supports hover image (second product photo)
- Smooth transitions
- Accessible hover states

### 6. Manifesto Section (ManifestoSection)

**What it does:**
- Full-screen background image
- Dark overlay for text contrast
- Numbered statements (01, 02, 03)
- Glassmorphism cards
- Scroll-triggered entrance

**Customization:**
```tsx
// Update philosophy statements
<div className={styles.statement}>
  <div className={styles.statementNumber}>01</div>
  <div className={styles.statementContent}>
    <h3>Your Title</h3>
    <p>Your content</p>
  </div>
</div>
```

## Animation System

### Scroll Animations

Use the `useScrollAnimation` hook:

```tsx
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const { ref, isVisible } = useScrollAnimation({
  threshold: 0.2,      // Trigger when 20% visible
  rootMargin: '0px',   // Offset
  triggerOnce: true,   // Only animate once
});

<div ref={ref} className={isVisible ? 'visible' : ''}>
  Content
</div>
```

### CSS Animations

Available in `animations.css`:

- `fadeInUp` - Fade in and slide up
- `fadeIn` - Simple fade
- `slideInLeft` - Slide from left
- `slideInRight` - Slide from right
- `scaleIn` - Scale up
- `reveal` - Clip-path reveal
- `marquee` - Infinite scroll

### Usage:

```css
.element {
  animation: fadeInUp 0.8s ease forwards;
  animation-delay: 0.2s;
}
```

## Performance Optimizations

1. **Intersection Observer** - Only animates when visible
2. **Will-change** - Optimizes parallax scrolling
3. **CSS Containment** - Isolates layout calculations
4. **Transform/Opacity** - GPU-accelerated animations
5. **Lazy Loading** - Images load as needed

## Browser Support

- Chrome/Edge - Full support
- Firefox - Full support
- Safari - Full support (iOS 12+)
- Mobile - Optimized touch interactions

## Responsive Behavior

### Mobile (<768px)
- Hero height adjusted
- Info cards hidden
- Single column layouts
- Simplified animations
- Touch-optimized

### Tablet (768px-1023px)
- 2-column product grids
- Adjusted typography
- Optimized spacing

### Desktop (1024px+)
- Full effects enabled
- Sticky layouts active
- 3-column grids
- Parallax scrolling

## Customization Tips

### Colors

Edit in `src/styles/index.css`:
```css
:root {
  --color-charcoal: #1A1A1A;
  --color-sand: #CBBBA0;
  /* Add your colors */
}
```

### Typography

```css
:root {
  --font-primary: 'Inter', sans-serif;
  --font-japanese: 'Noto Sans JP', sans-serif;
}
```

### Animation Speed

```css
:root {
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 350ms ease;
}
```

## Switching Between Versions

### Use V2 (Recommended - New Bold Design)
```tsx
import { HomePage } from './pages/home/HomePageV2';
import { ProductCard } from './components/shop/ProductCardV2';
```

### Use V1 (Original Minimal Design)
```tsx
import { HomePage } from './pages/home/HomePage';
import { ProductCard } from './components/shop/ProductCard';
```

## Tips for Maximum Impact

1. **Use High-Quality Images**
   - Minimum 1920x1080 for hero
   - 800x1200 for products
   - WebP format for performance

2. **Adjust Animation Timing**
   - Slower = more dramatic
   - Faster = more energetic
   - Stagger delays for flow

3. **Test on Mobile**
   - Touch interactions
   - Loading speed
   - Scroll performance

4. **A/B Test**
   - Try different hero images
   - Test CTA button copy
   - Experiment with product order

## Need Help?

- Check `README.md` for general docs
- See `SHOPIFY_SETUP.md` for e-commerce
- Review component files for inline docs

---

**Pro Tip:** The new design works best with bold, high-contrast photography. Make sure your product images have clean backgrounds and good lighting!

## What Makes V2 Stand Out

✨ **Immediate Visual Impact** - Full-screen hero grabs attention
✨ **Scroll Journey** - Each section reveals something new
✨ **Premium Feel** - Smooth animations and micro-interactions
✨ **Modern E-commerce** - Hover effects and product reveals
✨ **Brand Storytelling** - Manifesto section builds connection
✨ **Japanese Minimalism** - Clean + Bold = Uniqlo vibes
✨ **Gallery Aesthetic** - Reworked-inspired product presentation

Your customers will want to explore, engage, and ultimately purchase!
