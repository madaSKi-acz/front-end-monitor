// app/components/products/ProductsTable.tsx
"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import  { DataTablePagination }  from "@/app/components/ui/data-table-pagination";

interface ProductsTableProps {
  loading: boolean;
  error: string | null;
  products: Product[];
  searchQuery: string;
  onRetry: () => void;
  onAddClick: () => void; // Not used here but kept for consistency
}

export function ProductsTable({
  loading,
  error,
  products,
  searchQuery,
  onRetry,
}: ProductsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Client-side filtering by search query
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toString().includes(searchQuery.toLowerCase())
  );

  // Pagination logic
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Loading state - your skeleton
  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="inline-block animate-pulse">
          <div className="h-8 w-64 bg-zinc-200 dark:bg-zinc-800 rounded-lg mx-auto mb-6" />
          <div className="space-y-4 max-w-4xl mx-auto">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600 dark:text-red-400 text-lg mb-6">{error}</p>
        <button
          onClick={onRetry}
          className="px-5 py-2 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 transition cursor-pointer"
        >
          Retry Loading
        </button>
      </div>
    );
  }

  return (
    <div className="w-full rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th className="text-left px-4 py-4 font-semibold text-zinc-700 dark:text-zinc-300 text-sm">
                ID
              </th>
              <th className="text-left px-4 py-4 font-semibold text-zinc-700 dark:text-zinc-300 text-sm">
                Name
              </th>
              <th className="text-center px-4 py-4 font-semibold text-zinc-700 dark:text-zinc-300 text-sm">
                Quantity
              </th>
              <th className="text-right px-4 py-4 font-semibold text-zinc-700 dark:text-zinc-300 text-sm">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan={4} className="h-32 text-center text-muted-foreground">
                  {searchQuery
                    ? "No products match your search."
                    : "No products found in inventory."}
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-zinc-200/50 dark:border-zinc-800/50 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition"
                >
                  <td className="px-4 py-4 text-zinc-600 dark:text-zinc-400 text-sm">
                    #{product.id}
                  </td>
                  <td className="px-4 py-4 font-medium text-zinc-900 dark:text-zinc-100 text-sm">
                    {product.name}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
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
                  <td className="px-4 py-4 text-right font-semibold text-zinc-900 dark:text-zinc-100 text-sm">
                    ${product.price.toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <DataTablePagination
        currentPage={currentPage}
        totalPages={totalPages > 0 ? totalPages : 1}
        itemsPerPage={itemsPerPage}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newItemsPerPage: number) => {
          setItemsPerPage(newItemsPerPage);
          setCurrentPage(1); // Reset to first page when changing rows per page
        }}
      />
    </div>
  );
}