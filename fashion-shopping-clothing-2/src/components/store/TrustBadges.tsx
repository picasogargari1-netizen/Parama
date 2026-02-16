import React from 'react';
import { Ruler, Banknote, Truck, RotateCcw, ShieldCheck } from 'lucide-react';

const badges = [
  {
    icon: Ruler,
    title: 'Custom Sizes',
    description: 'Made to your measurements',
  },
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    description: 'Pay when you receive',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders above ₹2,999',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '7-day return policy',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    description: '100% authentic handloom',
  },
];

const TrustBadges: React.FC = () => {
  return (
    <section className="py-10 sm:py-12 bg-[#FAFAF8] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {badges.map((badge) => (
            <div key={badge.title} className="flex flex-col items-center text-center group">
              <div className="w-14 h-14 rounded-full bg-[#8B1A1A]/5 flex items-center justify-center mb-3 group-hover:bg-[#8B1A1A]/10 transition-colors">
                <badge.icon className="w-6 h-6 text-[#8B1A1A]" />
              </div>
              <h3 className="text-sm font-semibold text-gray-900">{badge.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
