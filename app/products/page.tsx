"use client";

import { useState, useEffect } from "react";
import axiosInstance from "@/app/lib/axiosInstance";
import { TopMenu } from "@/app/components/Header/TopMenu";
import { ProductModal } from "./ProductModal";

interface Product {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get<Product[]>("/products");
      setProducts(response.data);
    } catch (err: unknown) {
      console.error("Failed to fetch products:", err);
      const message =
        err instanceof Error ? err.message : "Failed to load products.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (newProduct: {
    name: string;
    quantity: number;
    price: number;
  }) => {
    try {
      const response = await axiosInstance.post<Product>("/products/create", newProduct);
      setProducts((prev) => [...prev, response.data]);
      setIsModalOpen(false);
    } catch (err: unknown) {
      console.error("Failed to add product:", err);
      const message =
        err instanceof Error ? err.message : "Failed to add product.";
      alert(message + " Check console for details.");
    }
  };

  return (
    <>
      <TopMenu />

      <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-black dark:to-zinc-950">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
              Products Inventory
            </h1>

            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-600 transition flex items-center gap-2"
            >
              <span>+</span>
              Add Product
            </button>
          </div>

          <div className="bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden">
            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-block animate-pulse">
                  <div className="h-8 w-64 bg-zinc-200 dark:bg-zinc-800 rounded-lg mx-auto mb-6" />
                  <div className="space-y-4 max-w-4xl mx-auto">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="h-16 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="p-12 text-center">
                <p className="text-red-600 dark:text-red-400 text-lg mb-6">
                  {error}
                </p>
                <button
                  onClick={fetchProducts}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition shadow"
                >
                  Retry Loading
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-8">
                  No products found in inventory.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition"
                >
                  Add Your First Product
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800">
                      <th className="text-left px-6 py-4 font-semibold text-zinc-700 dark:text-zinc-300">
                        ID
                      </th>
                      <th className="text-left px-6 py-4 font-semibold text-zinc-700 dark:text-zinc-300">
                        Name
                      </th>
                      <th className="text-center px-6 py-4 font-semibold text-zinc-700 dark:text-zinc-300">
                        Quantity
                      </th>
                      <th className="text-right px-6 py-4 font-semibold text-zinc-700 dark:text-zinc-300">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr
                        key={product.id}
                        className="border-b border-zinc-200/50 dark:border-zinc-800/50 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition"
                      >
                        <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                          #{product.id}
                        </td>
                        <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100">
                          {product.name}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                              product.quantity > 20
                                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                : product.quantity > 0
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                : "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
                            }`}
                          >
                            {product.quantity}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-zinc-900 dark:text-zinc-100">
                          ${product.price.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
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