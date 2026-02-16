import React from 'react';
import { categories } from '@/data/products';

interface CategoryShortcutsProps {
  onCategoryClick: (category: string) => void;
}

const CategoryShortcuts: React.FC<CategoryShortcutsProps> = ({ onCategoryClick }) => {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">Shop by Category</h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">Explore our curated collections</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => onCategoryClick(cat.slug)}
              className="group relative overflow-hidden rounded-xl aspect-[3/4] shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-base sm:text-lg">{cat.name}</h3>
                <span className="text-white/70 text-xs mt-0.5 inline-block group-hover:text-white transition-colors">
                  Shop Now →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShortcuts;
