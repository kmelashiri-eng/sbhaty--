
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentUser, onLogout }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'المنتجات', path: '/products' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-[#0a192f] text-white">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#0a192f]/80 backdrop-blur-md border-b border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                <span className="serif text-[#cdad7d]">سبحتي</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-reverse space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-[#cdad7d] ${
                    isActive(link.path) ? 'text-[#cdad7d]' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {currentUser?.role === 'admin' ? (
                <div className="flex items-center space-x-reverse space-x-4">
                  <Link
                    to="/admin"
                    className="bg-[#cdad7d] text-[#0a192f] px-4 py-2 rounded-md text-sm font-bold hover:bg-[#b89b6e] transition-colors"
                  >
                    لوحة التحكم
                  </Link>
                  <button
                    onClick={onLogout}
                    className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
                  >
                    خروج
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-slate-400 hover:text-white transition-colors"
                  title="دخول المشرف"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-[#cdad7d] transition-colors"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#112240] border-b border-[#1e293b]">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-4 text-base font-medium ${
                    isActive(link.path) ? 'text-[#cdad7d] bg-[#1e293b]' : 'text-slate-300 hover:bg-[#1e293b]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {currentUser?.role === 'admin' && (
                <>
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-4 text-[#cdad7d] font-bold"
                  >
                    لوحة التحكم
                  </Link>
                  <button
                    onClick={() => { onLogout(); setIsMenuOpen(false); }}
                    className="block w-full text-right px-3 py-4 text-red-400 font-medium"
                  >
                    تسجيل الخروج
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#020c1b] py-12 border-t border-[#1e293b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-right">
            <div>
              <h3 className="serif text-2xl text-[#cdad7d] mb-4">سبحتي</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                متجر متخصص في توفير أرقى أنواع السبَح الطبيعية واليدوية. نجمع بين الفخامة والتراث لنقدم لك قطعة فريدة تليق بذائقتك.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/products" className="hover:text-[#cdad7d] transition-colors">تصفح المتجر</Link></li>
                <li><Link to="/about" className="hover:text-[#cdad7d] transition-colors">قصتنا</Link></li>
                <li><a href="https://www.facebook.com/profile.php?id=61571414081205" target="_blank" rel="noopener noreferrer" className="hover:text-[#cdad7d] transition-colors">تابعنا على فيسبوك</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
              <p className="text-slate-400 text-sm mb-2">جمهورية مصر العربية، الفيوم</p>
              <p className="text-slate-400 text-sm mb-2">01113495605</p>
              <p className="text-slate-400 text-sm mb-4">sbhatyeg@gmail.com</p>
              <div className="flex justify-center md:justify-start space-x-reverse space-x-4">
                <a href="https://www.facebook.com/profile.php?id=61571414081205" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#112240] flex items-center justify-center hover:bg-[#cdad7d] transition-colors cursor-pointer text-white">
                  <span className="text-xs font-bold">FB</span>
                </a>
                <div className="w-8 h-8 rounded-full bg-[#112240] flex items-center justify-center hover:bg-[#cdad7d] transition-colors cursor-pointer text-white">
                  <span className="text-xs">IG</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#112240] flex items-center justify-center hover:bg-[#cdad7d] transition-colors cursor-pointer text-white">
                  <span className="text-xs">WA</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#1e293b] text-center text-slate-500 text-xs">
            © {new Date().getFullYear()} سبحتي. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
