import { useLanguage } from '../context/LanguageContext';

export function CountriesSection() {
  const { language, t } = useLanguage();

  const countries = [
    { name: t('jordan'), code: 'JO' },
    { name: t('egypt'), code: 'EG' },
    { name: t('syria'), code: 'SY' },
    { name: t('lebanon'), code: 'LB' },
    { name: t('palestine'), code: 'PS' },
    { name: t('gulfCountries'), code: 'GCC' }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#111111] to-black/90">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
          {t('countriesTitle')}
        </h2>
        <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
          {t('countriesSubtitle')}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {countries.map((country, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-[#E10600]/50"
            >
              <h3 className="text-2xl text-white mb-2" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 700 }}>
                {country.name}
              </h3>
              <div className="text-4xl font-bold text-[#E10600]" style={{ fontFamily: 'Arial, sans-serif' }}>
                {country.code}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}