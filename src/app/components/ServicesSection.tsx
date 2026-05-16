import { Truck, Factory, Package, Warehouse } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ServicesSection() {
  const { language, t } = useLanguage();

  const services = [
    {
      icon: Truck,
      title: t('landTransport'),
      description: t('landTransportDesc')
    },
    {
      icon: Factory,
      title: t('industrialLogistics'),
      description: t('industrialLogisticsDesc')
    },
    {
      icon: Package,
      title: t('loadingUnloading'),
      description: t('loadingUnloadingDesc')
    },
    {
      icon: Warehouse,
      title: t('storageManagement'),
      description: t('storageManagementDesc')
    }
  ];

  return (
    <section id="services" className="py-20 px-6 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
          {t('servicesTitle')}
        </h2>
        <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
          {t('servicesSubtitle')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-[#E10600]/50 group"
            >
              <div className="w-16 h-16 bg-[#E10600]/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#E10600]/30 transition-colors">
                <service.icon className="w-8 h-8 text-[#E10600]" />
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 700 }}>
                {service.title}
              </h3>
              <p className="text-lg text-white/80 leading-relaxed" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}