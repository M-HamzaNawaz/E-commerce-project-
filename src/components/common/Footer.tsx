// components/common/Footer.tsx

import React from 'react';

export const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-white mt-16">
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-around gap-8">
        <div>
          <h3 className="font-bold text-xl mb-4">ShopHub</h3>
          <p className="text-gray-400">
            Your one-stop shop for everything you need.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <a href="#/about" className="text-gray-400 hover:text-white">
              About Us
            </a>
            <a href="#/contact" className="text-gray-400 hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2026 ShopHub. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
