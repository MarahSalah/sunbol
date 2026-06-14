import { Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRef, useEffect } from 'react';

export function FounderSection() {
  const { language, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play();
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) observer.observe(videoRef.current);

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  return (
    <section className="py-20 px-6 bg-[#111111]">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl mb-16 text-center"
          style={{ fontFamily: language === 'ar' ? 'Cairo' : 'Arial', fontWeight: 800 }}>
          {t('founderTitle')}
        </h2>

        <div className="bg-white/10 rounded-3xl p-10 border border-white/10">

          <div className="flex flex-col md:flex-row gap-8 items-center">

            {/* image */}
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border-4 border-red-600/30">
              <img src="/founder/founder.png" className="w-full h-full object-cover" />
            </div>

            {/* text */}
            <div className="flex-1 text-center md:text-left">

              <h3 className="text-3xl font-bold">{t('founderName')}</h3>
              <p className="text-red-500 text-xl mb-6">{t('founderPosition')}</p>

              <Quote className="text-red-500/30 w-10 h-10" />

              <p className="text-white/80 text-xl mt-4">
                {t('founderQuote')}
              </p>
            </div>

          </div>

          {/* video */}
          <div className="mt-10 rounded-2xl overflow-hidden">
            <video
              ref={videoRef}
              src="/founder/video.mp4"
              className="w-full"
              muted
              loop
              playsInline
              controls
            />
          </div>

        </div>
      </div>
    </section>
  );
}