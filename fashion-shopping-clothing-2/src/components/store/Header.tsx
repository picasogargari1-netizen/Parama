import React, { useState, useEffect, useRef } from 'react';
import { Search, User, ShoppingBag, Menu, X, ChevronDown, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface DropdownItem {
  label: string;
  items?: string[];
}

const navItems: { label: string; dropdown?: DropdownItem[] | string[]; megaMenu?: boolean }[] = [
  { label: 'Home' },
  {
    label: 'Shop',
    dropdown: ['New Arrival', 'All Products', 'Best Seller', 'Gift Card'],
  },
  {
    label: 'Categories',
    dropdown: ['Blouse', 'Saree', 'Kurta', 'Menswear', 'Jackets', 'Kids Wear', 'Dhuti'],
  },
  {
    label: 'Shop by Materials',
    dropdown: ['Silk', 'Cotton', 'Linen', 'Tussar', 'Organza', 'Georgette'],
  },
  { label: 'Festive Edit' },
  {
    label: 'Collection',
    dropdown: ['Bor Jatri', 'Sharodiya', 'Urvasea', 'Chaturanga', 'Heritage Weaves'],
    megaMenu: true,
  },
  {
    label: 'About Us',
    dropdown: ['Our Story', 'Media', 'Careers'],
  },
  { label: 'Event' },
  { label: 'Blog' },
];

interface HeaderProps {
  onAccountClick: () => void;
  onSearchOpen: () => void;
  onCategoryFilter?: (category: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onAccountClick, onSearchOpen, onCategoryFilter }) => {
  const { totalItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  return (
    <>
      {/* Promo Bar */}
      <div className={`bg-[#8B1A1A] text-white text-center py-2 px-4 text-xs sm:text-sm font-medium transition-all duration-300 ${scrolled ? 'hidden' : ''}`}>
        Use code <span className="font-bold">FIRSTBUY10</span> for 10% off your first order | Free shipping on orders above ₹2,999
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -ml-2 text-gray-700 hover:text-[#8B1A1A] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#8B1A1A] tracking-wide cursor-pointer">
                PARAMA
              </h1>
              <p className="text-[8px] sm:text-[9px] tracking-[0.3em] text-gray-500 uppercase -mt-0.5 text-center">Calcutta</p>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map(item => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={`flex items-center gap-1 px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap ${
                      activeDropdown === item.label ? 'text-[#8B1A1A]' : 'text-gray-700 hover:text-[#8B1A1A]'
                    }`}
                  >
                    {item.label}
                    {item.dropdown && <ChevronDown className="w-3 h-3" />}
                  </button>

                  {/* Dropdown */}
                  {item.dropdown && activeDropdown === item.label && (
                    <div
                      className={`absolute top-full left-0 bg-white shadow-xl rounded-b-lg border border-gray-100 py-2 z-50 ${
                        item.megaMenu ? 'w-[500px] -left-40' : 'min-w-[200px]'
                      }`}
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {item.megaMenu ? (
                        <div className="grid grid-cols-3 gap-4 p-4">
                          {(item.dropdown as string[]).map(subItem => (
                            <button
                              key={subItem}
                              onClick={() => onCategoryFilter?.(subItem.toLowerCase())}
                              className="text-left p-3 rounded-lg hover:bg-[#FFF5F5] transition-colors group"
                            >
                              <p className="text-sm font-medium text-gray-800 group-hover:text-[#8B1A1A]">{subItem}</p>
                              <p className="text-xs text-gray-400 mt-0.5">View Collection</p>
                            </button>
                          ))}
                        </div>
                      ) : (
                        (item.dropdown as string[]).map(subItem => (
                          <button
                            key={subItem}
                            onClick={() => onCategoryFilter?.(subItem.toLowerCase())}
                            className="block w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-[#FFF5F5] hover:text-[#8B1A1A] transition-colors"
                          >
                            {subItem}
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                onClick={onSearchOpen}
                className="p-2 text-gray-700 hover:text-[#8B1A1A] transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="p-2 text-gray-700 hover:text-[#8B1A1A] transition-colors hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
              </button>
              <button
                onClick={onAccountClick}
                className="p-2 text-gray-700 hover:text-[#8B1A1A] transition-colors"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-gray-700 hover:text-[#8B1A1A] transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#8B1A1A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-2">
              {navItems.map(item => (
                <div key={item.label} className="border-b border-gray-50">
                  <button
                    onClick={() => {
                      if (item.dropdown) {
                        setMobileExpanded(mobileExpanded === item.label ? null : item.label);
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    className="flex items-center justify-between w-full py-3 text-sm font-medium text-gray-800"
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === item.label ? 'rotate-180' : ''}`} />
                    )}
                  </button>
                  {item.dropdown && mobileExpanded === item.label && (
                    <div className="pl-4 pb-2">
                      {(item.dropdown as string[]).map(subItem => (
                        <button
                          key={subItem}
                          onClick={() => {
                            onCategoryFilter?.(subItem.toLowerCase());
                            setMobileMenuOpen(false);
                          }}
                          className="block w-full text-left py-2 text-sm text-gray-600 hover:text-[#8B1A1A]"
                        >
                          {subItem}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
