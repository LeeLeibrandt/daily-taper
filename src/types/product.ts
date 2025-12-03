export type FitType = 'balloon' | 'barrel' | 'straight';

export interface Product {
  id: string;
  shopifyProductId?: string;
  name: string;
  slug: string;
  price: number;
  color: string;
  fit: FitType;
  images: string[];
  description: string;
  sizes: string[];
  availableSizes: string[];
  modelInfo: {
    height: string;
    size: string;
  };
  fitInfo: {
    description: string;
    features: string[];
  };
  fabricInfo: {
    composition: string;
    weight?: string;
    features: string[];
  };
  careInstructions: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface SizeGuide {
  size: string;
  waist: string;
  rise: string;
  thigh: string;
  knee: string;
  legOpening: string;
  outseam: string;
}
