import { Shield, Lock, Eye, TrendingUp, Clock, Users, MapPin } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'تأمين شامل على جميع الطرق',
      description: 'كل بضائعنا تخضع لتأمين شامل على جميع الطرق لجميع الشركات'
    },
    {
      icon: Lock,
      title: 'من الباب إلى الباب',
      description: 'البضائع مأمنة من الباب الى الباب'
    },
    {
      icon: Eye,
      title: 'الشفافية بالتعامل',
      description: 'نوفر لعملائنا متابعة واضحة لشحناتهم وتفاصيل دقيقة عن جميع مراحل النقل'
    },
    {
      icon: TrendingUp,
      title: 'تقييم الأداء',
      description: 'نقيّم أداءنا بشكل مستمر لتحسين جودة الخدمة وتطوير معايير العمل'
    },
    {
      icon: Clock,
      title: 'دقة المواعيد',
      description: 'نلتزم بجداول التسليم المحددة ونضمن وصول البضائع في الوقت المتفق عليه'
    },
    {
      icon: Users,
      title: 'العلاقات العامة',
      description: 'نبني شراكات طويلة الأمد مع عملائنا قائمة على الثقة والاحترام المتبادل'
    },
    {
      icon: MapPin,
      title: 'التوسع والانتشار',
      description: 'نمتلك شبكة واسعة من الخدمات اللوجستية تغطي أهم الأسواق الإقليمية'
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E10600]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#E10600]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl mb-6 text-white relative inline-block" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 900 }}>
            مميزاتنا
            <div className="absolute -bottom-3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E10600] to-transparent"></div>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#E10600]/10 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>

              <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border-2 border-[#E10600]/30 rounded-3xl p-8 hover:border-[#E10600] transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#E10600]/5 rounded-full blur-2xl"></div>

                <div className="relative flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#E10600] to-[#c00500] rounded-2xl flex items-center justify-center shadow-lg shadow-[#E10600]/50 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <feature.icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl mb-3 text-white group-hover:text-[#E10600] transition-colors" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
                      {feature.title}
                    </h3>
                    <p className="text-lg md:text-xl text-white/80 leading-relaxed" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 400 }}>
                      {feature.description}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#E10600]/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}