
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group bg-[#112240] rounded-2xl overflow-hidden border border-[#1e293b] hover:border-[#cdad7d]/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute top-4 right-4 bg-[#0a192f]/80 backdrop-blur-sm text-[#cdad7d] text-xs font-bold px-3 py-1 rounded-full">
          {product.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold serif mb-2 text-white group-hover:text-[#cdad7d] transition-colors">{product.name}</h3>
        <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[#cdad7d] font-bold text-lg">{product.price} ج.م</span>
          <button className="bg-[#0a192f] hover:bg-[#cdad7d] hover:text-[#0a192f] text-white border border-[#cdad7d] px-4 py-2 rounded-lg text-sm font-bold transition-all">
            تفاصيل القطعة
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
