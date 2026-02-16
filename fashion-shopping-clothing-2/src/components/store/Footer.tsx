import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-xl sm:text-2xl font-serif font-bold">Stay Connected</h3>
              <p className="text-gray-400 text-sm mt-1">Subscribe for exclusive offers, new arrivals & style tips</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-l-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#8B1A1A] transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#8B1A1A] hover:bg-[#6B1414] rounded-r-lg transition-colors flex items-center gap-2 text-sm font-medium"
              >
                <Send className="w-4 h-4" />
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-2xl font-serif font-bold text-white mb-1">PARAMA</h2>
            <p className="text-[10px] tracking-[0.3em] text-gray-500 uppercase mb-4">Calcutta</p>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Celebrating the rich heritage of Indian handloom with contemporary designs for the modern world.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map(social => (
                <button
                  key={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#8B1A1A] transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2.5">
              {['New Arrivals', 'Best Sellers', 'All Products', 'Gift Cards', 'Sale'].map(link => (
                <li key={link}>
                  <button className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">Help & Support</h4>
            <ul className="space-y-2.5">
              {[
                'Terms & Conditions',
                'Return & Exchange',
                'Shipping & Payment',
                'Privacy Policy',
                'Contact Us',
                'FAQs',
              ].map(link => (
                <li key={link}>
                  <button className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8B1A1A] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  23/A, Park Street, Kolkata, West Bengal 700016
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8B1A1A] flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm text-gray-400 hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8B1A1A] flex-shrink-0" />
                <a href="mailto:hello@paramacalcutta.com" className="text-sm text-gray-400 hover:text-white transition-colors">
                  hello@paramacalcutta.com
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="text-xs font-semibold uppercase tracking-wider mb-2 text-gray-500">Store Hours</h5>
              <p className="text-sm text-gray-400">Mon - Sat: 10 AM - 8 PM</p>
              <p className="text-sm text-gray-400">Sun: 11 AM - 6 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              © 2026 Parama Calcutta. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-500">We accept:</span>
              <div className="flex items-center gap-2">
                {['Visa', 'Mastercard', 'UPI', 'PayTM'].map(method => (
                  <span key={method} className="text-[10px] px-2 py-1 bg-white/10 rounded text-gray-400 font-medium">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
