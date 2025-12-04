# Shopify Setup Guide

This guide will help you set up Shopify integration for DAILY TAPER.

## Prerequisites

- A Shopify store account
- Admin access to your Shopify dashboard
- Your products already created in Shopify

## Step 1: Create a Custom App

1. Log in to your Shopify Admin
2. Go to **Settings** → **Apps and sales channels**
3. Click **Develop apps**
4. Click **Create an app**
5. Name it "DAILY TAPER Storefront"
6. Click **Create app**

## Step 2: Configure API Permissions

1. Click **Configure Storefront API scopes**
2. Enable the following permissions:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_product_tags`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_read_checkouts`

3. Click **Save**

## Step 3: Get Your Access Token

1. Click **API credentials** tab
2. Click **Install app**
3. Copy the **Storefront API access token**
4. Save this token securely - you'll need it for configuration

## Step 4: Get Your Store Domain

Your store domain is in the format: `your-store-name.myshopify.com`

You can find it in your Shopify Admin URL.

## Step 5: Configure the Application

1. Open `src/utils/shopify.ts`
2. Update the `SHOPIFY_CONFIG` object:

```typescript
export const SHOPIFY_CONFIG = {
  domain: 'your-store.myshopify.com', // Replace
  storefrontAccessToken: 'your-token-here', // Replace
};
```

Alternatively, use environment variables:

1. Copy `.env.example` to `.env`
2. Update the values:

```env
VITE_SHOPIFY_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_TOKEN=your-storefront-access-token
```

3. Update `src/utils/shopify.ts` to use env variables:

```typescript
export const SHOPIFY_CONFIG = {
  domain: import.meta.env.VITE_SHOPIFY_DOMAIN,
  storefrontAccessToken: import.meta.env.VITE_SHOPIFY_TOKEN,
};
```

## Step 6: Get Product IDs

You need to get the Shopify Product IDs for each product.

### Method 1: Using Shopify Admin

1. Go to **Products** in Shopify Admin
2. Click on a product
3. Look at the URL: `admin.shopify.com/store/YOUR-STORE/products/123456789`
4. The number at the end is your product ID
5. The full format is: `gid://shopify/Product/123456789`

### Method 2: Using Shopify API

Use the Storefront API to fetch product IDs:

```graphql
{
  products(first: 10) {
    edges {
      node {
        id
        title
        handle
      }
    }
  }
}
```

## Step 7: Update Product Data

Update `src/data/products.json` with Shopify product IDs:

```json
{
  "id": "balloon-charcoal-001",
  "shopifyProductId": "gid://shopify/Product/123456789",
  "name": "Balloon Trouser",
  ...
}
```

## Step 8: Test the Integration

1. Start your development server: `npm run dev`
2. Navigate to a product page
3. Select a size
4. Click "Add to Cart"
5. Verify the Shopify checkout opens

## Alternative: Shopify Buy Button

Instead of custom integration, you can use Shopify's Buy Button:

1. Go to **Sales channels** → **Buy Button**
2. Create a buy button for each product
3. Copy the embed code
4. Use it in the `ShopifyBuyButton` component

## Troubleshooting

### Buy Button Not Loading

- Check your API credentials are correct
- Verify your domain has no typos
- Check browser console for errors
- Ensure products are published to "Online Store" sales channel

### Checkout Not Opening

- Verify you have `unauthenticated_write_checkouts` permission
- Check that the product ID format is correct
- Make sure the product has available inventory

### CORS Errors

- Shopify Buy SDK handles CORS automatically
- If using custom API calls, ensure you're using the Storefront API endpoint

## Testing Checklist

- [ ] Products load correctly
- [ ] Images display properly
- [ ] Size selection works
- [ ] Add to cart button functions
- [ ] Checkout modal/redirect works
- [ ] Product prices are correct
- [ ] Inventory tracking is accurate

## Production Deployment

Before deploying:

1. Never commit `.env` file with real credentials
2. Set environment variables in your hosting platform:
   - Vercel: Project Settings → Environment Variables
   - Netlify: Site Settings → Build & Deploy → Environment

3. Test checkout flow thoroughly
4. Verify SSL certificate is active
5. Set up order notifications in Shopify

## Support

If you encounter issues:

1. Check Shopify API status: status.shopify.com
2. Review Shopify Storefront API docs
3. Contact Shopify Support for API-related issues

## Security Notes

- Never expose your Storefront API token in client-side code (it's safe for the Storefront API)
- Use environment variables for sensitive data
- Regularly rotate API tokens
- Monitor API usage in Shopify Admin

---

For more information, see:
- [Shopify Storefront API Documentation](https://shopify.dev/docs/api/storefront)
- [Shopify Buy Button SDK](https://shopify.dev/docs/api/buy-button-js)
