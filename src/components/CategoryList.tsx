import React, { useState } from 'react';
import { QrCode, Camera, Sparkles, Scan } from 'lucide-react';
import { CategoryId, Language, Product, WeightOption } from '../types';
import { CATEGORIES } from '../data/mockData';
import { QRScannerModal } from './QRScannerModal';

interface CategoryListProps {
  lang: Language;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (id: CategoryId | 'all') => void;
  products?: Product[];
  onSelectProduct?: (product: Product) => void;
  onAddToCart?: (product: Product, weight: WeightOption, quantity: number) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  lang,
  selectedCategory,
  onSelectCategory,
  products = [],
  onSelectProduct = (_p: Product) => {},
  onAddToCart = (_p: Product, _w: WeightOption, _q: number) => {},
}) => {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  return (
    <div className="w-full max-w-7xl mx-auto my-6 px-4">
      {/* Category Section Header with Scan Label Button */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-lg font-black text-[#1B5E20] flex items-center gap-2">
          <span>{lang === 'ta' ? 'வகைகள்' : 'Categories'}</span>
          <span className="text-xs bg-green-100 text-[#1B5E20] font-bold px-2 py-0.5 rounded-full">
            10
          </span>
        </h3>

        <div className="flex items-center gap-2">
          {/* Quick QR Code Scanner Button in Categories Header */}
          <button
            onClick={() => setIsQRModalOpen(true)}
            className="bg-gradient-to-r from-amber-500 via-[#FF6F00] to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-xs px-3.5 py-1.5 rounded-xl shadow-xs flex items-center gap-1.5 active:scale-95 transition-all group border border-amber-300/60"
            title={lang === 'ta' ? 'பொருள் QR லேபிளை ஸ்கேன் செய்' : 'Scan Product Label QR'}
          >
            <div className="w-5 h-5 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <QrCode className="w-3.5 h-3.5 text-white group-hover:scale-110 transition-transform" />
            </div>
            <span>{lang === 'ta' ? 'QR லேபிள் ஸ்கேனர்' : 'Scan Product QR'}</span>
            <span className="text-[9px] bg-white text-amber-950 font-black px-1.5 py-0.2 rounded-md uppercase tracking-wider hidden sm:inline">
              New
            </span>
          </button>

          {selectedCategory !== 'all' && (
            <button
              onClick={() => onSelectCategory('all')}
              className="text-xs font-bold text-[#FF6F00] hover:underline"
            >
              {lang === 'ta' ? 'அனைத்தையும் காட்டு' : 'View All'}
            </button>
          )}
        </div>
      </div>

      {/* Prominent QR Scanner Highlight Banner in Categories Section */}
      <div className="mb-4 bg-gradient-to-r from-emerald-900 via-[#1B5E20] to-green-800 text-white p-3.5 rounded-2xl shadow-sm border border-emerald-700 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-amber-300 font-black shrink-0">
            <Scan className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-black flex items-center gap-1.5">
              <span>{lang === 'ta' ? 'கடை லேபிள் ஸ்கேனர்' : 'In-Store Product QR & Barcode Scanner'}</span>
              <span className="text-[9px] bg-amber-400 text-amber-950 px-1.5 py-0.2 rounded font-black">
                {lang === 'ta' ? 'நேரலை' : 'Live'}
              </span>
            </h4>
            <p className="text-[11px] text-green-100 font-medium line-clamp-1">
              {lang === 'ta'
                ? 'பொருள் லேபிளை ஸ்கேன் செய்து தற்போதைய விலை, தள்ளுபடி அறிந்து கார்ட்டில் சேர்க்கலாம்!'
                : 'Scan any item label to verify current price, discount & add directly to cart'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsQRModalOpen(true)}
          className="bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xs px-3.5 py-2 rounded-xl shrink-0 shadow-xs active:scale-95 transition-all flex items-center gap-1.5"
        >
          <Camera className="w-4 h-4" />
          <span>{lang === 'ta' ? 'ஸ்கேன் செய்' : 'Scan Now'}</span>
        </button>
      </div>

      {/* Horizontal Scroll / Responsive Grid */}
      <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none snap-x">
        {/* All Products Option */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all shrink-0 snap-start min-w-[80px] sm:min-w-[90px] ${
            selectedCategory === 'all'
              ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-md scale-105'
              : 'bg-white text-gray-700 border-gray-200 hover:border-green-300 hover:bg-green-50/50'
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl font-bold ${
              selectedCategory === 'all' ? 'bg-white/20' : 'bg-green-100 text-[#1B5E20]'
            }`}
          >
            🏪
          </div>
          <span className="text-xs font-bold text-center leading-tight">
            {lang === 'ta' ? 'அனைத்தும்' : 'All Items'}
          </span>
        </button>

        {/* QR Scanner Chip */}
        <button
          onClick={() => setIsQRModalOpen(true)}
          className="flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50 to-orange-50 text-amber-950 hover:bg-amber-100 transition-all shrink-0 snap-start min-w-[85px] sm:min-w-[100px] shadow-2xs"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-[#FF6F00] text-white flex items-center justify-center font-black shadow-xs">
            <QrCode className="w-5 h-5" />
          </div>
          <span className="text-[11px] sm:text-xs font-black text-center leading-tight">
            {lang === 'ta' ? 'QR ஸ்கேனர்' : 'QR Scanner'}
          </span>
        </button>

        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all shrink-0 snap-start min-w-[85px] sm:min-w-[100px] ${
                isSelected
                  ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-md scale-105'
                  : `bg-white text-gray-800 ${cat.borderColor} hover:bg-green-50/60 shadow-sm`
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl transition-transform ${
                  isSelected ? 'bg-white/20 text-white' : cat.colorBg
                }`}
              >
                {cat.icon}
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-center leading-tight max-w-[90px] line-clamp-1">
                {lang === 'ta' ? cat.nameTa : cat.nameEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* QR Scanner Modal render */}
      <QRScannerModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        lang={lang}
        products={products}
        onSelectProduct={(p) => {
          onSelectProduct(p);
          setIsQRModalOpen(false);
        }}
        onAddToCart={onAddToCart}
      />
    </div>
  );
};

