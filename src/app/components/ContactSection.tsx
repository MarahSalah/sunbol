import { Phone, MessageCircle, MapPin } from 'lucide-react';

export function ContactSection() {
  const contacts = [
    {
      icon: Phone,
      title: 'اتصال مباشر',
      action: 'tel:+962XXXXXXXXX',
      label: 'اتصل الآن'
    },
    {
      icon: MessageCircle,
      title: 'واتساب',
      action: 'https://wa.me/962XXXXXXXXX',
      label: 'راسلنا'
    },
    {
      icon: MapPin,
      title: 'الموقع الجغرافي',
      action: '#',
      label: 'عرض الموقع'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#111111] to-black">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800 }}>
          تواصل معنا
        </h2>
        <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: 'Cairo, sans-serif' }}>
          نحن هنا لخدمتك على مدار الساعة
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((contact, index) => (
            <a
              key={index}
              href={contact.action}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-[#E10600]/20 transition-all duration-300 hover:scale-105 hover:border-[#E10600] group"
            >
              <div className="w-16 h-16 bg-[#E10600]/20 group-hover:bg-[#E10600] rounded-xl flex items-center justify-center mx-auto mb-6 transition-colors">
                <contact.icon className="w-8 h-8 text-[#E10600] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700 }}>
                {contact.title}
              </h3>
              <span className="inline-block bg-[#E10600] text-white px-6 py-3 rounded-xl text-lg group-hover:bg-white group-hover:text-[#E10600] transition-colors" style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600 }}>
                {contact.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}