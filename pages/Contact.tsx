
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
      <h1 className="text-5xl font-bold serif mb-6">يسعدنا تواصلكم</h1>
      <p className="text-slate-400 mb-16 text-lg">
        لديك استفسار أو ترغب في الحصول على استشارة خاصة حول أنواع السبَح؟ نحن هنا لمساعدتك.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-[#112240] p-10 rounded-3xl border border-[#1e293b]">
          <div className="w-12 h-12 bg-[#cdad7d]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-[#cdad7d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">الهاتف</h3>
          <p className="text-slate-400 text-sm">01113495605</p>
        </div>
        <div className="bg-[#112240] p-10 rounded-3xl border border-[#1e293b]">
          <div className="w-12 h-12 bg-[#cdad7d]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-[#cdad7d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">البريد الإلكتروني</h3>
          <p className="text-slate-400 text-sm">sbhatyeg@gmail.com</p>
        </div>
        <div className="bg-[#112240] p-10 rounded-3xl border border-[#1e293b]">
          <div className="w-12 h-12 bg-[#cdad7d]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-[#cdad7d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="font-bold mb-2">الموقع</h3>
          <p className="text-slate-400 text-sm">مصر، محافظة الفيوم</p>
        </div>
      </div>

      <div className="bg-[#112240] p-12 rounded-[2rem] border border-[#1e293b] text-right">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">الاسم الكامل</label>
              <input type="text" className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">البريد الإلكتروني</label>
              <input type="email" className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none transition-colors" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-2 uppercase">رسالتك</label>
            <textarea className="w-full bg-[#0a192f] border border-[#1e293b] rounded-xl p-4 text-white focus:border-[#cdad7d] outline-none transition-colors h-40 resize-none"></textarea>
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="w-full md:w-auto px-12 py-5 bg-[#cdad7d] text-[#0a192f] rounded-2xl font-bold text-lg hover:bg-[#b89b6e] transition-all">
              إرسال الرسالة
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
