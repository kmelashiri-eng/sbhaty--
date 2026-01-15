
import React from 'react';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

interface ProductsPageProps {
  products: Product[];
}

const ProductsPage: React.FC<ProductsPageProps> = ({ products }) => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold serif mb-4">مجموعتنا الفاخرة</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          استكشف تشكيلتنا الحصرية من السبَح اليدوية. كل قطعة تم اختيارها بعناية لترضي ذوقكم الرفيع.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-32 border-2 border-dashed border-[#1e293b] rounded-3xl bg-[#112240]/30">
          <svg className="w-16 h-16 text-slate-600 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h2 className="text-2xl font-bold mb-2 serif text-slate-300">المتجر حالياً لا يحتوي على منتجات</h2>
          <p className="text-slate-500">سيتم إضافة المنتجات قريباً من قبل فريق العمل.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
