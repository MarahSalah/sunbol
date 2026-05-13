export function ClientsSection() {
  const featuredClients = [
    {
      name: 'أدنوك',
      logo: '/src/imports/3bf3696e-d46b-46b8-81cd-6db27caed094.png'
    },
    {
      name: 'شركة الخليج للتأمين',
      logo: '/src/imports/bf778c5b-056a-4475-a8f7-e26dd9e94bb1.png'
    }
  ];

  const clients = [
    'شركة جنى للتعدين',
    'شركة رفيق البرغلي وشركاه',
    'شركة كيبار الصناعية',
    'شركة العربية لصناعة كربونات الكالسيوم',
    'شركة سماء الراضي',
    'شركة النظام الجيد للاستيراد والتصدير',
    'شركة العبيكان لصناعة الزجاج',
    'شركة كيمياء ينبع للصناعة',
    'شركة زمزم الصناعة الزيوت',
    'شركة البوتاس العربية',
    'شركة مجموعه التيسير للكيماويات والاسمدة للصناعة',
    'مصنع ينبع للكيماويات المتخصصة',
    'شركة جرين فالي للأسمدة',
    'شركة الصفوة للادوات الصحية',
    'شركة الشرق الأوسط للتنمية الاقليمية',
    'مصنع شركة الاقمشة الصناعية غير المنسوجة',
    'شركة مصنع اكياس الورق الاردنية',
    'شركة مجمع المناصير الصناعي',
    'شركة الخليج لمنتجات الكربونات',
    'شركة انهار المجد للتسويق',
    'شركة النبتة الخضراء لصناعة الاسمدة والكيماويات',
    'شركة درة التنمية المتقدمة',
    'شركة ديل الصناعية',
    'شركة الريادية العصرية للاستيراد والتصدير',
    'شركة الكربونات السعودية',
    'شركة كالسيوم لاستشارات المصانع',
    'شركة منتجات صناعة الاسمنت',
    'شركة تواصل للتوزيع والتوريد',
    'شركة اسمنت العربية',
    'وزارة الطاقة والثروة المعدنية',
    'مؤسسة عامر محمد الدوسري للنقليات',
    'شركة حسين عطيه واولاده',
    'شركة ريادة للتوريدات الصناعية',
    'الشركة التطبيقية للصناعات البلاستيكية',
    'شركة ارجاز',
    'شركة وتد الخليجية',
    'مؤسسة كاد الكيمياء للتجارة',
    'المصنع الوطني لانتاج العبوات الزجاجية',
    'الشركة الوطنية للكربونات',
    'شركة الحرمين للهياكل المعدنية',
    'شركة الفيحاء للمواد الهندسية',
    'شركة ارض الثمار لتجارة المستلزمات الزراعية والاسمدة',
    'شركة بنك الالوان',
    'شركة فالنسيا للصناعات الغذائية',
    'شركة أسد الحديد',
    'شركة خط الحلويات للاستيراد والتصدير'
  ];

  return (
    <section className="py-20 px-6 bg-black/90">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
          أبرز عملاؤنا
        </h2>
        <p className="text-xl text-white/70 text-center mb-16 max-w-3xl mx-auto" style={{ fontFamily: 'Cairo, sans-serif' }}>
          نفخر بثقة شركائنا وعملائنا في مختلف القطاعات الصناعية واللوجستية
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredClients.map((client, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-10 flex items-center justify-center hover:bg-white/15 transition-all duration-300 hover:border-[#E10600]/50 hover:scale-105"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="w-full h-auto max-h-24 object-contain"
                style={{ mixBlendMode: 'lighten' }}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:border-[#E10600]/30"
            >
              <p className="text-lg text-white/90" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 500 }}>
                {client}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}