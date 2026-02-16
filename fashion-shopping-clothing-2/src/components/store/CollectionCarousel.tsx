import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { collections } from '@/data/products';

const CollectionCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">Shop by Collection</h2>
            <p className="text-gray-500 mt-1 text-sm sm:text-base">Curated themes for every occasion</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-full border border-gray-200 text-gray-600 hover:bg-[#8B1A1A] hover:text-white hover:border-[#8B1A1A] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-full border border-gray-200 text-gray-600 hover:bg-[#8B1A1A] hover:text-white hover:border-[#8B1A1A] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {collections.map((collection) => (
            <button
              key={collection.id}
              className="flex-shrink-0 w-[260px] sm:w-[300px] group snap-start"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-serif font-bold text-white">{collection.name}</h3>
                  <p className="text-white/70 text-sm mt-1">{collection.description}</p>
                  <span className="inline-block mt-3 text-xs font-medium text-white border-b border-white/50 pb-0.5 group-hover:border-white transition-colors">
                    Explore Collection
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionCarousel;
