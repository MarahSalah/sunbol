import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './ImageWithFallback';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export function ClientsSection() {
  const { language, t } = useLanguage();
  const sliderRef = useRef<any>(null);

 const featuredClients = [
  { name: 'أدنوك', logo: '/clients/client35.png' },
  { name: 'potas', logo: '/clients/client26.jpeg' },
  { name: 'pepsi', logo: '/clients/client36.jpeg' },
  { name: 'manaser', logo: '/clients/client1.jpeg' },
];

const clientLogos = [
  '/clients/client1.jpeg',
  '/clients/client2.jpeg',
  '/clients/client3.jpeg',
  '/clients/client4.jpeg',
  '/clients/client5.jpeg',
  '/clients/client6.jpeg',
  '/clients/client7.jpeg',
  '/clients/client8.jpeg',
  '/clients/client9.jpeg',
  '/clients/client10.jpeg',
  '/clients/client11.jpeg',
  '/clients/client12.jpeg',
  '/clients/client13.jpeg',
  '/clients/client14.jpeg',
  '/clients/client15.jpeg',
  '/clients/client16.jpeg',
  '/clients/client17.jpeg',
  '/clients/client18.jpeg',
  '/clients/client19.jpeg',
  '/clients/client20.jpeg',
  '/clients/client21.jpeg',
  '/clients/client22.jpeg',
  '/clients/client23.jpeg',
  '/clients/client24.jpeg',
  '/clients/client25.jpeg',
  '/clients/client26.jpeg',
  '/clients/client27.jpeg',
  '/clients/client28.jpeg',
  '/clients/client29.jpeg',
  '/clients/client30.jpeg',
  '/clients/client31.jpeg',
  '/clients/client32.jpeg',
  '/clients/client33.jpeg',
  '/clients/client34.jpeg',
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
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 2.2 } }
    ]
  };

  return (
    <section className="py-20 px-6 bg-black/90 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h2
          className="text-4xl md:text-5xl mb-4 text-center"
          style={{
            fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif',
            fontWeight: 800
          }}
        >
          {t('clientsTitle')}
        </h2>

        <p
          className="text-xl text-white/70 text-center mb-16 max-w-3xl mx-auto"
          style={{
            fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif'
          }}
        >
          {t('clientsSubtitle')}
        </p>

        {/* ⭐ Featured Clients (4 cards) */}
        <div className="flex justify-center mb-16 gap-6 flex-wrap">
          {featuredClients.map((client, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 flex items-center justify-center hover:scale-105 transition-all duration-300 w-60 shadow-lg border-4 border-[#E10600]"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="w-full h-auto max-h-20 object-contain"
              />
            </div>
          ))}
        </div>

        {/* Carousel */}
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

      </div>
    </section>
  );
}