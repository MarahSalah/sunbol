import { Quote } from 'lucide-react';

export function FounderSection() {
  return (
    <section className="py-20 px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-16 text-center" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
          المؤسس
        </h2>

        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row-reverse items-center md:items-start gap-8">
            <div className="flex-shrink-0">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-[#E10600]/20 to-[#c00500]/10 rounded-2xl overflow-hidden border-4 border-[#E10600]/30 shadow-xl shadow-[#E10600]/30">
                <img
                  src="/src/imports/Gemini_Generated_Image_an4e45an4e45an4e.png"
                  alt="رائد عبد الفتاح أبو سنبل"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex-1 text-center md:text-right">
              <h3 className="text-3xl md:text-4xl mb-2" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
                رائد عبد الفتاح أبو سنبل
              </h3>
              <p className="text-xl md:text-2xl text-[#E10600] mb-8" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>
                المؤسس والرئيس التنفيذي
              </p>

              <div className="relative">
                <Quote className="w-12 h-12 text-[#E10600]/30 absolute -top-4 -right-2" />
                <p className="text-xl md:text-2xl leading-relaxed text-white/90 pt-8" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 400 }}>
                  نعمل وفق استراتيجية نقل متكاملة تضمن أعلى درجات الأمان والدقة والالتزام، لنمنح عملاءنا الثقة والطمأنينة في كل شحنة نقوم بنقلها.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}