export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  brand?: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  subcategory?: string;
  image: string;
  images?: string[]; // Multiple images for gallery
  rating: number;
  reviews: number;
  stock: number;
  variations?: {
    type: string; // e.g., "Color", "Size"
    options: string[];
    thumbnails?: string[]; // Thumbnails for variant selection
  }[];
  sku?: string;
  warranty?: string;
  isVerified?: boolean;
  reviewsList?: Review[];
  sellerId?: string;
}

// Start with an empty array as requested
export const initialProducts: Product[] = [];

export interface Category {
  id: string;
  name: string;
  image: string;
}

export const categories: Category[] = [];
