import React, { useState, useEffect } from 'react';
import { Search, Heart, Bell, MessageSquare, Globe, ShoppingBag, ShieldCheck, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { WHATSAPP_NUMBER } from '../data/mockData';

interface HeaderProps {
  lang: Language;
  onLanguageToggle: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  wishlistCount: number;
  unreadNotificationsCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenNotifications: () => void;
  onOpenAdmin: () => void;
  isAdmin: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageToggle,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  unreadNotificationsCount,
  onOpenCart,
  onOpenWishlist,
  onOpenNotifications,
  onOpenAdmin,
  isAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#1B5E20] text-white shadow-xl border-b border-green-800 transition-all duration-300 ease-in-out">
      {/* Top Promotional Bar with WhatsApp contact & Language Switcher */}
      {/* Collapses & fades smoothly when user scrolls down to preserve screen real estate */}
      <div
        className={`bg-[#144718] px-4 text-xs transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled
            ? 'max-h-0 opacity-0 py-0 border-b-0'
            : 'max-h-12 opacity-100 py-1.5 border-b border-green-800/80'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Tagline / WhatsApp */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-green-200 font-medium">
              {lang === 'ta'
                ? 'தரமான மளிகை • நியாயமான விலை'
                : 'Quality Groceries • Fair Prices'}
            </span>
            <a
              href={`https://wa.me/94774316842`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#FF6F00] hover:bg-amber-600 text-white px-2.5 py-0.5 rounded-full font-bold shadow-sm text-[11px] transition-colors"
            >
              <MessageSquare className="w-3 h-3 fill-current" />
              <span>WhatsApp: {WHATSAPP_NUMBER}</span>
            </a>
          </div>

          {/* Controls: Admin Toggle & Language Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAdmin}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold border transition-colors ${
                isAdmin
                  ? 'bg-amber-500 text-black border-amber-300'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>{isAdmin ? 'Admin Mode' : 'Admin'}</span>
            </button>

            <button
              onClick={onLanguageToggle}
              className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white px-2.5 py-0.5 rounded-full font-bold text-[11px] transition-all"
            >
              <Globe className="w-3 h-3 text-amber-300" />
              <span>{lang === 'ta' ? 'தமிழ் / EN' : 'English / தமிழ்'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row - Dynamically scales vertical padding on scroll */}
      <div
        className={`max-w-7xl mx-auto px-4 flex items-center justify-between gap-3 transition-all duration-300 ease-in-out ${
          isScrolled ? 'py-2' : 'py-3'
        }`}
      >
        {/* Logo & App Branding */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
          title={lang === 'ta' ? 'மேலே செல்ல கிளிக் செய்யவும்' : 'Scroll to top'}
        >
          <div
            className={`bg-white rounded-xl p-0.5 flex flex-col items-center justify-center border-2 border-[#FF6F00] shadow-md transition-all duration-300 group-hover:scale-105 ${
              isScrolled ? 'w-8 h-8' : 'w-10 h-10'
            }`}
          >
            <div className="w-full h-full bg-[#1B5E20] rounded-lg flex flex-col items-center justify-center p-0.5 text-center">
              <span
                className={`font-black leading-none text-amber-400 transition-all duration-300 ${
                  isScrolled ? 'text-[9px]' : 'text-[11px]'
                }`}
              >
                TP VV
              </span>
              {!isScrolled && (
                <span className="text-[6px] font-bold text-white uppercase leading-none mt-0.5 tracking-tighter">
                  PRODUCTS
                </span>
              )}
            </div>
          </div>

          <div>
            <h1
              className={`font-black tracking-tight text-white leading-none transition-all duration-300 flex items-center gap-1 ${
                isScrolled ? 'text-lg' : 'text-xl'
              }`}
            >
              <span>TP VV MART</span>
              {isScrolled && (
                <Sparkles className="w-3 h-3 text-amber-300 animate-pulse hidden sm:inline" />
              )}
            </h1>
            {!isScrolled && (
              <p className="text-[10px] text-green-200 mt-0.5 font-medium leading-none">
                {lang === 'ta' ? 'யாழ்ப்பாணம் & தீவுப்பகுதிகள்' : 'Jaffna & Island Delivery'}
              </p>
            )}
          </div>
        </div>

        {/* Search Input (Desktop) - Dynamically shrinks height & font size on scroll */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 relative transition-all duration-300">
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              lang === 'ta'
                ? 'அரிசி, மசாலா, கருவாடு தேடுக... (Search groceries)'
                : 'Search rice, spices, dry fish, groceries...'
            }
            className={`w-full bg-white text-gray-800 placeholder-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF6F00] shadow-inner font-medium border border-transparent transition-all duration-300 ${
              isScrolled
                ? 'py-1.5 text-xs pl-8 pr-7'
                : 'py-2 text-sm pl-10 pr-8'
            }`}
          />
          <Search
            className={`absolute text-gray-400 transition-all duration-300 ${
              isScrolled ? 'left-2.5 top-2 w-3.5 h-3.5' : 'left-3 top-2.5 w-4 h-4'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className={`absolute text-xs text-gray-400 hover:text-gray-600 font-bold transition-all duration-300 ${
                isScrolled ? 'right-2.5 top-1.5' : 'right-3 top-2.5'
              }`}
            >
              ✕
            </button>
          )}
        </div>

        {/* Action Icons: Wishlist, Notification, Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Wishlist */}
          <button
            onClick={onOpenWishlist}
            className={`relative rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/10 ${
              isScrolled ? 'p-1.5' : 'p-2'
            }`}
            title={lang === 'ta' ? 'விருப்பப்பட்டியல்' : 'Wishlist'}
          >
            <Heart className={`text-white transition-all duration-300 ${isScrolled ? 'w-4 h-4' : 'w-5 h-5'}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#FF6F00] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Notifications */}
          <button
            onClick={onOpenNotifications}
            className={`relative rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/10 ${
              isScrolled ? 'p-1.5' : 'p-2'
            }`}
            title={lang === 'ta' ? 'அறிவிப்புகள்' : 'Notifications'}
          >
            <Bell className={`text-white transition-all duration-300 ${isScrolled ? 'w-4 h-4' : 'w-5 h-5'}`} />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Cart Quick Button */}
          <button
            onClick={onOpenCart}
            className={`flex items-center gap-2 bg-[#FF6F00] hover:bg-amber-600 text-white font-bold rounded-xl shadow-md transition-all duration-300 border border-amber-300/30 ${
              isScrolled ? 'px-3 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
            }`}
          >
            <div className="relative">
              <ShoppingBag className={`transition-all duration-300 ${isScrolled ? 'w-3.5 h-3.5' : 'w-4 h-4'}`} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-[#1B5E20] font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">
              {lang === 'ta' ? 'கூடை' : 'Cart'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar - Smoothly collapses on scroll to maximize viewable product area unless active or user is searching */}
      <div
        className={`md:hidden px-4 transition-all duration-300 ease-in-out overflow-hidden ${
          isScrolled && !searchQuery && !isSearchFocused
            ? 'max-h-0 opacity-0 py-0 pb-0'
            : 'max-h-16 opacity-100 pb-3 pt-0.5'
        }`}
      >
        <div className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              lang === 'ta'
                ? 'அரிசி, மசாலா, கருவாடு தேடுக... (Search)'
                : 'Search rice, spices, dry fish...'
            }
            className="w-full bg-white text-gray-800 placeholder-gray-400 pl-9 pr-8 py-1.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#FF6F00] shadow-inner font-medium border border-transparent"
          />
          <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-gray-400" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-2 text-xs text-gray-400 font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

