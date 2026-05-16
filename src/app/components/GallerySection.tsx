import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export function GallerySection() {
  const { language, t } = useLanguage();
  const images = [
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.46_PM__1_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.48_PM__3_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.13.56_PM__2_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.46_PM.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.48_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.13.57_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.47_PM__5_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.49_PM__5_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.13.58_PM__5_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.47_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.49_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.13.59_PM__1_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.47_PM__7_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.50_PM__2_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.13.59_PM__2_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.51_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.53_PM__3_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.13.59_PM.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.52_PM__2_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.53_PM__5_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_12.14.02_PM__3_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.52_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.53_PM__6_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.52_PM.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.53_PM__7_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.53_PM__2_.jpeg',
      alt: ''
    },
    {
      url: '/src/imports/gallery/WhatsApp_Image_2026-05-11_at_7.27.53_PM.jpeg',
      alt: ''
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  if (images.length === 0) {
    return (
      <section className="py-24 px-6 bg-gradient-to-b from-black/90 to-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
            {t('galleryTitle')}
          </h2>
          <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
            {t('gallerySubtitle')}
          </p>
          <div className="text-center text-white/50 py-20">
            <p className="text-2xl" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>{language === 'ar' ? 'قريباً...' : 'Coming Soon...'}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-24 px-6 bg-gradient-to-b from-black/90 to-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl mb-4 text-center" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif', fontWeight: 800 }}>
            {t('galleryTitle')}
          </h2>
          <p className="text-xl text-white/70 text-center mb-16" style={{ fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif' }}>
            {t('gallerySubtitle')}
          </p>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer h-[500px] md:h-[600px]" onClick={openModal}>
              <ImageWithFallback
                src={images[currentIndex].url}
                alt={images[currentIndex].alt}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                  <div className="w-20 h-20 bg-[#E10600] rounded-full flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute top-1/2 right-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl"
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute top-1/2 left-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl"
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>

            <div className="flex justify-center gap-3 mt-8">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#E10600] w-12' : 'bg-white/30 w-3 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <button
            onClick={closeModal}
            className="absolute top-6 left-6 w-14 h-14 bg-[#E10600] hover:bg-[#c00500] rounded-full flex items-center justify-center transition-all hover:scale-110 z-10"
          >
            <X className="w-8 h-8 text-white" />
          </button>

          <div className="relative max-w-7xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].alt}
              className="w-full h-full object-contain rounded-2xl"
            />

            <button
              onClick={prev}
              className="absolute top-1/2 right-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl"
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>

            <button
              onClick={next}
              className="absolute top-1/2 left-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 hover:bg-[#E10600] rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl"
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}