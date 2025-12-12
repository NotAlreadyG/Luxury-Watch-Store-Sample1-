import React from 'react';
import { Product } from '../types';
import { Plus, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onClick }) => {
  return (
    <div className="group relative bg-white cursor-pointer flex flex-col h-full" onClick={() => onClick(product)}>
      {/* Image Container */}
      <div className="aspect-[4/5] w-full overflow-hidden bg-gray-100 relative mb-5">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Actions */}
        <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <button className="bg-white/90 backdrop-blur p-2 rounded-full hover:bg-brand-accent hover:text-white transition-colors">
              <Heart size={18} />
           </button>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="absolute bottom-0 left-0 right-0 bg-brand-accent text-white p-4 font-medium uppercase tracking-wider text-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 hover:bg-gray-900"
        >
          Add to Collection
        </button>
      </div>

      {/* Info Section */}
      <div className="flex flex-col flex-grow items-center text-center px-2">
        <span className="text-[10px] font-bold tracking-[0.2em] text-brand-accent uppercase mb-2">
          {product.category}
        </span>
        <h3 className="text-xl font-serif font-medium text-gray-900 mb-2 group-hover:text-brand-accent transition-colors">
          {product.name}
        </h3>
        <div className="mt-auto pt-2 border-t border-gray-100 w-full max-w-[50px] group-hover:w-full group-hover:border-brand-accent/30 transition-all duration-500"></div>
        <p className="mt-3 text-lg font-medium text-gray-900">
          ${product.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
};