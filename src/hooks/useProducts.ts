import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import productsData from '../data/products.json';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // In a real app, this would be an API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        setProducts(productsData as Product[]);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading };
};

export const useProduct = (id: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        // In a real app, this would be an API call
        await new Promise((resolve) => setTimeout(resolve, 300));
        const foundProduct = (productsData as Product[]).find((p) => p.id === id);
        setProduct(foundProduct || null);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading };
};

export const useFeaturedProducts = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products.filter((p) => p.featured);

  return { products: featuredProducts, loading };
};

export const useProductsByFit = (fit: string) => {
  const { products, loading } = useProducts();
  const filteredProducts = fit
    ? products.filter((p) => p.fit === fit)
    : products;

  return { products: filteredProducts, loading };
};
