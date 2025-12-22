import { ProductsSearch } from "./ProductsSearch";
import { AddProductButton } from "./AddProductButton";

export function ProductsHeader({
  searchQuery,
  setSearchQuery,
  onAddClick,
}: {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onAddClick: () => void;
}) {
  
  return (
    <div className="mb-8">
      {/* Big Screen: All in one row */}
      <div className="hidden lg:flex items-center justify-between gap-6">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">Products</h1>

        <div className="flex items-center gap-4 flex-1 max-w-2xl">
          <ProductsSearch query={searchQuery} setQuery={setSearchQuery} />
          <AddProductButton onClick={onAddClick} label="Add Product" />
        </div>
      </div>

      {/* Mobile/Medium: Title + Row below */}
      <div className="lg:hidden">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-5">Products</h1>

        <div className="flex items-center gap-3">
          <ProductsSearch query={searchQuery} setQuery={setSearchQuery} />
          <AddProductButton onClick={onAddClick} label="Add" />
        </div>
      </div>
    </div>
  );
}