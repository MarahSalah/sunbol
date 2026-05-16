import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './ImageWithFallback';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export function ClientsSection() {
  const { language, t } = useLanguage();
  const sliderRef = useRef<any>(null);

  const featuredClient = {
    name: 'أدنوك',
    logo: '/src/imports/8ec4c48a761d0e9e04426878c52b4d12.png'
  };

  const clientLogos = [
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.38_AM.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.38_AM__1_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.38_AM__2_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.38_AM__3_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.38_AM__4_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM__1_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM__2_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM__3_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM__4_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM__5_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM__6_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.39_AM.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.40_AM__1_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.40_AM__2_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.40_AM__3_.jpeg',
    '/clients/WhatsApp_Image_2026-05-15_at_3.03.40_AM__4_.jpeg'
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 8000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2.2,
        }
      }
    ]
  };

  return (
    <section className="py-20 px-6 bg-black/90 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
          {t('clientsTitle')}
        </h2>
        <p className="text-xl text-white/70 text-center mb-16 max-w-3xl mx-auto" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
          {t('clientsSubtitle')}
        </p>

        {/* Featured Client - ADNOC */}
        <div className="flex justify-center mb-16">
          <div className="bg-white rounded-2xl p-10 flex items-center justify-center hover:scale-105 transition-all duration-300 max-w-md w-full shadow-lg border-4 border-[#E10600]">
            <img
              src={featuredClient.logo}
              alt={featuredClient.name}
              className="w-full h-auto max-h-24 object-contain"
            />
          </div>
        </div>

        {/* Carousel for Client Logos */}
        {clientLogos.length > 0 && (
          <div className="relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black/90 to-transparent z-10"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black/90 to-transparent z-10"></div>

            <Slider ref={sliderRef} {...settings}>
              {clientLogos.map((logo, index) => (
                <div key={index} className="px-3 md:px-6">
                  <div className="bg-white rounded-lg p-3 h-20 w-full max-w-[80px] mx-auto flex items-center justify-center hover:scale-105 transition-all duration-300">
                    <img
                      src={logo}
                      alt={`Client ${index + 1}`}
                      className="max-h-12 max-w-12 object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        )}

        {/* Message when no logos yet */}
        {clientLogos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/50 text-lg" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
              {language === 'ar' ? 'سيتم إضافة شعارات العملاء قريباً...' : 'Client logos will be added soon...'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}