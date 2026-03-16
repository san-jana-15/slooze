"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/types";
import { MOCK_PRODUCTS } from "@/lib/data";

type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;

interface ProductContextType {
  products: Product[];
  addProduct: (p: ProductInput) => Product;
  updateProduct: (id: string, p: Partial<ProductInput>) => void;
  deleteProduct: (id: string) => void;
  getProduct: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  const addProduct = (input: ProductInput): Product => {
    const now = new Date().toISOString().split("T")[0];
    const product: Product = {
      ...input,
      id: `p${Date.now()}`,
      createdAt: now,
      updatedAt: now,
    };
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct = (id: string, input: Partial<ProductInput>) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, ...input, updatedAt: new Date().toISOString().split("T")[0] }
          : p
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const getProduct = (id: string) => products.find((p) => p.id === id);

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, getProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
}
