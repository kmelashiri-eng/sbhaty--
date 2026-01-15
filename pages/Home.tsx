
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-96 h-96 bg-[#cdad7d] rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#0a192f] border border-[#cdad7d] rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white serif tracking-wide">
            فخامة تلامس الروح
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
            اكتشف مجموعة فريدة من السبَح المختارة بعناية، حيث يلتقي التراث الأصيل بالتصميم العصري الفاخر.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="px-10 py-4 bg-[#cdad7d] text-[#0a192f] rounded-full font-bold text-lg hover:bg-[#b89b6e] transition-all transform hover:scale-105 shadow-xl"
            >
              تصفح المنتجات
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-[#112240]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-2xl bg-[#0a192f] border border-[#1e293b] hover:border-[#cdad7d] transition-colors group">
              <div className="w-16 h-16 bg-[#112240] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#cdad7d] transition-colors">
                <svg className="w-8 h-8 text-[#cdad7d] group-hover:text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 serif">جودة استثنائية</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                نستخدم أفضل المواد الطبيعية من الكهرمان والأحجار الكريمة لضمان بقاء سبحتك للأجيال.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-[#0a192f] border border-[#1e293b] hover:border-[#cdad7d] transition-colors group">
              <div className="w-16 h-16 bg-[#112240] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#cdad7d] transition-colors">
                <svg className="w-8 h-8 text-[#cdad7d] group-hover:text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 serif">عمل يدوي متقن</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                كل خرزة تُصقل بعناية فائقة وتُنظم بأيدي أمهر الحرفيين المهتمين بأدق التفاصيل.
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-[#0a192f] border border-[#1e293b] hover:border-[#cdad7d] transition-colors group">
              <div className="w-16 h-16 bg-[#112240] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#cdad7d] transition-colors">
                <svg className="w-8 h-8 text-[#cdad7d] group-hover:text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4 serif">ثقة وأمان</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                نضمن لك تجربة تسوق آمنة ومنتجات أصلية 100% مع شهادة جودة لكل قطعة مختارة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/rosary1/800/1000" 
                  alt="Sabhatee Craft" 
                  className="rounded-3xl shadow-2xl relative z-10 border-4 border-[#1e293b]" 
                />
                <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#cdad7d] rounded-3xl -z-10" />
              </div>
            </div>
            <div className="md:w-1/2">
              <span className="text-[#cdad7d] font-bold text-sm uppercase tracking-widest mb-4 block">فلسفتنا</span>
              <h2 className="text-4xl font-bold mb-8 serif">أكثر من مجرد سبحة</h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                في "سبحتي"، نؤمن أن السبحة هي رفيقة الذاكر، ورمز للهدوء والسكينة. لذا لا نكتفي بجمال المظهر، بل نركز على راحة الملمس وتناغم الألوان.
              </p>
              <p className="text-slate-300 mb-10 leading-relaxed">
                كل قطعة ننتجها تحكي قصة من الصبر والإتقان، مستوحاة من عراقة التاريخ الإسلامي وجماليات الفن العربي الأصيل.
              </p>
              <Link to="/about" className="text-[#cdad7d] font-bold border-b border-[#cdad7d] pb-1 hover:text-white hover:border-white transition-colors">
                اكتشف المزيد عن قصتنا
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
