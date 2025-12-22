"use client";

import { useState, useEffect } from "react";
import axiosInstance from "@/app/lib/axiosInstance";
import { TopMenu } from "@/app/components/Header/TopMenu";
import { ProductsHeader } from "./ProductsHeader";
import { ProductsTable } from "./ProductsTable";
import { ProductModal } from "./ProductModal";

interface Product {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const lastUpdated = new Date();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get<Product[]>("/products");
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err: unknown) {
      console.error("Failed to fetch products:", err);
      const message = err instanceof Error ? err.message : "Failed to load products.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const lowerQuery = searchQuery.toLowerCase();
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.id.toString().includes(lowerQuery)
    );
    setFilteredProducts(filtered);
  }, [searchQuery, products]);

  const handleAddProduct = async (newProduct: {
    name: string;
    quantity: number;
    price: number;
  }) => {
    try {
      const response = await axiosInstance.post<Product>("/products/create", newProduct);
      const newProd = response.data;
      setProducts((prev) => [...prev, newProd]);
      setFilteredProducts((prev) => [...prev, newProd]);
      setIsModalOpen(false);
    } catch (err: unknown) {
      console.error("Failed to add product:", err);
      alert("Failed to add product.");
    }
  };

  return (
    <>
      <TopMenu lastUpdated={lastUpdated} />

      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-black dark:to-zinc-950">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <ProductsHeader
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onAddClick={() => setIsModalOpen(true)}
          />

          <ProductsTable
            loading={loading}
            error={error}
            products={filteredProducts}
            searchQuery={searchQuery}
            onRetry={fetchProducts}
            onAddClick={() => setIsModalOpen(true)}
          />
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddProduct}
      />
    </>
  );
}