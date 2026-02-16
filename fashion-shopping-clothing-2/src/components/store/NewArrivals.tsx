import React from 'react';
import { products, Product } from '@/data/products';
import ProductCard from './ProductCard';

interface NewArrivalsProps {
  onQuickView: (product: Product) => void;
}

const NewArrivals: React.FC<NewArrivalsProps> = ({ onQuickView }) => {
  const newProducts = products.filter(p => p.isNew).slice(0, 8);

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">New Arrivals</h2>
            <p className="text-gray-500 mt-1 text-sm sm:text-base">Fresh additions to our collection</p>
          </div>
          <button className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-[#8B1A1A] hover:text-[#6B1414] transition-colors border-b border-[#8B1A1A]/30 hover:border-[#8B1A1A] pb-0.5">
            View All
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {newProducts.map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
        <div className="sm:hidden text-center mt-6">
          <button className="text-sm font-medium text-[#8B1A1A] border-b border-[#8B1A1A]/30 pb-0.5">
            View All New Arrivals
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
