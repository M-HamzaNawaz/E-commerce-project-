import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartLineItem } from '../components/cart/CartLineItem';
import { Button } from '../components/ui/Button';
import useCart from '../hooks/useCart';

export const Cart: React.FC = () => {
  const { cart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <ShoppingCart size={64} className="mx-auto text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <a href="#/products">
          <Button>Continue Shopping</Button>
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="bg-white rounded-lg shadow-md p-6">
        {cart.map((item) => (
          <CartLineItem key={item.id} item={item} />
        ))}

        <div className="mt-6 pt-6 border-t">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-semibold">Total:</span>
            <span className="text-2xl font-bold text-blue-600">
              ${total.toFixed(2)}
            </span>
          </div>
          <a href="#/checkout">
            <Button className="w-full">Proceed to Checkout</Button>
          </a>
        </div>
      </div>
    </div>
  );
};
