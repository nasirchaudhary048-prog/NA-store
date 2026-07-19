export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  specifications: Record<string, string>;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: string[];
  category: string;
  brand?: string;
  colors?: string[];
  sizes?: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  color?: string;
  size?: string;
  quantity: number;
}
