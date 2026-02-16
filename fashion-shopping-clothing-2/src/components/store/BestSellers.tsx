import React, { useState, useMemo } from 'react';
import { products, Product } from '@/data/products';
import ProductCard from './ProductCard';

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Saree', value: 'saree' },
  { label: 'Menswear', value: 'menswear' },
  { label: 'Blouse', value: 'blouse' },
  { label: 'Jackets', value: 'jacket' },
  { label: 'Kids Wear', value: 'kids' },
];

interface BestSellersProps {
  onQuickView: (product: Product) => void;
}

const BestSellers: React.FC<BestSellersProps> = ({ onQuickView }) => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts = useMemo(() => {
    const bestSellers = products.filter(p => p.isBestSeller);
    if (activeTab === 'all') return bestSellers;
    return bestSellers.filter(p => p.category === activeTab);
  }, [activeTab]);

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">Best Sellers</h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">Our most loved pieces by customers</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.value
                  ? 'bg-[#8B1A1A] text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No best sellers in this category yet.</p>
          </div>
        )}

        <div className="text-center mt-8">
          <button className="px-8 py-3 border-2 border-[#8B1A1A] text-[#8B1A1A] rounded-md font-medium text-sm hover:bg-[#8B1A1A] hover:text-white transition-all duration-300">
            View All Best Sellers
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
