import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { products, Product } from '@/data/products';
import ProductCard from './ProductCard';

interface AllProductsSectionProps {
  onQuickView: (product: Product) => void;
  activeCategory: string | null;
  onClearCategory: () => void;
}

const sortOptions = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Rating', value: 'rating' },
  { label: 'Most Popular', value: 'popular' },
];

const materialFilters = ['All', 'Silk', 'Cotton', 'Linen', 'Tussar', 'Organza', 'Georgette'];
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under ₹3,000', min: 0, max: 3000 },
  { label: '₹3,000 - ₹6,000', min: 3000, max: 6000 },
  { label: '₹6,000 - ₹10,000', min: 6000, max: 10000 },
  { label: 'Above ₹10,000', min: 10000, max: Infinity },
];

const AllProductsSection: React.FC<AllProductsSectionProps> = ({ onQuickView, activeCategory, onClearCategory }) => {
  const [sortBy, setSortBy] = useState('newest');
  const [materialFilter, setMaterialFilter] = useState('All');
  const [priceRange, setPriceRange] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (activeCategory) {
      filtered = filtered.filter(p =>
        p.category === activeCategory ||
        p.name.toLowerCase().includes(activeCategory) ||
        (p.material && p.material.toLowerCase() === activeCategory) ||
        (p.collection && p.collection.toLowerCase() === activeCategory)
      );
    }

    // Material filter
    if (materialFilter !== 'All') {
      filtered = filtered.filter(p => p.material === materialFilter);
    }

    // Price filter
    const range = priceRanges[priceRange];
    filtered = filtered.filter(p => p.price >= range.min && p.price <= range.max);

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return filtered;
  }, [activeCategory, materialFilter, priceRange, sortBy]);

  if (!activeCategory) return null;

  return (
    <section className="py-12 sm:py-16 bg-white" id="all-products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 capitalize">
                {activeCategory}
              </h2>
              <button
                onClick={onClearCategory}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <p className="text-gray-500 text-sm">{filteredProducts.length} products found</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Sort by
                <ChevronDown className="w-4 h-4" />
              </button>
              {showSortDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowSortDropdown(false)} />
                  <div className="absolute right-0 top-full mt-1 bg-white shadow-xl rounded-lg border border-gray-100 py-1 z-20 min-w-[180px]">
                    {sortOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value);
                          setShowSortDropdown(false);
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                          sortBy === option.value
                            ? 'bg-[#FFF5F5] text-[#8B1A1A] font-medium'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mb-8 p-4 bg-gray-50 rounded-xl flex flex-wrap gap-6">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Material</p>
              <div className="flex flex-wrap gap-2">
                {materialFilters.map(mat => (
                  <button
                    key={mat}
                    onClick={() => setMaterialFilter(mat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      materialFilter === mat
                        ? 'bg-[#8B1A1A] text-white'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-[#8B1A1A]'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Price Range</p>
              <div className="flex flex-wrap gap-2">
                {priceRanges.map((range, i) => (
                  <button
                    key={range.label}
                    onClick={() => setPriceRange(i)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      priceRange === i
                        ? 'bg-[#8B1A1A] text-white'
                        : 'bg-white text-gray-600 border border-gray-200 hover:border-[#8B1A1A]'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.slice(0, visibleCount).map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No products match your filters</p>
            <button
              onClick={() => {
                setMaterialFilter('All');
                setPriceRange(0);
              }}
              className="mt-3 text-sm text-[#8B1A1A] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {visibleCount < filteredProducts.length && (
          <div className="text-center mt-8">
            <button
              onClick={() => setVisibleCount(prev => prev + 8)}
              className="px-8 py-3 border-2 border-[#8B1A1A] text-[#8B1A1A] rounded-md font-medium text-sm hover:bg-[#8B1A1A] hover:text-white transition-all duration-300"
            >
              Load More ({filteredProducts.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AllProductsSection;
