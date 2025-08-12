// store/productStore.ts
import { Product } from "@/types";
import { useEffect, useState } from "react";

export function useProductStore() {
  const [products, setProducts] = useState<Product[]>([]);

  // Load from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
  };

  return { products, addProduct };
}
