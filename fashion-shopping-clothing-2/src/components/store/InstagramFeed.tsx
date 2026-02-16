import React from 'react';
import { Instagram } from 'lucide-react';

const images = [
  'https://d64gsuwffb70l.cloudfront.net/699259306eaeab4a9a82867b_1771198905785_a88ef414.png',
  'https://d64gsuwffb70l.cloudfront.net/699259306eaeab4a9a82867b_1771198940797_dc2a8ed1.png',
  'https://d64gsuwffb70l.cloudfront.net/699259306eaeab4a9a82867b_1771199026823_a3a11123.png',
  'https://d64gsuwffb70l.cloudfront.net/699259306eaeab4a9a82867b_1771198897715_dc24ba63.jpg',
  'https://d64gsuwffb70l.cloudfront.net/699259306eaeab4a9a82867b_1771199059135_e0f268d5.jpg',
  'https://d64gsuwffb70l.cloudfront.net/699259306eaeab4a9a82867b_1771198951307_2d4165e9.png',
];

const InstagramFeed: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Instagram className="w-5 h-5 text-[#8B1A1A]" />
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900">Follow Us</h2>
          </div>
          <p className="text-gray-500 text-sm">@paramacalcutta</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              className="relative aspect-square overflow-hidden rounded-lg group"
            >
              <img
                src={img}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
