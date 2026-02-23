import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthProvider';
import { CartProvider } from './context/CartProvider';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Wishlist } from './pages/Wishlist';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.slice(1) || '/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/':
        return <Home />;
      case '/products':
        return <Products />;
      case '/cart':
        return <Cart />;
      case '/checkout':
        return <Checkout />;
      case '/wishlist':
        return <Wishlist />;
      case '/login':
        return <Login />;
      case '/signup':
        return <Signup />;
      case '/about':
        return <About />;
      case '/contact':
        return <Contact />;
      default:
        return <NotFound />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-1">{renderPage()}</main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
