import React from 'react';
import { Home, Grid, ShoppingBag, Package, User, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface BottomNavProps {
  activeTab: 'home' | 'categories' | 'cart' | 'orders' | 'profile' | 'admin' | 'wishlist';
  onChangeTab: (tab: 'home' | 'categories' | 'cart' | 'orders' | 'profile' | 'admin' | 'wishlist') => void;
  cartCount: number;
  ordersCount: number;
  lang: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
  cartCount,
  ordersCount,
  lang,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-2xl py-2 px-4 md:hidden">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {/* Home */}
        <button
          onClick={() => onChangeTab('home')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'home' ? 'text-[#1B5E20] font-black' : 'text-gray-400 font-medium'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">
            {lang === 'ta' ? 'முகப்பு' : 'Home'}
          </span>
        </button>

        {/* Categories */}
        <button
          onClick={() => onChangeTab('categories')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'categories' ? 'text-[#1B5E20] font-black' : 'text-gray-400 font-medium'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px]">
            {lang === 'ta' ? 'வகைகள்' : 'Categories'}
          </span>
        </button>

        {/* Cart */}
        <button
          onClick={() => onChangeTab('cart')}
          className={`relative flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'cart' ? 'text-[#FF6F00] font-black' : 'text-gray-400 font-medium'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#FF6F00] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">
            {lang === 'ta' ? 'கூடை' : 'Cart'}
          </span>
        </button>

        {/* Orders */}
        <button
          onClick={() => onChangeTab('orders')}
          className={`relative flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'orders' ? 'text-[#1B5E20] font-black' : 'text-gray-400 font-medium'
          }`}
        >
          <div className="relative">
            <Package className="w-5 h-5" />
            {ordersCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-800 text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {ordersCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">
            {lang === 'ta' ? 'ஆர்டர்கள்' : 'Orders'}
          </span>
        </button>

        {/* Profile */}
        <button
          onClick={() => onChangeTab('profile')}
          className={`flex flex-col items-center gap-0.5 transition-colors ${
            activeTab === 'profile' ? 'text-[#1B5E20] font-black' : 'text-gray-400 font-medium'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px]">
            {lang === 'ta' ? 'சுயவிவரம்' : 'Profile'}
          </span>
        </button>
      </div>
    </div>
  );
};
