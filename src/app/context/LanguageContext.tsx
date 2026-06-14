import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  ar: {
    // Navbar
    home: 'الرئيسية',
    about: 'من نحن',
    services: 'الخدمات',
    features: 'مميزاتنا',
    countries: 'الدول',
    clients: 'عملاؤنا',
    gallery: 'المعرض',
    founder: 'المؤسس',
    contact: 'تواصل معنا',
    slogan: 'فاهمين طريقك وطريقتك',

    // Hero
    heroTitle: 'نربط الأسواق… ونختصر المسافات',
    heroSubtitle: 'مجموعة شركات رائد أبو سنبل للخدمات اللوجستية',
    discoverServices: 'اكتشف خدماتنا',

    // About
    aboutTitle: 'من نحن',
    aboutText: 'مجموعة شركات رائد أبو سنبل شركة متخصصة في النقل والخدمات اللوجستية تأسست عام 2009 وتعمل على ربط الأسواق الإقليمية بكفاءة وموثوقية عالية.',

    // Services
    servicesTitle: 'خدماتنا',
    servicesSubtitle: 'نقدم مجموعة شاملة من الحلول اللوجستية المتكاملة',
    landTransport: 'النقل البري',
    landTransportDesc: 'خدمات نقل بري متكاملة تغطي جميع أنحاء المنطقة بأعلى معايير السلامة والكفاءة',
    industrialLogistics: 'الخدمات اللوجستية',
    industrialLogisticsDesc: 'حلول لوجستية متخصصة للقطاع الصناعي مع إدارة سلاسل التوريد المتقدمة',
    loadingUnloading: 'التحميل والتنزيل والتعبئة',
    loadingUnloadingDesc: 'خدمات تحميل وتنزيل احترافية بمعدات حديثة وفريق عمل مدرب ومؤهل',
    storageManagement: 'إدارة التخزين',
    storageManagementDesc: 'مستودعات حديثة ومجهزة بأنظمة إدارة متطورة لضمان سلامة البضائع',

    // Features
    featuresTitle: 'مميزاتنا',
    featuresSubtitle: 'ما يميزنا عن غيرنا في مجال الخدمات اللوجستية',
    comprehensiveInsurance: 'تأمين شامل على جميع الطرق',
    comprehensiveInsuranceDesc: 'كل بضائعنا تخضع لتأمين شامل على جميع الطرق لجميع الشركات',
    doorToDoor: 'من الباب إلى الباب',
    doorToDoorDesc: 'البضائع مأمنة من الباب الى الباب',
    transparency: 'الشفافية بالتعامل',
    transparencyDesc: 'نوفر لعملائنا متابعة واضحة لشحناتهم وتفاصيل دقيقة عن جميع مراحل النقل',
    performanceEvaluation: 'تقييم الأداء',
    performanceEvaluationDesc: 'نقيّم أداءنا بشكل مستمر لتحسين جودة الخدمة وتطوير معايير العمل',
    punctuality: 'دقة المواعيد',
    punctualityDesc: 'نلتزم بجداول التسليم المحددة ونضمن وصول البضائع في الوقت المتفق عليه',
    publicRelations: 'العلاقات العامة',
    publicRelationsDesc: 'نبني شراكات طويلة الأمد مع عملائنا قائمة على الثقة والاحترام المتبادل',
    expansion: 'التوسع والانتشار',
    expansionDesc: 'نمتلك شبكة واسعة من الخدمات اللوجستية تغطي أهم الأسواق الإقليمية',
    withGIG: 'مع مجموعة شركة الخليج للتأمين GIG',

    // Countries
    countriesTitle: 'الدول التي نعمل بها',
    countriesSubtitle: 'نغطي أهم الأسواق الإقليمية بخدماتنا اللوجستية',
    jordan: 'الأردن',
    egypt: 'مصر',
    syria: 'سوريا',
    lebanon: 'لبنان',
    palestine: 'فلسطين',
    gulfCountries: 'دول الخليج',

    // Clients
    clientsTitle: 'أبرز عملاؤنا',
    clientsSubtitle: 'نفخر بثقة شركائنا وعملائنا في مختلف القطاعات الصناعية واللوجستية',

    // Gallery
    galleryTitle: 'معرض الصور',
    gallerySubtitle: 'من عملياتنا اللوجستية وأسطول النقل الخاص بنا',

    // Founder
    founderTitle: 'المؤسس',
    founderName: 'رائد عبد الفتاح أبو سنبل',
    founderPosition: 'المؤسس والرئيس التنفيذي',
    founderQuote: 'نعمل وفق استراتيجية نقل متكاملة تضمن أعلى درجات الأمان والدقة والالتزام، لنمنح عملاءنا الثقة والطمأنينة في كل شحنة نقوم بنقلها.',

    // Contact
    contactTitle: 'تواصل معنا',
    contactSubtitle: 'نحن هنا لخدمتك على مدار الساعة',
    directCall: 'اتصال مباشر',
    whatsapp: 'واتساب',
    location: 'الموقع الجغرافي',
    callNow: 'اتصل الآن',
    messageUs: 'راسلنا',
    viewLocation: 'عرض الموقع',

    // Footer
    companyName: 'مجموعة شركات رائد أبو سنبل',
    copyright: '© 2026 مجموعة شركات رائد أبو سنبل. جميع الحقوق محفوظة.',
    poweredBy: 'Powered by: M.Salah for Websites'
  },
  en: {
    // Navbar
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    features: 'Our Features',
    countries: 'Countries',
    clients: 'Our Clients',
    gallery: 'Gallery',
    founder: 'Founder',
    contact: 'Contact Us',
    slogan: 'We Understand Your Way',

    // Hero
    heroTitle: 'Connecting Markets… Shortening Distances',
    heroSubtitle: 'Raed Abu Sunbol Group for Logistics Services',
    discoverServices: 'Discover Our Services',

    // About
    aboutTitle: 'About Us',
    aboutText: 'Raed Abu Sunbol Group is a specialized company in transportation and logistics services, established in 2009, working to connect regional markets with efficiency and high reliability.',

    // Services
    servicesTitle: 'Our Services',
    servicesSubtitle: 'We provide a comprehensive range of integrated logistics solutions',
    landTransport: 'Land Transportation',
    landTransportDesc: 'Comprehensive land transportation services covering all regions with the highest safety and efficiency standards',
    industrialLogistics: 'Industrial Logistics Services',
    industrialLogisticsDesc: 'Specialized logistics solutions for the industrial sector with advanced supply chain management',
    loadingUnloading: 'Loading & Unloading',
    loadingUnloadingDesc: 'Professional loading and unloading services with modern equipment and trained qualified team',
    storageManagement: 'Storage Management',
    storageManagementDesc: 'Modern warehouses equipped with advanced management systems to ensure cargo safety',

    // Features
    featuresTitle: 'Our Features',
    featuresSubtitle: 'What distinguishes us in the logistics services field',
    comprehensiveInsurance: 'Comprehensive Insurance on All Routes',
    comprehensiveInsuranceDesc: 'All our goods are subject to comprehensive insurance on all routes for all companies',
    doorToDoor: 'Door to Door',
    doorToDoorDesc: 'Goods are secured from door to door',
    transparency: 'Transparency in Dealing',
    transparencyDesc: 'We provide our customers with clear tracking of their shipments and accurate details of all transportation stages',
    performanceEvaluation: 'Performance Evaluation',
    performanceEvaluationDesc: 'We continuously evaluate our performance to improve service quality and develop work standards',
    punctuality: 'Punctuality',
    punctualityDesc: 'We adhere to specified delivery schedules and ensure goods arrive on time',
    publicRelations: 'Public Relations',
    publicRelationsDesc: 'We build long-term partnerships with our clients based on trust and mutual respect',
    expansion: 'Expansion & Growth',
    expansionDesc: 'We have an extensive network of logistics services covering the most important regional markets',
    withGIG: 'With Gulf Insurance Group GIG',

    // Countries
    countriesTitle: 'Countries We Operate In',
    countriesSubtitle: 'We cover the most important regional markets with our logistics services',
    jordan: 'Jordan',
    egypt: 'Egypt',
    syria: 'Syria',
    lebanon: 'Lebanon',
    palestine: 'Palestine',
    gulfCountries: 'Gulf Countries',

    // Clients
    clientsTitle: 'Our Prominent Clients',
    clientsSubtitle: 'We are proud of the trust of our partners and clients in various industrial and logistics sectors',

    // Gallery
    galleryTitle: 'Photo Gallery',
    gallerySubtitle: 'From our logistics operations and our transport fleet',

    // Founder
    founderTitle: 'The Founder',
    founderName: 'Raed Abdel Fattah Abu Sunbol',
    founderPosition: 'Founder & CEO',
    founderQuote: 'We work according to an integrated transportation strategy that ensures the highest levels of safety, accuracy, and commitment, to give our clients confidence and peace of mind in every shipment we transport.',

    // Contact
    contactTitle: 'Contact Us',
    contactSubtitle: 'We are here to serve you 24/7',
    directCall: 'Direct Call',
    whatsapp: 'WhatsApp',
    location: 'Location',
    callNow: 'Call Now',
    messageUs: 'Message Us',
    viewLocation: 'View Location',

    // Footer
    companyName: 'Raed Abu Sunbol Group',
    copyright: '© 2026 Raed Abu Sunbol Group. All Rights Reserved.',
    poweredBy: 'Powered by: M.Salah for Websites'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ar');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.ar] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}