import { Truck, Factory, Package, Warehouse } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: Truck,
      title: 'النقل البري',
      description: 'خدمات نقل بري متكاملة تغطي جميع أنحاء المنطقة بأعلى معايير السلامة والكفاءة'
    },
    {
      icon: Factory,
      title: 'الخدمات اللوجستية الصناعية',
      description: 'حلول لوجستية متخصصة للقطاع الصناعي مع إدارة سلاسل التوريد المتقدمة'
    },
    {
      icon: Package,
      title: 'التحميل والتنزيل',
      description: 'خدمات تحميل وتنزيل احترافية بمعدات حديثة وفريق عمل مدرب ومؤهل'
    },
    {
      icon: Warehouse,
      title: 'إدارة التخزين',
      description: 'مستودعات حديثة ومجهزة بأنظمة إدارة متطورة لضمان سلامة البضائع'
    }
  ];

  return (
    <section id="services" className="py-20 px-6 bg-[#111111]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
          خدماتنا
        </h2>
        <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: 'Cairo, sans-serif' }}>
          نقدم مجموعة شاملة من الحلول اللوجستية المتكاملة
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
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700 }}>
                {service.title}
              </h3>
              <p className="text-lg text-white/80 leading-relaxed" style={{ fontFamily: 'Cairo, sans-serif' }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}