import React, { useState, useEffect } from 'react';
import { Star, ShoppingBag, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

const ProductOfTheDay: React.FC = () => {
  const { addToCart } = useCart();
  const featured = products[3]; // Jamdani Saree
  const relatedImages = [
    products[3].image,
    products[0].image,
    products[5].image,
    products[7].image,
  ];

  const [activeImage, setActiveImage] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 11, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">Product of the Day</h2>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">Limited time special offer</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
              <img
                src={relatedImages[activeImage]}
                alt={featured.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveImage((prev) => (prev - 1 + relatedImages.length) % relatedImages.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveImage((prev) => (prev + 1) % relatedImages.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-3">
              {relatedImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-24 rounded-lg overflow-hidden border-2 transition-all ${
                    i === activeImage ? 'border-[#8B1A1A] shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#8B1A1A] font-semibold mb-2">Product of the Day</p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">{featured.name}</h3>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(featured.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">({featured.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#8B1A1A]">₹{featured.price.toLocaleString('en-IN')}</span>
              {featured.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">₹{featured.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                    {Math.round(((featured.originalPrice - featured.price) / featured.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Timer */}
            <div className="bg-[#FFF5F5] rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-2 font-medium">Offer ends in:</p>
              <div className="flex gap-3">
                {[
                  { value: timeLeft.hours, label: 'Hours' },
                  { value: timeLeft.minutes, label: 'Minutes' },
                  { value: timeLeft.seconds, label: 'Seconds' },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg px-4 py-2 text-center shadow-sm">
                    <span className="text-2xl font-bold text-[#8B1A1A]">
                      {String(item.value).padStart(2, '0')}
                    </span>
                    <p className="text-[10px] text-gray-400 mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              This exquisite Jamdani saree features intricate handwoven motifs in midnight blue, 
              crafted by master artisans of Bengal. The delicate muslin weave and traditional 
              geometric patterns make it a timeless piece for special occasions. Each saree takes 
              over 45 days to weave by hand.
            </p>

            {/* Material & Details */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Material', value: featured.material || 'Cotton' },
                { label: 'Length', value: '6.5 meters' },
                { label: 'Blouse Piece', value: 'Included' },
                { label: 'Wash Care', value: 'Dry Clean' },
              ].map(detail => (
                <div key={detail.label} className="bg-gray-50 rounded-lg px-3 py-2">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">{detail.label}</p>
                  <p className="text-sm font-medium text-gray-800">{detail.value}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => addToCart(featured)}
                className="flex-1 py-3.5 bg-[#8B1A1A] text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#6B1414] transition-colors shadow-md hover:shadow-lg"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="p-3.5 border-2 border-gray-200 rounded-lg text-gray-600 hover:border-[#8B1A1A] hover:text-[#8B1A1A] transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductOfTheDay;
