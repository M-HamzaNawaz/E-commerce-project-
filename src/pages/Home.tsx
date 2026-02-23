import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/ui/Button';
import { products } from '../data/Products';

export const Home: React.FC = () => {
  const featured = products.slice(0, 4);

  return (
    <>
      <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to ShopHub</h1>
          <p className="text-xl mb-8">
            Discover amazing products at great prices
          </p>
          <a href="#/products">
            <Button>Shop Now</Button>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <ProductGrid products={featured} />
      </div>
    </>
  );
};
