
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[#cdad7d] font-bold text-sm uppercase tracking-[0.2em] mb-4 block">هويتنا</span>
          <h1 className="text-5xl font-bold serif mb-8">حكاية "سبحتي"</h1>
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              بدأت رحلة "سبحتي" من شغف عميق بالتراث الإسلامي والتقدير العالي للصناعة اليدوية المتقنة. كنا نبحث عن التميز في قطعة بسيطة ولكنها تحمل معاني عظيمة.
            </p>
            <p>
              نحن نؤمن أن السبحة ليست مجرد أداة للذكر، بل هي قطعة فنية تعكس شخصية حاملها وتراثه. لذا حرصنا على انتقاء أندر الخامات وأفضل الحرفيين لنقدم لكم تجربة لا تُنسى.
            </p>
            <p>
              قيمنا ترتكز على الصدق في المصدر، والإتقان في التنفيذ، والرقي في التعامل. كل سبحة نبيعها تحمل ضمان الجودة والتميز.
            </p>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/about-rosary/800/1000" 
            alt="Handcrafting Rosary" 
            className="rounded-[3rem] shadow-3xl border-2 border-[#cdad7d]/20"
          />
          <div className="absolute -z-10 top-10 -right-10 w-full h-full border border-[#cdad7d] rounded-[3rem] opacity-30" />
        </div>
      </div>
    </div>
  );
};

export default About;
