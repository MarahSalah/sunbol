export function CountriesSection() {
  const countries = [
    { name: 'الأردن', code: 'JO' },
    { name: 'مصر', code: 'EG' },
    { name: 'سوريا', code: 'SY' },
    { name: 'لبنان', code: 'LB' },
    { name: 'فلسطين', code: 'PS' },
    { name: 'دول الخليج', code: 'GCC' }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#111111] to-black/90">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
          الدول التي نعمل بها
        </h2>
        <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: 'Cairo, sans-serif' }}>
          نغطي أهم الأسواق الإقليمية بخدماتنا اللوجستية
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {countries.map((country, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-[#E10600]/50"
            >
              <h3 className="text-2xl text-white mb-2" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700 }}>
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