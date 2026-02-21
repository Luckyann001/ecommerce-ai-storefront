"use client";

import { ProductCategory } from "@/lib/store/types";

const categories: ProductCategory[] = ["apparel", "accessories", "home", "tech"];

type FilterSidebarProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  maxPrice: number;
  onPriceChange: (price: number) => void;
};

export function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onPriceChange
}: FilterSidebarProps) {
  return (
    <aside className="filter-sidebar">
      <h3>Filters</h3>

      <div>
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="price">Max price: ${maxPrice}</label>
        <input
          id="price"
          type="range"
          min={20}
          max={200}
          step={1}
          value={maxPrice}
          onChange={(event) => onPriceChange(Number(event.target.value))}
        />
      </div>
    </aside>
  );
}
