import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Tag, ArrowRight } from 'lucide-react';
import { PROMO_BANNERS } from '../data/mockData';
import { Language } from '../types';

interface BannerSliderProps {
  lang: Language;
  onExploreOffers?: () => void;
}

export const BannerSlider: React.FC<BannerSliderProps> = ({ lang, onExploreOffers }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const banner = PROMO_BANNERS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + PROMO_BANNERS.length) % PROMO_BANNERS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto my-4 px-4">
      <div className={`relative overflow-hidden rounded-3xl shadow-xl bg-gradient-to-r ${banner.colorFrom} ${banner.colorTo} text-white p-6 sm:p-8 transition-all duration-500 min-h-[160px] flex items-center`}>
        
        {/* Background Decorative Pattern */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-32 h-32 bg-amber-400/20 rounded-full blur-lg pointer-events-none" />

        {/* Content Box */}
        <div className="relative z-10 flex-1 pr-12 sm:pr-24">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-2.5 border border-white/20 text-amber-200">
            <Tag className="w-3.5 h-3.5" />
            <span>{banner.badge}</span>
            <span className="ml-1 bg-[#FF6F00] text-white px-1.5 py-0.2 rounded text-[10px] font-extrabold uppercase">
              {banner.code}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight mb-1">
            {lang === 'ta' ? banner.titleTa : banner.titleEn}
          </h2>

          <p className="text-xs sm:text-sm text-green-100 font-medium opacity-90 max-w-xl">
            {lang === 'ta' ? banner.subtitleTa : banner.subtitleEn}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={onExploreOffers}
              className="bg-[#FF6F00] hover:bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
            >
              <span>{lang === 'ta' ? 'ஆஃபர்களைப் பார்க்க' : 'Explore Offers'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Big Icon / Visual */}
        <div className="hidden sm:flex items-center justify-center w-24 h-24 bg-white/15 rounded-2xl backdrop-blur-md border border-white/20 text-5xl shadow-inner shrink-0">
          {banner.image}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
          aria-label="Previous banner"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
          aria-label="Next banner"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {PROMO_BANNERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/40'
              }`}
              aria-label={`Go to banner ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
