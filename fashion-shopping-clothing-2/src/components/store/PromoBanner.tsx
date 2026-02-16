import React from 'react';
import { Tag, Truck, Gift } from 'lucide-react';

const promos = [
  {
    icon: Tag,
    title: 'Flat 20% Off',
    description: 'On all Silk Sarees this festive season',
    code: 'SILK20',
    bgColor: 'bg-gradient-to-br from-[#FFF5F5] to-[#FEE2E2]',
    iconColor: 'text-[#8B1A1A]',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders above ₹2,999',
    code: null,
    bgColor: 'bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7]',
    iconColor: 'text-green-700',
  },
  {
    icon: Gift,
    title: 'Gift Card Available',
    description: 'Give the gift of tradition. Starting ₹500',
    code: null,
    bgColor: 'bg-gradient-to-br from-[#FFF7ED] to-[#FED7AA]',
    iconColor: 'text-amber-700',
  },
];

const PromoBanner: React.FC = () => {
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section className="py-8 sm:py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {promos.map((promo) => (
            <div
              key={promo.title}
              className={`${promo.bgColor} rounded-xl p-5 sm:p-6 flex items-start gap-4 hover:shadow-md transition-shadow`}
            >
              <div className={`p-3 rounded-lg bg-white/60 ${promo.iconColor}`}>
                <promo.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-base">{promo.title}</h3>
                <p className="text-sm text-gray-600 mt-0.5">{promo.description}</p>
                {promo.code && (
                  <button
                    onClick={() => handleCopy(promo.code!)}
                    className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-white rounded-md text-xs font-mono font-bold text-[#8B1A1A] border border-[#8B1A1A]/20 hover:bg-[#8B1A1A] hover:text-white transition-colors"
                  >
                    {copiedCode === promo.code ? 'Copied!' : promo.code}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
