import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, initialProducts, Review, Category, categories as initialCategories } from "../data/products";

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, "id" | "rating" | "reviews">) => void;
  deleteProduct: (id: string) => void;
  updateProduct: (id: string, updatedProduct: Partial<Product>) => void;
  categories: Category[];
  addCategory: (category: Omit<Category, "id">) => void;
  deleteCategory: (id: string) => void;
  updateCategory: (id: string, newCategory: Partial<Category>) => void;
  addReview: (productId: string, review: Omit<Review, "id" | "date">) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const savedCategories = localStorage.getItem("categories");
    return savedCategories ? JSON.parse(savedCategories) : initialCategories;
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  const generateId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const addProduct = (
    newProductData: Omit<Product, "id" | "rating" | "reviews">
  ) => {
    const newProduct: Product = {
      ...newProductData,
      id: generateId(),
      rating: 0,
      reviews: 0,
      reviewsList: [],
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProduct = (id: string, updatedProduct: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p))
    );
  };

  const addCategory = (categoryData: Omit<Category, "id">) => {
    const newCategory: Category = {
      ...categoryData,
      id: generateId(),
    };
    setCategories((prev) => [...prev, newCategory]);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCategory = (id: string, newCategoryData: Partial<Category>) => {
    setCategories((prev) => {
      const oldCategory = prev.find(c => c.id === id);
      if (!oldCategory) return prev;
      
      const newCategory = { ...oldCategory, ...newCategoryData };
      
      // Also update products in this category if name changed
      if (newCategoryData.name && newCategoryData.name !== oldCategory.name) {
        setProducts((prevProducts) =>
          prevProducts.map((p) => (p.category === oldCategory.name ? { ...p, category: newCategoryData.name! } : p))
        );
      }
      
      return prev.map((c) => (c.id === id ? newCategory : c));
    });
  };

  const addReview = (productId: string, review: Omit<Review, "id" | "date">) => {
    const newReview: Review = {
      ...review,
      id: generateId(),
      date: new Date().toISOString(),
    };
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviewsList = [...(p.reviewsList || []), newReview];
          const newRating =
            updatedReviewsList.reduce((acc, r) => acc + r.rating, 0) /
            updatedReviewsList.length;
          return {
            ...p,
            reviewsList: updatedReviewsList,
            reviews: updatedReviewsList.length,
            rating: newRating,
          };
        }
        return p;
      })
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        deleteProduct,
        updateProduct,
        categories,
        addCategory,
        deleteCategory,
        updateCategory,
        addReview,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
