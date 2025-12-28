
import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Instagram, Send, MessageCircle } from 'lucide-react';
import { Page, CartItem } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  cart: CartItem[];
  openCart: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage, cart, openCart }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      {/* Announcement Bar */}
      <div className="bg-rose-gold text-white text-xs py-2 px-4 text-center font-medium tracking-widest uppercase">
        Free Shipping PAN India on orders above ₹1499 ✨
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden lg:flex items-center space-x-8 uppercase text-xs font-semibold tracking-widest">
            <button onClick={() => setCurrentPage(Page.Shop)} className={`hover:text-rose-gold transition-colors ${currentPage === Page.Shop ? 'text-rose-gold border-b border-rose-gold' : ''}`}>Shop All</button>
            <button onClick={() => setCurrentPage(Page.CustomBuilder)} className={`hover:text-rose-gold transition-colors ${currentPage === Page.CustomBuilder ? 'text-rose-gold border-b border-rose-gold' : ''}`}>Customizer</button>
            <button onClick={() => setCurrentPage(Page.Gallery)} className={`hover:text-rose-gold transition-colors ${currentPage === Page.Gallery ? 'text-rose-gold border-b border-rose-gold' : ''}`}>Gallery</button>
          </div>

          <button onClick={() => setCurrentPage(Page.Home)} className="text-2xl md:text-3xl font-serif tracking-tighter text-rose-gold hover:opacity-80 transition-opacity">
            The Pixi Dust<span className="text-pixi-pink-400">.</span>
          </button>

          <div className="flex items-center space-x-2 md:space-x-6">
            <div className="hidden lg:flex items-center space-x-8 uppercase text-xs font-semibold tracking-widest mr-8">
              <button onClick={() => setCurrentPage(Page.About)} className={`hover:text-rose-gold transition-colors ${currentPage === Page.About ? 'text-rose-gold border-b border-rose-gold' : ''}`}>Story</button>
              <button onClick={() => setCurrentPage(Page.Contact)} className={`hover:text-rose-gold transition-colors ${currentPage === Page.Contact ? 'text-rose-gold border-b border-rose-gold' : ''}`}>Contact</button>
            </div>
            <button onClick={openCart} className="p-2 relative hover:text-rose-gold transition-colors">
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pixi-pink-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white lg:hidden flex flex-col p-8 slide-in-bottom">
          <div className="flex justify-end">
            <button onClick={() => setIsMenuOpen(false)} className="p-2"><X className="w-8 h-8" /></button>
          </div>
          <nav className="flex flex-col space-y-6 mt-12 text-2xl font-serif">
            <button onClick={() => { setCurrentPage(Page.Home); setIsMenuOpen(false); }} className="text-left border-b border-pixi-pink-100 pb-4">Home</button>
            <button onClick={() => { setCurrentPage(Page.Shop); setIsMenuOpen(false); }} className="text-left border-b border-pixi-pink-100 pb-4">Shop Designs</button>
            <button onClick={() => { setCurrentPage(Page.CustomBuilder); setIsMenuOpen(false); }} className="text-left border-b border-pixi-pink-100 pb-4">Custom Nails</button>
            <button onClick={() => { setCurrentPage(Page.Gallery); setIsMenuOpen(false); }} className="text-left border-b border-pixi-pink-100 pb-4">Gallery</button>
            <button onClick={() => { setCurrentPage(Page.About); setIsMenuOpen(false); }} className="text-left border-b border-pixi-pink-100 pb-4">Our Story</button>
            <button onClick={() => { setCurrentPage(Page.Contact); setIsMenuOpen(false); }} className="text-left border-b border-pixi-pink-100 pb-4">Support</button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-pixi-pink-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-rose-gold">The Pixi Dust</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Handmade with love. Each set is custom-crafted to fit you perfectly, delivering luxury salon results to your doorstep.</p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="hover:text-rose-gold transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-rose-gold transition-colors"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><button onClick={() => setCurrentPage(Page.Shop)} className="hover:text-rose-gold">All Designs</button></li>
              <li><button onClick={() => setCurrentPage(Page.Gallery)} className="hover:text-rose-gold">Inspiration Gallery</button></li>
              <li><button onClick={() => setCurrentPage(Page.CustomBuilder)} className="hover:text-rose-gold">Custom Orders</button></li>
              <li><button onClick={() => setCurrentPage(Page.Shop)} className="hover:text-rose-gold">Bestsellers</button></li>
              <li><button onClick={() => setCurrentPage(Page.About)} className="hover:text-rose-gold">About Pixi</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><button onClick={() => setCurrentPage(Page.Contact)} className="hover:text-rose-gold">Shipping Policy</button></li>
              <li><button onClick={() => setCurrentPage(Page.Contact)} className="hover:text-rose-gold">Size Guide</button></li>
              <li><button onClick={() => setCurrentPage(Page.Contact)} className="hover:text-rose-gold">Care Instructions</button></li>
              <li><button onClick={() => setCurrentPage(Page.Contact)} className="hover:text-rose-gold">Contact Us</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4">Get early access to drops & exclusive offers.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-pixi-pink-50 border border-pixi-pink-200 px-4 py-2 rounded-full text-sm w-full focus:outline-none focus:ring-1 focus:ring-rose-gold" />
              <button className="bg-rose-gold text-white p-2 rounded-full hover:bg-rose-gold/90 transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-pixi-pink-50 text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">© 2024 The Pixi Dust. Custom Nails for Every Occasion.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
