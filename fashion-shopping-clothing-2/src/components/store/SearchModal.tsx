import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { products, Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { addToCart } = useCart();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.material && p.material.toLowerCase().includes(q)) ||
        (p.collection && p.collection.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6">
        {/* Search Bar */}
        <div className="flex items-center gap-3 border-b-2 border-[#8B1A1A] pb-3">
          <Search className="w-6 h-6 text-[#8B1A1A]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for sarees, blouses, kurtas..."
            className="flex-1 text-lg sm:text-xl outline-none text-gray-900 placeholder-gray-400"
          />
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Results */}
        <div className="mt-6 max-h-[calc(100vh-120px)] overflow-y-auto">
          {query.trim() === '' ? (
            <div className="text-center py-12">
              <p className="text-gray-400">Start typing to search our collection...</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {['Silk Saree', 'Blouse', 'Kurta', 'Kids Wear', 'Jamdani', 'Banarasi'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-600 hover:bg-[#8B1A1A] hover:text-white transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No results found for "{query}"</p>
              <p className="text-gray-400 text-sm mt-1">Try a different search term</p>
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-500 mb-4">{results.length} result{results.length !== 1 ? 's' : ''} found</p>
              <div className="space-y-3">
                {results.map(product => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">{product.name}</h3>
                      <p className="text-xs text-gray-400 mt-0.5 capitalize">{product.category} {product.material ? `· ${product.material}` : ''}</p>
                      <p className="text-sm font-bold text-[#8B1A1A] mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                    <button
                      onClick={() => {
                        addToCart(product);
                        onClose();
                      }}
                      className="px-4 py-2 bg-[#8B1A1A] text-white text-xs font-medium rounded-md hover:bg-[#6B1414] transition-colors whitespace-nowrap"
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
