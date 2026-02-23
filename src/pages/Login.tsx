import React, { useState } from 'react';

import { Button } from '../components/ui/Button';
import UseAuth from '../hooks/useAuth';

export const Login: React.FC = () => {
  const { login } = UseAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    window.location.hash = '#/';
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="w-full max-w-4xl bg-whiteshadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex items-center justify-center">
          <img
            src="log/user.png"
            alt="Login Illustration"
            className="object-cover"
          />
        </div>

        <div className="p-8 sm:p-12">
          <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">
            Welcome Back 👋
          </h1>
          <p className="text-center text-gray-500 mb-8">
            Login to your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>

            {/* Button */}
            <Button
              type="submit"
              className="w-full py-3 rounded-xl text-lg font-semibold"
            >
              Login
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center mt-6 text-gray-600">
            Don’t have an account?{' '}
            <a
              href="#/signup"
              className="text-blue-600 font-medium hover:underline"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
