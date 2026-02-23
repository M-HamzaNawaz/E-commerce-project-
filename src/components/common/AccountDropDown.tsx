import type React from 'react';
import UseAuth from '../../hooks/useAuth';
import { useState } from 'react';
import { User } from 'lucide-react';

export const AccountDropDown: React.FC = () => {
  const { user, logout } = UseAuth();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg"
      >
        <User size={20} />
        <span className="hidden md:inline">{user?.name || 'Account'}</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-48">
          <div className="px-4 py-2 border-b border-gray-200">
            <div className="font-medium">{user?.name}</div>
            <div className="text-sm text-gray-500">{user?.email}</div>
          </div>
          <button
            onClick={() => {
              logout();
              setIsOpen(false);
              window.location.hash = '#/';
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};
