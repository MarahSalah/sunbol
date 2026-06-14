import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export function GallerySection() {
  const { language, t } = useLanguage();

  const images = Array.from({ length: 57 }, (_, i) => ({
    type: 'image',
    url: `/gallery/photo${i + 1}.jpeg`,
    alt: ''
  }));

  const videos = [
    {
      type: 'video',
      url: '/gallery/photo58.mp4',
      alt: ''
    },
    {
      type: 'video',
      url: '/gallery/photo59.mp4',
      alt: ''
    }
  ];

  const gallery = [...images, ...videos];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % gallery.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const current = gallery[currentIndex];

  return (
    <>
      <section className="py-24 px-6 bg-gradient-to-b from-black/90 to-[#111111]">
        <div className="max-w-6xl mx-auto">

          {/* Title */}
          <h2 className="text-4xl md:text-5xl mb-4 text-center"
            style={{
              fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif',
              fontWeight: 800
            }}>
            {t('galleryTitle')}
          </h2>

          <p className="text-xl text-white/70 text-center mb-16"
            style={{
              fontFamily: language === 'ar' ? 'Cairo, sans-serif' : 'Arial, sans-serif'
            }}>
            {t('gallerySubtitle')}
          </p>

          {/* MAIN VIEW */}
          <div className="relative">

            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer h-[500px] md:h-[600px]"
              onClick={openModal}
            >
              {current.type === 'image' ? (
                <ImageWithFallback
                  src={current.url}
                  alt={current.alt}
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={current.url}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              )}

              {/* hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                  <div className="w-20 h-20 bg-[#E10600] rounded-full flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* navigation */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute top-1/2 right-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 hover:bg-[#E10600] rounded-full flex items-center justify-center"
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute top-1/2 left-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 hover:bg-[#E10600] rounded-full flex items-center justify-center"
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>

            {/* dots */}
            <div className="flex justify-center gap-3 mt-8 flex-wrap">
              {gallery.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#E10600] w-12' : 'bg-white/30 w-3'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeModal}
        >

          <button
            onClick={closeModal}
            className="absolute top-6 left-6 w-14 h-14 bg-[#E10600] rounded-full flex items-center justify-center"
          >
            <X className="w-8 h-8 text-white" />
          </button>

          <div
            className="relative max-w-7xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {current.type === 'image' ? (
              <img
                src={current.url}
                className="w-full h-full object-contain rounded-2xl"
              />
            ) : (
              <video
                src={current.url}
                className="w-full h-full object-contain rounded-2xl"
                controls
                autoPlay
                muted
                loop
              />
            )}

            <button
              onClick={prev}
              className="absolute top-1/2 right-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 rounded-full"
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>

            <button
              onClick={next}
              className="absolute top-1/2 left-6 -translate-y-1/2 w-16 h-16 bg-[#E10600]/90 rounded-full"
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}