import { useState } from 'react';
import UseAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import { Heart, Menu, ShoppingCart, X } from 'lucide-react';
import { AccountDropDown } from './AccountDropDown';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const { cart, wishlist } = useCart();
  const { user } = UseAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#/" className="text-2xl font-bold text-blue-600">
              E-Mart
            </a>
            <nav className="hidden md:flex gap-6">
              <a href="#/" className="hover:text-blue-600">
                Home
              </a>
              <a href="#/products" className="hover:text-blue-600">
                Products
              </a>
              <a href="#/about" className="hover:text-blue-600">
                About
              </a>
              <a href="#/contact" className="hover:text-blue-600">
                Contact
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#/wishlist"
              className="relative p-2 hover:bg-gray-100 rounded-lg"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </a>
            <a
              href="#/cart"
              className="relative p-2 hover:bg-gray-100 rounded-lg"
            >
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </a>
            {user ? (
              <AccountDropDown />
            ) : (
              <a href="#/login">
                <Button>LogIn</Button>
              </a>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-2 border-t pt-4">
            <a href="#/" className="px-4 py-2 hover:bg-gray-100 rounded">
              Home
            </a>
            <a
              href="#/products"
              className="px-4 py-2 hover:bg-gray-100 rounded"
            >
              Products
            </a>
            <a href="#/about" className="px-4 py-2 hover:bg-gray-100 rounded">
              About
            </a>
            <a href="#/contact" className="px-4 py-2 hover:bg-gray-100 rounded">
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
