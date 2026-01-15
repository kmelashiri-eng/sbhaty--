
import React, { useState } from 'react';
import { BEAD_COUNTS } from '../constants';

const CustomOrder: React.FC = () => {
  const [material, setMaterial] = useState('');
  const [count, setCount] = useState(BEAD_COUNTS[0]);
  const [threadColor, setThreadColor] = useState('أسود');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!material.trim()) {
      alert('يرجى كتابة نوع الخامة المطلوب');
      return;
    }
    setSubmitted(true);
    // Logic to send data would go here
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center p-12 bg-[#112240] rounded-3xl border border-[#cdad7d]/30 max-w-md w-full shadow-2xl">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold serif mb-4">تم استلام طلبك!</h2>
          <p className="text-slate-400 mb-10">شكرًا لاختيارك سبحتي. سيقوم فريقنا بمراجعة تفاصيل طلبك المخصص والتواصل معك عبر البريد الإلكتروني قريباً.</p>
          <button 
            onClick={() => {
              setSubmitted(false);
              setMaterial('');
              setNotes('');
            }}
            className="w-full bg-[#cdad7d] text-[#0a192f] py-4 rounded-xl font-bold hover:bg-[#b89b6e] transition-colors"
          >
            طلب تصميم آخر
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold serif mb-4">صمم سبحتك الخاصة</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          امنح نفسك قطعة فريدة مصممة حسب تفضيلاتك الشخصية. اكتب نوع الخامة، واختر الأعداد والتفاصيل التي تعكس شخصيتك.
        </p>
      </div>

      <div className="bg-[#112240] rounded-3xl p-8 md:p-12 shadow-2xl border border-[#1e293b]">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Controls */}
          <div className="space-y-10">
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-4 tracking-wide">نوع الخامة</label>
              <input 
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="مثلاً: كهرمان طبيعي، خشب صندل، يسر..."
                required
                className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:outline-none focus:border-[#cdad7d] transition-colors placeholder:text-slate-600"
              />
              <p className="text-xs text-slate-500 mt-2">يرجى كتابة نوع الحجر أو الخشب الذي ترغب به في سبحتك.</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-300 mb-4 tracking-wide">عدد الخرز</label>
              <div className="flex gap-4">
                {BEAD_COUNTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCount(c)}
                    className={`flex-1 py-4 rounded-xl font-bold transition-all border ${
                      count === c 
                      ? 'bg-[#cdad7d] text-[#0a192f] border-[#cdad7d]' 
                      : 'bg-[#0a192f] text-slate-400 border-[#1e293b] hover:border-slate-500'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-300 mb-4 tracking-wide">لون الخيط (الشاهد)</label>
              <select 
                value={threadColor}
                onChange={(e) => setThreadColor(e.target.value)}
                className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:outline-none focus:border-[#cdad7d] transition-colors"
              >
                <option value="أسود">أسود</option>
                <option value="بني">بني</option>
                <option value="ذهبي">ذهبي</option>
                <option value="أزرق ملكي">أزرق ملكي</option>
                <option value="أبيض">أبيض</option>
              </select>
            </div>
          </div>

          {/* Visualization & Summary */}
          <div className="flex flex-col justify-between">
            <div className="bg-[#0a192f] rounded-2xl p-8 border border-[#1e293b] h-full mb-8">
              <h3 className="serif text-[#cdad7d] text-2xl mb-6">ملخص تصميمك</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-[#1e293b] pb-4">
                  <span className="text-slate-500">الخامة المطلوبة:</span>
                  <span className="text-white font-bold">{material || 'لم يتم التحديد بعد'}</span>
                </div>
                <div className="flex justify-between border-b border-[#1e293b] pb-4">
                  <span className="text-slate-500">عدد الخرز:</span>
                  <span className="text-white font-bold">{count} خرزة</span>
                </div>
                <div className="flex justify-between border-b border-[#1e293b] pb-4">
                  <span className="text-slate-500">لون الخيط:</span>
                  <span className="text-white font-bold">{threadColor}</span>
                </div>
              </div>

              <div className="mt-10">
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">ملاحظات إضافية</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثلاً: شكل الكركوشة، نقش معين على الشاهد..."
                  className="w-full bg-[#112240] border border-[#1e293b] rounded-xl p-4 text-sm text-white h-32 focus:outline-none focus:border-[#cdad7d] resize-none transition-colors"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#cdad7d] text-[#0a192f] py-5 rounded-2xl font-bold text-xl hover:bg-[#b89b6e] transition-all transform hover:scale-[1.02] shadow-2xl"
            >
              إرسال طلب التخصيص
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomOrder;
