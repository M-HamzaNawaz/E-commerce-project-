import { Heart } from 'lucide-react';
import useCart from '../../hooks/useCart';
import type { Product } from '../../types/Index';
import React from 'react';
import { Button } from '../ui/Button';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, wishlist, toggleWishList } = useCart();
  const isInWishList = wishlist.some((item) => item.id === product.id);
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={() => toggleWishList(product)}
          className="absolute top-2 right-2 p-2 bg-white rounded-full hover:bg-gray-100"
        >
          <Heart
            size={20}
            fill={isInWishList ? 'red' : 'none'}
            stroke={isInWishList ? 'red' : 'currentColor'}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="text-sm text-gray-500 mb-1">{product.category}</div>
        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">
            ${product.price}
          </span>
          <Button onClick={() => addToCart(product)}>Add to Cart</Button>
        </div>
        <div className="text-xs text-gray-500 mt-2">
          {product.stock} in stock
        </div>
      </div>
    </div>
  );
};
