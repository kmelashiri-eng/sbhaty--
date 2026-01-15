
import React, { useState } from 'react';
import { Product } from '../types';

interface AdminDashboardProps {
  products: Product[];
  onAdd: (product: Product) => void;
  onUpdate: (product: Product) => void;
  onDelete: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, onAdd, onUpdate, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    category: ''
  });

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        imageUrl: product.imageUrl,
        category: product.category
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', description: '', price: '', imageUrl: '', category: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: editingProduct ? editingProduct.id : Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      imageUrl: formData.imageUrl || 'https://picsum.photos/seed/rosary/400/500',
      category: formData.category
    };

    if (editingProduct) {
      onUpdate(product);
    } else {
      onAdd(product);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold serif mb-2">إدارة المنتجات</h1>
          <p className="text-slate-400">إضافة وتعديل وحذف السبَح من المتجر.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-[#cdad7d] text-[#0a192f] px-8 py-3 rounded-xl font-bold text-lg hover:bg-[#b89b6e] transition-all flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          إضافة منتج جديد
        </button>
      </div>

      <div className="bg-[#112240] rounded-3xl border border-[#1e293b] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#0a192f]/50 border-b border-[#1e293b]">
                <th className="px-6 py-5 text-sm font-bold text-slate-300 uppercase">الصورة</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-300 uppercase">اسم المنتج</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-300 uppercase">التصنيف</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-300 uppercase">السعر (ج.م)</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-300 uppercase text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e293b]">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500 italic">
                    لا توجد منتجات حالياً. ابدأ بإضافة أول منتج.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-[#1e293b]/30 transition-colors">
                    <td className="px-6 py-4">
                      <img src={p.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover border border-[#1e293b]" />
                    </td>
                    <td className="px-6 py-4 font-bold text-white">{p.name}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{p.category}</td>
                    <td className="px-6 py-4 text-[#cdad7d] font-bold">{p.price} ج.م</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-3">
                        <button 
                          onClick={() => handleOpenModal(p)}
                          className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
                          title="تعديل"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => onDelete(p.id)}
                          className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                          title="حذف"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0a192f]/90 backdrop-blur-sm">
          <div className="bg-[#112240] w-full max-w-2xl rounded-3xl border border-[#1e293b] shadow-3xl overflow-hidden">
            <div className="px-8 py-6 border-b border-[#1e293b] flex justify-between items-center">
              <h2 className="text-2xl font-bold serif text-[#cdad7d]">
                {editingProduct ? 'تعديل منتج' : 'إضافة منتج جديد'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">اسم السبحة</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">التصنيف</label>
                  <input 
                    type="text" 
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none" 
                    placeholder="مثل: كهرمان، خشب، يسر..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">السعر (ج.م)</label>
                  <input 
                    type="number" 
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">رابط صورة المنتج</label>
                  <input 
                    type="url" 
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                    className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none" 
                    placeholder="https://..."
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">الوصف</label>
                <textarea 
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none h-32 resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-[#cdad7d] text-[#0a192f] rounded-xl font-bold hover:bg-[#b89b6e] transition-colors"
                >
                  {editingProduct ? 'حفظ التعديلات' : 'إضافة المنتج'}
                </button>
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-[#1e293b] text-white rounded-xl font-bold hover:bg-slate-700 transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
