import React, { useState, useCallback } from 'react';
import { CartProvider } from '@/context/CartContext';
import { Product } from '@/data/products';
import Header from './store/Header';
import HeroCarousel from './store/HeroCarousel';
import CategoryShortcuts from './store/CategoryShortcuts';
import PromoBanner from './store/PromoBanner';
import NewArrivals from './store/NewArrivals';
import TrustBadges from './store/TrustBadges';
import BestSellers from './store/BestSellers';
import CollectionCarousel from './store/CollectionCarousel';
import Testimonials from './store/Testimonials';
import ProductOfTheDay from './store/ProductOfTheDay';
import InstagramFeed from './store/InstagramFeed';
import Footer from './store/Footer';
import CartDrawer from './store/CartDrawer';
import SearchModal from './store/SearchModal';
import AccountModal from './store/AccountModal';
import QuickViewModal from './store/QuickViewModal';
import AllProductsSection from './store/AllProductsSection';
import BackToTop from './store/BackToTop';

const AppContent: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleCategoryFilter = useCallback((category: string) => {
    setActiveCategory(category);
    setTimeout(() => {
      const el = document.getElementById('all-products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const handleClearCategory = useCallback(() => {
    setActiveCategory(null);
  }, []);

  const handleQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header
        onAccountClick={() => setAccountOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
        onCategoryFilter={handleCategoryFilter}
      />

      <main>
        <HeroCarousel />
        <CategoryShortcuts onCategoryClick={handleCategoryFilter} />
        <PromoBanner />
        
        {/* Filtered Products Section */}
        <AllProductsSection
          onQuickView={handleQuickView}
          activeCategory={activeCategory}
          onClearCategory={handleClearCategory}
        />

        <NewArrivals onQuickView={handleQuickView} />
        <TrustBadges />
        <BestSellers onQuickView={handleQuickView} />
        <CollectionCarousel />
        <ProductOfTheDay />
        <Testimonials />
        <InstagramFeed />
      </main>

      <Footer />

      {/* Modals & Overlays */}
      <CartDrawer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      <BackToTop />
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default AppLayout;
