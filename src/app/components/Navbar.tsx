import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'الرئيسية', id: 'hero' },
    { name: 'من نحن', id: 'about' },
    { name: 'الخدمات', id: 'services' },
    { name: 'مميزاتنا', id: 'features' },
    { name: 'الدول', id: 'countries' },
    { name: 'عملاؤنا', id: 'clients' },
    { name: 'المعرض', id: 'gallery' },
    { name: 'المؤسس', id: 'founder' },
    { name: 'تواصل معنا', id: 'contact' }
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-[#111111]/95 backdrop-blur-sm border-b border-white/10 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img
                src="/src/imports/Screenshot_2026-05-13_194528.png"
                alt="مجموعة شركات رائد أبو سنبل"
                className="h-12 w-auto object-contain cursor-pointer"
                onClick={() => scrollToSection('hero')}
              />
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#E10600] hover:bg-[#c00500] transition-colors"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 bottom-0 z-40 w-80 bg-[#111111] border-r border-white/10 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-8">
          <div className="mb-8 text-center">
            <img
              src="/src/imports/Screenshot_2026-05-13_194528.png"
              alt="مجموعة شركات رائد أبو سنبل"
              className="h-16 w-auto object-contain mx-auto mb-4"
            />
            <p className="text-[#E10600] text-lg" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>
              فاهمين طريقك وطريقتك
            </p>
          </div>

          <div className="space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.id)}
                className="w-full text-right px-6 py-4 text-xl text-white hover:bg-[#E10600]/20 hover:text-[#E10600] rounded-xl transition-all duration-300 border border-transparent hover:border-[#E10600]/30"
                style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}