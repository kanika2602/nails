
import React from 'react';
import { Product } from '../types';
import { ShoppingBag, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAddToCart }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
      {/* Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="bg-white/80 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full text-rose-gold">
          {product.category.replace('-', ' ')}
        </span>
      </div>

      {/* Image Container */}
      <div 
        className="aspect-[3/4] overflow-hidden cursor-pointer"
        onClick={() => onClick(product)}
      >
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button 
            onClick={(e) => { e.stopPropagation(); onClick(product); }}
            className="bg-white p-3 rounded-full hover:bg-rose-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="bg-white p-3 rounded-full hover:bg-rose-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-75"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="font-serif text-lg mb-1 group-hover:text-rose-gold transition-colors">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-slate-900 font-bold">₹{product.price}</span>
          <div className="flex gap-1">
            {product.colors.map(color => (
              <span key={color} className="text-[10px] text-slate-400">{color}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
