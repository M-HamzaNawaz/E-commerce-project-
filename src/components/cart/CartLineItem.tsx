import { Minus, Plus, Trash2 } from 'lucide-react';
import useCart from '../../hooks/useCart';
import type { CartItem } from '../../types/Index';
import React from 'react';

interface CartLineItemProps {
  item: CartItem;
}

export const CartLineItem: React.FC<CartLineItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 py-4 broder-b">
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-gray-600 text-sm">{item.category}</p>
        <p className="text-blue-600 font-semibold mt-2">${item.price}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 size={20} />
        </button>
        <div className="flex items-center gap-2 border rounded">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-2 hover:bg-gray-100"
          >
            <Minus size={16} />
          </button>
          <span className="px-3">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-2 hover:bg-gray-100"
          >
            <Plus size={16} />
          </button>
        </div>
        <div className="font-semibold">
          ${(item.price * item.quantity).toFixed(2)}
        </div>
      </div>
    </div>
  );
};
