import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { language, t } = useLanguage();

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-black/90 to-[#111111]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-8 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
          {t('aboutTitle')}
        </h2>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
          <p className="text-xl md:text-2xl leading-relaxed text-white/90 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 400 }}>
            {t('aboutText')}
          </p>
        </div>
      </div>
    </section>
  );
}