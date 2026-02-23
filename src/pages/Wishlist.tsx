import React from 'react';
import { Heart } from 'lucide-react';

import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import useCart from '../hooks/useCart';

export const Wishlist: React.FC = () => {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Heart size={64} className="mx-auto text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold mb-4">Your wishlist is empty</h2>
        <a href="#/products">
          <Button>Browse Products</Button>
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      <ProductGrid products={wishlist} />
    </div>
  );
};
