import { Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function FounderSection() {
  const { language, t } = useLanguage();

  return (
    <section className="py-20 px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-16 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
          {t('founderTitle')}
        </h2>

        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
          <div className={`flex flex-col ${language === 'ar' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center md:items-start gap-8`}>
            <div className="flex-shrink-0">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-[#E10600]/20 to-[#c00500]/10 rounded-2xl overflow-hidden border-4 border-[#E10600]/30 shadow-xl shadow-[#E10600]/30">
                <img
                  src="/src/imports/Gemini_Generated_Image_an4e45an4e45an4e.png"
                  alt={t('founderName')}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className={`flex-1 text-center ${language === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
              <h3 className="text-3xl md:text-4xl mb-2" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
                {t('founderName')}
              </h3>
              <p className="text-xl md:text-2xl text-[#E10600] mb-8" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 600 }}>
                {t('founderPosition')}
              </p>

              <div className="relative">
                <Quote className={`w-12 h-12 text-[#E10600]/30 absolute -top-4 ${language === 'ar' ? '-right-2' : '-left-2'}`} />
                <p className="text-xl md:text-2xl leading-relaxed text-white/90 pt-8" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 400 }}>
                  {t('founderQuote')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}