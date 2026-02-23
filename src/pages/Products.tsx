import React, { useState } from 'react';
import { CategoryDropdown } from '../components/common/CategoryDropdown';
import { products } from '../data/Products';
import { Search } from 'lucide-react';
import { ProductGrid } from '../components/product/ProductGrid';

export const Products: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'All' || p.category === category;

    return matchSearch && matchCategory;
  });
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <CategoryDropdown selected={category} onChange={setCategory} />
        <div className="flex-1 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No products found</div>
      ) : (
        <ProductGrid products={filtered} />
      )}
    </div>
  );
};
