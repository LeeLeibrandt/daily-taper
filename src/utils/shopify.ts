import { loadScript } from './loadScript';

// Shopify Buy Button SDK URL
const SHOPIFY_SDK_URL = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';

// Declare Shopify global type
declare global {
  interface Window {
    ShopifyBuy?: {
      buildClient: (config: ShopifyClientConfig) => ShopifyClient;
      UI: {
        ShopClient: ShopifyClient;
        init: (client: ShopifyClient) => ShopifyUI;
      };
    };
  }
}

interface ShopifyClientConfig {
  domain: string;
  storefrontAccessToken: string;
}

interface ShopifyClient {
  product: {
    fetch: (productId: string) => Promise<ShopifyProduct>;
  };
}

interface ShopifyProduct {
  id: string;
  title: string;
  variants: ShopifyVariant[];
  images: { src: string }[];
}

interface ShopifyVariant {
  id: string;
  title: string;
  price: string;
}

interface ShopifyUI {
  createComponent: (type: string, options: ShopifyComponentOptions) => void;
}

interface ShopifyComponentOptions {
  id?: string;
  node?: HTMLElement;
  moneyFormat: string;
  options: {
    product: {
      iframe?: boolean;
      contents?: {
        img?: boolean;
        title?: boolean;
        price?: boolean;
      };
      text?: {
        button?: string;
      };
      styles?: {
        product?: Record<string, string>;
        button?: Record<string, string>;
      };
    };
  };
}

/**
 * Initialize Shopify Buy Button SDK
 * @param domain - Your Shopify domain (e.g., 'your-store.myshopify.com')
 * @param storefrontAccessToken - Your Storefront API access token
 */
export const initializeShopify = async (
  domain: string,
  storefrontAccessToken: string
): Promise<ShopifyUI | null> => {
  try {
    // Load the Shopify SDK script
    await loadScript(SHOPIFY_SDK_URL);

    // Wait for ShopifyBuy to be available
    if (!window.ShopifyBuy) {
      throw new Error('Shopify Buy SDK failed to load');
    }

    // Build the client
    const client = window.ShopifyBuy.buildClient({
      domain,
      storefrontAccessToken,
    });

    // Initialize UI
    const ui = window.ShopifyBuy.UI.init(client);

    return ui;
  } catch (error) {
    console.error('Failed to initialize Shopify:', error);
    return null;
  }
};

/**
 * Create a Shopify Buy Button
 * @param ui - The Shopify UI instance
 * @param productId - The Shopify product ID
 * @param nodeId - The DOM element ID where the button will be mounted
 * @param options - Optional customization options
 */
export const createShopifyButton = (
  ui: ShopifyUI,
  productId: string,
  nodeId: string,
  options?: Partial<ShopifyComponentOptions['options']>
): void => {
  const node = document.getElementById(nodeId);
  if (!node) {
    console.error(`Element with id "${nodeId}" not found`);
    return;
  }

  // Default options with DAILY TAPER branding
  const defaultOptions: ShopifyComponentOptions = {
    id: productId,
    node,
    moneyFormat: 'R%20%7B%7Bamount%7D%7D', // R {amount} format
    options: {
      product: {
        iframe: false,
        contents: {
          img: false,
          title: false,
          price: false,
        },
        text: {
          button: 'Buy Now',
        },
        styles: {
          product: {
            '@media (min-width: 601px)': {
              'max-width': 'calc(25% - 20px)',
              'margin-left': '20px',
              'margin-bottom': '50px',
            },
          },
          button: {
            'font-family': 'Inter, sans-serif',
            'font-size': '14px',
            'padding': '16px 32px',
            'background-color': '#1A1A1A',
            'color': '#ffffff',
            'border': 'none',
            'text-transform': 'uppercase',
            'letter-spacing': '0.02em',
            'font-weight': '500',
            ':hover': {
              'background-color': '#2E3A4A',
            },
            ':focus': {
              'background-color': '#2E3A4A',
            },
          },
        },
        ...options?.product,
      },
    },
  };

  ui.createComponent('product', defaultOptions);
};

/**
 * Fetch product data from Shopify
 * @param client - The Shopify client
 * @param productId - The product ID to fetch
 */
export const fetchShopifyProduct = async (
  client: ShopifyClient,
  productId: string
): Promise<ShopifyProduct | null> => {
  try {
    const product = await client.product.fetch(productId);
    return product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
};

/**
 * Example configuration object
 * Replace these with your actual Shopify credentials
 */
export const SHOPIFY_CONFIG = {
  domain: 'your-store.myshopify.com', // Replace with your Shopify domain
  storefrontAccessToken: 'your-storefront-access-token', // Replace with your token
};
