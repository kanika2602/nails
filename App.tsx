
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import { Page, Product, CartItem, CustomDesign } from './types';
import { PRODUCTS, COLORS, SHAPES, LENGTHS } from './constants';
import ProductCard from './components/ProductCard';
import Assistant from './components/Assistant';
import NailPreview from './components/NailPreview';
import InstagramFeed from './components/InstagramFeed';
import { ShoppingBag, Star, Package, ShieldCheck, Heart, ArrowRight, Minus, Plus, Trash2, CheckCircle2, XCircle, MessageCircle, Send, Instagram, CreditCard } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('all-designs');
  const [checkoutStep, setCheckoutStep] = useState(1);

  // Product Selection States (for Product Detail page)
  const [selSize, setSelSize] = useState('M');
  const [selShape, setSelShape] = useState('');
  const [selLength, setSelLength] = useState('');

  const [customDesign, setCustomDesign] = useState<CustomDesign>({
    baseShape: 'Almond',
    length: 'Medium',
    color: '#D4A5A5',
    accents: [],
    personalization: ''
  });

  const filteredProducts = useMemo(() => {
    if (categoryFilter === 'all-designs') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === categoryFilter);
  }, [categoryFilter]);

  const addToCart = (product: Product, overrides?: any) => {
    const newItem: CartItem = {
      productId: product.id + (overrides?.customId || ''),
      product: product,
      quantity: 1,
      selectedSize: overrides?.size || selSize || 'M',
      selectedShape: overrides?.shape || selShape || product.shapes[0],
      selectedLength: overrides?.length || selLength || product.lengths[0],
      customizations: overrides?.customizations
    };

    setCart(prev => {
      const existing = prev.find(item => 
        item.productId === newItem.productId && 
        item.selectedSize === newItem.selectedSize &&
        item.selectedShape === newItem.selectedShape &&
        item.selectedLength === newItem.selectedLength
      );
      if (existing) {
        return prev.map(item => 
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderHome = () => (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[650px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=1920" 
            alt="The Pixi Dust Luxury Nails"
            className="w-full h-full object-cover opacity-70 brightness-90 transition-transform duration-[10s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pixi-pink-50 via-pixi-pink-50/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-xl space-y-8 animate-fade-in-up">
            <span className="inline-block bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold tracking-[0.2em] text-rose-gold uppercase shadow-sm">
              Handcrafted in Mumbai
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.1]">
              Custom Press-On Nails <br/>
              <span className="text-rose-gold italic">Made for You.</span>
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed font-light">
              Elevate your aesthetic with our salon-grade, custom-fitted press-on nails. Durable, reusable, and uniquely yours. ✨
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => navigateTo(Page.Shop)}
                className="bg-rose-gold text-white px-10 py-5 rounded-full font-bold tracking-widest text-xs uppercase hover:bg-rose-gold/90 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
              >
                Shop Now
              </button>
              <button 
                onClick={() => navigateTo(Page.CustomBuilder)}
                className="bg-white text-rose-gold border border-rose-gold/30 px-10 py-5 rounded-full font-bold tracking-widest text-xs uppercase hover:bg-pixi-pink-50 transition-all shadow-lg hover:-translate-y-1 active:scale-95"
              >
                Customize Your Set
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <InstagramFeed limit={4} />
        <div className="mt-8 text-center">
          <button 
            onClick={() => navigateTo(Page.Gallery)}
            className="text-xs font-bold tracking-widest uppercase text-rose-gold border-b-2 border-rose-gold pb-1 hover:text-rose-gold/70 transition-colors"
          >
            View Full Gallery
          </button>
        </div>
      </section>

      {/* Featured Bestsellers */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-serif text-slate-900">Bestsellers</h2>
            <p className="text-slate-500">The most coveted designs from our artisan studio.</p>
          </div>
          <button onClick={() => navigateTo(Page.Shop)} className="group flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-rose-gold">
            See All Designs <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={(p) => { setSelectedProduct(p); setSelShape(p.shapes[0]); setSelLength(p.lengths[0]); navigateTo(Page.Product); }}
              onAddToCart={(p) => addToCart(p)}
            />
          ))}
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-white py-24 border-y border-pixi-pink-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-pixi-pink-50 p-6 rounded-full text-rose-gold mb-4 shadow-inner">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl">Handmade Perfection</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Each nail is individually hand-painted with professional-grade gel for salon quality.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-pixi-pink-50 p-6 rounded-full text-rose-gold mb-4 shadow-inner">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl">Custom Fit</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Follow our simple size guide for a set that fits your natural nails like a glove.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-pixi-pink-50 p-6 rounded-full text-rose-gold mb-4 shadow-inner">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl">Reusable Luxury</h3>
              <p className="text-slate-500 text-sm leading-relaxed">With proper care, our press-ons can be worn multiple times, making them eco-friendly & affordable.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const renderShop = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 animate-fade-in">
      <div className="mb-12 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif">The Collection</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">Explore our curated designs, from timeless classics to bold statement pieces. Every set is made-to-order.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters Sidebar */}
        <aside className="lg:w-64 space-y-10">
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Categories</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li>
                <button 
                  onClick={() => setCategoryFilter('all-designs')} 
                  className={`w-full text-left transition-all ${categoryFilter === 'all-designs' ? 'text-rose-gold font-bold translate-x-2' : 'text-slate-500 hover:text-rose-gold'}`}
                >
                  All Designs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCategoryFilter('best-sellers')} 
                  className={`w-full text-left transition-all ${categoryFilter === 'best-sellers' ? 'text-rose-gold font-bold translate-x-2' : 'text-slate-500 hover:text-rose-gold'}`}
                >
                  Best Sellers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCategoryFilter('new-arrivals')} 
                  className={`w-full text-left transition-all ${categoryFilter === 'new-arrivals' ? 'text-rose-gold font-bold translate-x-2' : 'text-slate-500 hover:text-rose-gold'}`}
                >
                  New Arrivals
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Explore Shapes</h4>
            <div className="flex flex-wrap gap-2">
              {SHAPES.map(shape => (
                <button key={shape} className="text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg border border-pixi-pink-200 hover:border-rose-gold hover:bg-white transition-all">{shape}</button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={(p) => { 
                setSelectedProduct(p); 
                setSelShape(p.shapes[0]); 
                setSelLength(p.lengths[0]);
                navigateTo(Page.Product); 
              }}
              onAddToCart={(p) => addToCart(p)}
            />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-24 text-center">
              <p className="text-slate-400 font-serif text-2xl">No designs found in this category.</p>
              <button onClick={() => setCategoryFilter('all-designs')} className="mt-4 text-rose-gold font-bold uppercase text-xs tracking-widest">Show All</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderProduct = () => {
    if (!selectedProduct) return null;
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Main Product Image */}
          <div className="space-y-6">
            <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-white shadow-2xl ring-1 ring-pixi-pink-100">
              <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {selectedProduct.images.map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-pixi-pink-50 cursor-pointer hover:ring-2 hover:ring-rose-gold transition-all">
                  <img src={img} alt={`${selectedProduct.name} preview ${i+1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info and Selection */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="text-[10px] uppercase tracking-[0.4em] font-bold text-rose-gold">{selectedProduct.category.replace('-', ' ')}</div>
              <h1 className="text-4xl md:text-6xl font-serif text-slate-900 leading-tight">{selectedProduct.name}</h1>
              <div className="text-3xl font-light text-slate-900">₹{selectedProduct.price}</div>
              <div className="flex items-center gap-2 text-yellow-400">
                <div className="flex">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2">(48 Verified Reviews)</span>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed text-lg font-light">{selectedProduct.description}</p>

            <div className="space-y-10">
              {/* Size Pick */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-500">Select Your Size</h4>
                  <button className="text-[10px] text-rose-gold font-bold uppercase underline">How to Measure</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.sizes.map(size => (
                    <button 
                      key={size} 
                      onClick={() => setSelSize(size)}
                      className={`w-14 h-14 flex items-center justify-center rounded-2xl border-2 transition-all ${selSize === size ? 'bg-rose-gold text-white border-rose-gold shadow-lg scale-110' : 'border-pixi-pink-100 hover:border-rose-gold font-medium text-slate-600'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shape Pick */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-500 mb-4">Choose Tip Shape</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.shapes.map(shape => (
                    <button 
                      key={shape} 
                      onClick={() => setSelShape(shape)}
                      className={`px-6 py-4 rounded-2xl border-2 text-xs font-bold uppercase tracking-widest transition-all ${selShape === shape ? 'bg-rose-gold text-white border-rose-gold shadow-lg' : 'border-pixi-pink-100 hover:border-rose-gold text-slate-600'}`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              {/* Length Pick */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-500 mb-4">Desired Length</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.lengths.map(length => (
                    <button 
                      key={length} 
                      onClick={() => setSelLength(length)}
                      className={`px-6 py-4 rounded-2xl border-2 text-xs font-bold uppercase tracking-widest transition-all ${selLength === length ? 'bg-rose-gold text-white border-rose-gold shadow-lg' : 'border-pixi-pink-100 hover:border-rose-gold text-slate-600'}`}
                    >
                      {length}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <button 
                  onClick={() => addToCart(selectedProduct, { size: selSize, shape: selShape, length: selLength })}
                  className="flex-grow bg-rose-gold text-white py-6 rounded-full font-bold tracking-widest text-xs uppercase hover:bg-rose-gold/90 transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95"
                >
                  <ShoppingBag className="w-5 h-5" /> Add to Bag
                </button>
                <button className="p-6 border-2 border-pixi-pink-100 rounded-full hover:bg-pixi-pink-50 transition-colors text-slate-400 hover:text-rose-gold active:scale-95">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-8 border-t border-pixi-pink-50">
                <div className="flex items-center gap-3 text-slate-500">
                  <Package className="w-5 h-5 text-rose-gold" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">Premium Packing</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <ShieldCheck className="w-5 h-5 text-rose-gold" />
                  <span className="text-[10px] uppercase font-bold tracking-widest">Quality Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderGallery = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-24 animate-fade-in">
      <InstagramFeed showHeader={true} />
      
      {/* Featured Community Member */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-pixi-pink-50">
        <div className="space-y-8">
          <span className="bg-pixi-pink-100 text-rose-gold px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">Community Spotlight</span>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">Want to be our next featured Pixie?</h2>
          <p className="text-slate-600 text-lg leading-relaxed">Show off your custom set on Instagram! Tag <b>@ThePixiDust</b> and use <b>#PixiMagic</b>. Every week, we select one customer photo to win a 50% discount on their next bespoke order.</p>
          <div className="flex gap-4">
             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-rose-gold text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-3 hover:shadow-lg transition-all active:scale-95">
               <Instagram className="w-5 h-5" /> Visit Our Profile
             </a>
          </div>
        </div>
        <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl ring-4 ring-pixi-pink-50">
           <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Luxury Hand and Nails" />
        </div>
      </div>
    </div>
  );

  const renderCustomBuilder = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Interactive Preview Sidebar */}
        <div className="lg:sticky lg:top-32 bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-pixi-pink-50 flex flex-col items-center">
          <NailPreview 
            color={customDesign.color} 
            shape={customDesign.baseShape} 
            length={customDesign.length}
            text={customDesign.personalization}
          />
          <div className="mt-16 text-center space-y-4">
            <h3 className="font-serif text-3xl text-slate-900">Your Design</h3>
            <p className="text-slate-500 text-sm font-light">Watch your vision come to life in real-time.</p>
          </div>
        </div>

        {/* Customization Controls */}
        <div className="space-y-16">
          <div className="space-y-6">
            <h1 className="text-5xl font-serif text-slate-900">Custom Set Builder</h1>
            <p className="text-slate-600 text-lg leading-relaxed">Design a one-of-a-kind set that speaks to your soul. Our master artists will hand-paint every detail to match your request.</p>
          </div>

          <div className="space-y-12">
            {/* Step 1: Shape */}
            <div className="space-y-6">
              <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">Step 1. Choose Tip Shape</h4>
              <div className="flex flex-wrap gap-3">
                {SHAPES.map(shape => (
                  <button 
                    key={shape}
                    onClick={() => setCustomDesign(prev => ({ ...prev, baseShape: shape }))}
                    className={`px-8 py-4 rounded-2xl border-2 transition-all text-xs font-bold uppercase tracking-widest ${customDesign.baseShape === shape ? 'bg-rose-gold text-white border-rose-gold shadow-xl scale-105' : 'border-pixi-pink-100 hover:border-rose-gold text-slate-600 bg-white'}`}
                  >
                    {shape}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Length */}
            <div className="space-y-6">
              <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">Step 2. Choose Length</h4>
              <div className="flex flex-wrap gap-3">
                {LENGTHS.map(length => (
                  <button 
                    key={length}
                    onClick={() => setCustomDesign(prev => ({ ...prev, length: length }))}
                    className={`px-8 py-4 rounded-2xl border-2 transition-all text-xs font-bold uppercase tracking-widest ${customDesign.length === length ? 'bg-rose-gold text-white border-rose-gold shadow-xl scale-105' : 'border-pixi-pink-100 hover:border-rose-gold text-slate-600 bg-white'}`}
                  >
                    {length}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Color */}
            <div className="space-y-6">
              <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">Step 3. Primary Color</h4>
              <div className="flex flex-wrap gap-5">
                {COLORS.map(color => (
                  <button 
                    key={color.name}
                    onClick={() => setCustomDesign(prev => ({ ...prev, color: color.code }))}
                    className={`w-12 h-12 rounded-full border-4 transition-all hover:scale-125 ${customDesign.color === color.code ? 'border-rose-gold scale-125 shadow-xl' : 'border-transparent shadow-sm'}`}
                    style={{ backgroundColor: color.code }}
                    title={color.name}
                  />
                ))}
                <div className="relative flex items-center">
                  <input 
                    type="color" 
                    value={customDesign.color} 
                    onChange={(e) => setCustomDesign(prev => ({ ...prev, color: e.target.value }))}
                    className="w-12 h-12 rounded-full cursor-pointer overflow-hidden border-none p-0 shadow-sm transition-transform hover:scale-110"
                  />
                  <span className="ml-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Pick Custom</span>
                </div>
              </div>
            </div>

            {/* Step 4: Personalization */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">Step 4. Hand-Painted Initial</h4>
                <span className="text-[10px] text-slate-300 font-bold uppercase">Max 2 Symbols</span>
              </div>
              <input 
                type="text" 
                maxLength={2}
                value={customDesign.personalization}
                onChange={(e) => setCustomDesign(prev => ({ ...prev, personalization: e.target.value.toUpperCase() }))}
                placeholder="e.g. JD"
                className="w-full bg-white border-2 border-pixi-pink-100 rounded-[1.5rem] px-8 py-6 text-sm focus:outline-none focus:ring-4 focus:ring-rose-gold/10 focus:border-rose-gold transition-all uppercase font-bold tracking-widest"
              />
            </div>

            <div className="pt-12 border-t border-pixi-pink-100">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-400 mb-2">Estimated Bespoke Price</div>
                  <div className="text-4xl font-light text-slate-900">₹2499</div>
                </div>
                <div className="text-right">
                   <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-400 mb-2">Studio Time</div>
                   <div className="text-sm font-bold text-rose-gold">5-7 Work Days</div>
                </div>
              </div>

              <button 
                onClick={() => {
                  const customProduct: Product = {
                    id: 'bespoke-' + Date.now(),
                    name: 'Bespoke Artisan Set',
                    price: 2499,
                    description: `Fully custom design: ${customDesign.baseShape} shape, ${customDesign.length} length, Color code: ${customDesign.color}. Personalization: ${customDesign.personalization || 'None'}.`,
                    category: 'custom-orders',
                    images: ['https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=800'],
                    colors: [customDesign.color],
                    sizes: ['XS', 'S', 'M', 'L', 'Custom'],
                    shapes: [customDesign.baseShape],
                    lengths: [customDesign.length]
                  };
                  addToCart(customProduct, {
                    customId: '-bespoke-' + customDesign.color.replace('#',''),
                    shape: customDesign.baseShape,
                    length: customDesign.length,
                    customizations: {
                      color: customDesign.color,
                      initials: customDesign.personalization
                    }
                  });
                }}
                className="w-full bg-slate-900 text-white py-7 rounded-full font-bold tracking-widest text-xs uppercase hover:bg-black transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95"
              >
                Add Bespoke Set to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCheckout = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div className="space-y-12 order-2 lg:order-1">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif text-slate-900">Checkout</h1>
            <div className="flex gap-4">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-1.5 flex-grow rounded-full transition-all duration-500 ${checkoutStep >= s ? 'bg-rose-gold shadow-sm' : 'bg-pixi-pink-100'}`}></div>
              ))}
            </div>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); if(checkoutStep < 3) setCheckoutStep(checkoutStep + 1); else { alert("Order received! Thank you for choosing The Pixi Dust."); setCart([]); navigateTo(Page.Home); setCheckoutStep(1); }}}>
            {checkoutStep === 1 && (
              <div className="space-y-8 animate-fade-in">
                <h3 className="text-2xl font-serif text-slate-800">1. Shipping Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input placeholder="First Name" className="checkout-input" required />
                  <input placeholder="Last Name" className="checkout-input" required />
                </div>
                <input placeholder="Email for tracking updates" type="email" className="checkout-input" required />
                <input placeholder="Phone Number" type="tel" className="checkout-input" required />
                <input placeholder="Complete Street Address" className="checkout-input" required />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <input placeholder="City" className="checkout-input" required />
                  <input placeholder="State" className="checkout-input" required />
                  <input placeholder="PIN Code" className="checkout-input" required />
                </div>
              </div>
            )}

            {checkoutStep === 2 && (
              <div className="space-y-8 animate-fade-in">
                <h3 className="text-2xl font-serif text-slate-800">2. Delivery Preference</h3>
                <div className="space-y-6">
                  <div className="border-2 border-rose-gold bg-pixi-pink-50/50 p-8 rounded-[2rem] flex justify-between items-center cursor-pointer shadow-sm">
                    <div className="flex items-center gap-6">
                      <div className="w-6 h-6 rounded-full border-4 border-rose-gold bg-white"></div>
                      <div>
                        <p className="font-bold text-slate-900">Standard Delivery</p>
                        <p className="text-sm text-slate-500">5-7 Business Days (Across India)</p>
                      </div>
                    </div>
                    <span className="font-bold text-rose-gold uppercase text-xs tracking-widest">FREE</span>
                  </div>
                  <div className="border-2 border-pixi-pink-100 p-8 rounded-[2rem] flex justify-between items-center cursor-not-allowed opacity-50 grayscale">
                    <div className="flex items-center gap-6">
                      <div className="w-6 h-6 rounded-full border-2 border-slate-300"></div>
                      <div>
                        <p className="font-bold text-slate-900">Express Priority</p>
                        <p className="text-sm text-slate-500">2-3 Business Days</p>
                      </div>
                    </div>
                    <span className="font-bold text-xs">₹199</span>
                  </div>
                </div>
              </div>
            )}

            {checkoutStep === 3 && (
              <div className="space-y-8 animate-fade-in">
                <h3 className="text-2xl font-serif text-slate-800">3. Secure Payment</h3>
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-white p-10 rounded-[2.5rem] border-2 border-rose-gold shadow-xl flex items-center justify-between transition-all hover:scale-[1.02]">
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-pixi-pink-50 rounded-2xl text-rose-gold">
                        <CreditCard className="w-8 h-8" />
                      </div>
                      <div>
                        <p className="font-bold text-lg text-slate-900">Pay via Secure Gateway</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">UPI • Card • Netbanking</p>
                      </div>
                    </div>
                    <div className="bg-rose-gold p-1 rounded-full text-white">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-12 flex gap-4">
              {checkoutStep > 1 && (
                <button type="button" onClick={() => setCheckoutStep(checkoutStep - 1)} className="px-10 border-2 border-pixi-pink-100 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-pixi-pink-50 transition-all active:scale-95">Go Back</button>
              )}
              <button 
                type="submit"
                className="flex-grow bg-rose-gold text-white py-6 rounded-full font-bold uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-rose-gold/90 transition-all active:scale-95"
              >
                {checkoutStep === 3 ? `Pay Total ₹${cartTotal}` : 'Continue Order'}
              </button>
            </div>
          </form>
        </div>

        {/* Sticky Summary Card */}
        <div className="lg:sticky lg:top-32 bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-pixi-pink-50 order-1 lg:order-2 space-y-10">
          <h3 className="text-3xl font-serif text-slate-900">Order Summary</h3>
          <div className="space-y-8 max-h-[450px] overflow-y-auto pr-4 custom-scrollbar">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start animate-fade-in">
                <div className="flex gap-6">
                   <div className="w-20 h-28 bg-pixi-pink-50 rounded-2xl overflow-hidden shadow-sm flex-shrink-0 ring-1 ring-pixi-pink-100">
                      <img src={item.product.images[0]} className="w-full h-full object-cover" />
                   </div>
                   <div className="space-y-2">
                     <p className="font-serif text-xl leading-tight text-slate-800">{item.product.name}</p>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                       {item.selectedShape} • {item.selectedLength} • Size {item.selectedSize}
                     </p>
                     <p className="text-[10px] text-rose-gold font-bold uppercase">Qty: {item.quantity}</p>
                   </div>
                </div>
                <span className="font-bold text-slate-900">₹{item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t-2 border-pixi-pink-50 space-y-5">
            <div className="flex justify-between text-base">
              <span className="text-slate-500 font-light">Subtotal</span>
              <span className="font-bold text-slate-900">₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-base">
              <span className="text-slate-500 font-light">Shipping</span>
              <span className="text-rose-gold font-bold uppercase tracking-widest text-xs">FREE</span>
            </div>
            <div className="flex justify-between text-3xl font-serif pt-6 text-slate-900 border-t border-pixi-pink-50">
              <span>Grand Total</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case Page.Home: return renderHome();
      case Page.Shop: return renderShop();
      case Page.Product: return renderProduct();
      case Page.CustomBuilder: return renderCustomBuilder();
      case Page.Checkout: return renderCheckout();
      case Page.Gallery: return renderGallery();
      case Page.About: return (
        <div className="max-w-5xl mx-auto px-4 py-24 text-center space-y-16 animate-fade-in">
          <div className="space-y-4">
            <span className="text-rose-gold font-bold uppercase tracking-[0.4em] text-[10px]">Behind the Magic</span>
            <h1 className="text-5xl md:text-7xl font-serif text-slate-900 leading-tight">The Pixi Story</h1>
          </div>
          <div className="aspect-video rounded-[4rem] overflow-hidden shadow-2xl ring-8 ring-white">
             <img src="https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Artisan Workspace" />
          </div>
          <div className="space-y-12 text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto font-light">
            <p>The Pixi Dust was born out of a love for artisan nail art and the belief that luxury should be accessible and effortless. We saw that salon visits could be time-consuming and expensive, so we set out to create high-end, reusable press-ons that look and feel just like pro extensions.</p>
            <p className="italic font-accent text-4xl text-rose-gold">"Hand-painted, custom-fitted, and delivered with a sprinkling of pixie dust."</p>
            <p>Every set is individually crafted in our Mumbai studio, using the highest quality gel materials. From our best-selling 'Ethereal' collection to our fully bespoke custom designs, we ensure every 'Pixi' set is a wearable masterpiece.</p>
          </div>
        </div>
      );
      case Page.Contact: return (
        <div className="max-w-7xl mx-auto px-4 py-24 animate-fade-in">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <div className="space-y-10">
                <div className="space-y-4">
                  <span className="text-rose-gold font-bold uppercase tracking-[0.4em] text-[10px]">Support & Concierge</span>
                  <h1 className="text-5xl md:text-7xl font-serif text-slate-900 leading-tight">Let's Chat</h1>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed font-light">Need help with sizing? Want to discuss a custom design? Our concierge team is here to help you achieve your dream look.</p>
                <div className="space-y-8 pt-4">
                  <div className="flex items-center gap-8 group cursor-pointer">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white shadow-xl flex items-center justify-center text-rose-gold group-hover:bg-rose-gold group-hover:text-white transition-all transform group-hover:scale-110"><MessageCircle className="w-8 h-8" /></div>
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">WhatsApp Us</h4>
                      <p className="text-2xl font-serif text-slate-800 tracking-tight">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 group cursor-pointer">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-white shadow-xl flex items-center justify-center text-rose-gold group-hover:bg-rose-gold group-hover:text-white transition-all transform group-hover:scale-110"><Send className="w-8 h-8" /></div>
                    <div>
                      <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">Email Concierge</h4>
                      <p className="text-2xl font-serif text-slate-800 tracking-tight">hello@thepixidust.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-pixi-pink-50 space-y-10">
                <h3 className="text-3xl font-serif text-slate-900">Send us a Note</h3>
                <div className="space-y-6">
                  <input placeholder="Your Beautiful Name" className="checkout-input" />
                  <input placeholder="Email Address" className="checkout-input" />
                  <textarea placeholder="Tell us your nail dreams..." rows={4} className="checkout-input resize-none" />
                  <button onClick={() => alert("Your message has been whisked away! We'll reply shortly.")} className="w-full bg-rose-gold text-white py-6 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl hover:-translate-y-1 transition-all active:scale-95">Send Message</button>
                </div>
              </div>
           </div>
        </div>
      );
      default: return renderHome();
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      setCurrentPage={navigateTo} 
      cart={cart}
      openCart={() => setIsCartOpen(true)}
    >
      <div className="animate-fade-in">
        {renderCurrentPage()}
      </div>

      <Assistant />

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col slide-in-right">
            <div className="p-10 flex items-center justify-between border-b border-pixi-pink-50">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-pixi-pink-50 rounded-2xl text-rose-gold">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-3xl text-slate-900">Your Bag</h2>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-3 hover:rotate-90 transition-transform text-slate-400 hover:text-rose-gold"><XCircle className="w-8 h-8" /></button>
            </div>

            <div className="flex-grow overflow-y-auto p-10 space-y-10 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                  <div className="bg-pixi-pink-50 p-12 rounded-full shadow-inner animate-pulse">
                    <ShoppingBag className="w-16 h-16 text-pixi-pink-200" />
                  </div>
                  <div className="space-y-3">
                    <p className="font-serif text-2xl text-slate-800">Your bag is empty</p>
                    <p className="text-slate-400 text-sm font-light">Looks like you haven't added any magic yet!</p>
                  </div>
                  <button onClick={() => { setIsCartOpen(false); navigateTo(Page.Shop); }} className="text-rose-gold font-bold uppercase tracking-[0.2em] text-[10px] border-b-2 border-rose-gold pb-1 hover:opacity-70 transition-all">Start Shopping</button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex gap-8 group animate-fade-in relative">
                    <div className="w-24 h-32 bg-pixi-pink-50 rounded-2xl overflow-hidden flex-shrink-0 relative ring-1 ring-pixi-pink-100 shadow-sm">
                       <img src={item.product.images[0]} className="w-full h-full object-cover" alt={item.product.name} />
                       <button 
                        onClick={() => removeFromCart(idx)}
                        className="absolute top-2 right-2 bg-white/95 p-2 rounded-full text-red-400 opacity-0 group-hover:opacity-100 transition-opacity shadow-md active:scale-90"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                    <div className="flex-grow space-y-3 pt-2">
                      <h4 className="font-serif text-xl leading-tight text-slate-800">{item.product.name}</h4>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.2em]">
                        {item.selectedShape} • {item.selectedLength} • Size {item.selectedSize}
                      </p>
                      <div className="flex items-center justify-between pt-6">
                        <div className="flex items-center border-2 border-pixi-pink-100 rounded-full p-1 bg-white">
                          <button onClick={() => updateQuantity(idx, -1)} className="p-2 hover:text-rose-gold transition-colors"><Minus className="w-3 h-3" /></button>
                          <span className="w-10 text-center text-sm font-bold text-slate-800">{item.quantity}</span>
                          <button onClick={() => updateQuantity(idx, 1)} className="p-2 hover:text-rose-gold transition-colors"><Plus className="w-3 h-3" /></button>
                        </div>
                        <span className="font-bold text-xl text-slate-900">₹{item.product.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-10 border-t border-pixi-pink-50 space-y-8 bg-white shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-light text-lg">Subtotal</span>
                  <span className="font-serif text-3xl text-slate-900">₹{cartTotal}</span>
                </div>
                <button 
                  onClick={() => { setIsCartOpen(false); setCheckoutStep(1); navigateTo(Page.Checkout); }}
                  className="w-full bg-rose-gold text-white py-7 rounded-full font-bold uppercase tracking-[0.3em] text-xs shadow-2xl hover:translate-y-[-4px] transition-all active:scale-95"
                >
                  Checkout Now
                </button>
                <p className="text-center text-[10px] text-slate-300 font-bold uppercase tracking-[0.2em]">Free Priority Shipping Applied ✨</p>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .checkout-input {
          width: 100%;
          background: #fffafa;
          border: 2px solid #ffeef2;
          border-radius: 1.5rem;
          padding: 1.25rem 1.75rem;
          font-size: 0.95rem;
          outline: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .checkout-input:focus {
          background: white;
          border-color: #B76E79;
          box-shadow: 0 10px 25px -5px rgba(183, 110, 121, 0.15);
        }
        
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #ffeef2; border-radius: 10px; }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .slide-in-right { animation: slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </Layout>
  );
};

export default App;
