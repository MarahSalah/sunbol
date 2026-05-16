import { ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export function HeroSection() {
  const { language, t } = useLanguage();

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1775756789951-3f2ef4307258?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Logistics Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90"></div>
      </div>

      <div className="relative z-10 text-center px-6 py-20 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl mb-6 leading-tight" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
          {t('heroTitle')}
        </h1>

        <h2 className="text-2xl md:text-3xl mb-4 text-white/90" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 600 }}>
          {t('heroSubtitle')}
        </h2>

        <p className="text-xl md:text-2xl mb-12 text-[#E10600]" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 500 }}>
          {t('slogan')}
        </p>

        <button
          onClick={scrollToServices}
          className="bg-[#E10600] hover:bg-[#c00500] text-white px-10 py-4 rounded-xl text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-[#E10600]/30"
          style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 600 }}
        >
          {t('discoverServices')}
        </button>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </div>
    </section>
  );
}