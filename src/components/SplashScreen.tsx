import React from 'react';
import { ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface SplashScreenProps {
  onDismiss: () => void;
  lang: Language;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDismiss, lang }) => {
  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] text-white flex flex-col items-center justify-between p-6 overflow-hidden">
      {/* Background Subtle Shapes */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#FF6F00]/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar / Skip */}
      <div className="w-full max-w-md flex justify-end pt-4">
        <button
          onClick={onDismiss}
          className="text-xs font-semibold bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full transition-all border border-white/20 text-green-100"
        >
          {lang === 'ta' ? 'தவிரு (Skip)' : 'Skip'}
        </button>
      </div>

      {/* Main Logo & Identity Section */}
      <div className="flex flex-col items-center text-center my-auto max-w-sm px-4">
        {/* Brand Badge */}
        <div className="relative mb-6">
          <div className="w-28 h-28 bg-white rounded-3xl shadow-2xl p-3 flex flex-col items-center justify-center border-4 border-[#FF6F00] transform hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#1B5E20] rounded-2xl flex flex-col items-center justify-center p-2 text-center shadow-inner">
              <span className="text-2xl font-black text-amber-400 tracking-wider">TP VV</span>
              <span className="text-[10px] font-bold text-white uppercase tracking-widest mt-0.5 border-t border-white/30 pt-0.5 w-full">
                PRODUCTS
              </span>
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-[#FF6F00] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1 border border-white">
            <Sparkles className="w-3 h-3" />
            <span>JAFFNA</span>
          </div>
        </div>

        {/* Titles */}
        <h1 className="text-3xl font-black tracking-tight text-white mb-2 drop-shadow-md">
          TP VV MART
        </h1>
        <div className="inline-block bg-[#FF6F00] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 shadow-sm">
          {lang === 'ta' ? 'ஆன்லைன் மளிகைக் கடை' : 'Online Super Grocery'}
        </div>

        {/* Tamil Tagline */}
        <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg mb-4 text-center">
          <p className="text-base font-bold text-amber-300 leading-snug">
            "தரமான மளிகை • நியாயமான விலை • விரைவான விநியோகம்"
          </p>
          <p className="text-xs text-green-100 mt-1 opacity-90">
            Quality Groceries • Fair Prices • Express Island Delivery
          </p>
        </div>

        {/* Area highlights */}
        <div className="flex flex-wrap justify-center gap-1.5 text-[11px] text-green-100/90 max-w-xs">
          <span className="bg-white/10 px-2 py-0.5 rounded-md border border-white/10">Jaffna</span>
          <span className="bg-white/10 px-2 py-0.5 rounded-md border border-white/10">Velanai</span>
          <span className="bg-white/10 px-2 py-0.5 rounded-md border border-white/10">Kayts</span>
          <span className="bg-white/10 px-2 py-0.5 rounded-md border border-white/10">Pungudutivu</span>
          <span className="bg-white/10 px-2 py-0.5 rounded-md border border-white/10">Mankumban</span>
        </div>
      </div>

      {/* Action CTA */}
      <div className="w-full max-w-md pb-6 flex flex-col items-center">
        <button
          onClick={onDismiss}
          className="w-full bg-[#FF6F00] hover:bg-[#E66400] active:scale-[0.99] text-white font-bold py-4 rounded-2xl shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 transition-all text-base border border-amber-300/40"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>{lang === 'ta' ? 'வாங்குவதற்கு செல்லவும்' : 'Start Shopping Now'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-[11px] text-green-200/80 mt-3 font-medium">
          WhatsApp Direct Ordering: +94 77 431 6842
        </p>
      </div>
    </div>
  );
};
