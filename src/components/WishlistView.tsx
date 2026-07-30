import React from 'react';
import { Heart, Trash2, ShoppingBag, MessageSquare, Bell, Tag, Flame } from 'lucide-react';
import { Product, WeightOption, Language } from '../types';
import { generateWhatsAppOrderUrl } from '../data/mockData';

interface WishlistViewProps {
  wishlist: Product[];
  lang: Language;
  onRemoveFromWishlist: (p: Product) => void;
  onAddToCart: (p: Product, weight: WeightOption, qty: number) => void;
  onSelectProduct: (p: Product) => void;
  onExploreProducts: () => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  wishlist,
  lang,
  onRemoveFromWishlist,
  onAddToCart,
  onSelectProduct,
  onExploreProducts,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-black text-[#1B5E20] flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-current" />
            <span>{lang === 'ta' ? 'விருப்பப்பட்டியல்' : 'My Wishlist'}</span>
          </h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">
            {lang === 'ta' ? 'நீங்கள் விரும்பிச் சேமித்த பொருட்கள்' : 'Products saved for later purchase'}
          </p>
        </div>
        <span className="bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-full">
          {wishlist.length} {lang === 'ta' ? 'பொருட்கள்' : 'Items'}
        </span>
      </div>

      {/* Auto Price Monitoring Feature Notice Banner */}
      <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-3.5 mb-6 flex items-center gap-3 shadow-2xs text-xs">
        <div className="w-8 h-8 rounded-xl bg-amber-500 text-black flex items-center justify-center font-black shrink-0 shadow-xs">
          <Bell className="w-4 h-4 fill-black/20" />
        </div>
        <div className="flex-1">
          <span className="font-extrabold text-amber-950 block">
            {lang === 'ta' ? 'தானியங்கி விலை கண்காணிப்பு (Auto Price Drop Alerts)' : 'Silent Auto Price Drop Monitor Active'}
          </span>
          <span className="text-amber-800 font-medium leading-tight block text-[11px]">
            {lang === 'ta'
              ? 'உங்கள் விருப்பப்பட்டியலில் உள்ள பொருட்கள் இன்றைய சிறப்புச் சலுகை அல்லது விலை தள்ளுபடி பெறும்போது உடனுக்குடன் அமைதியாக அறிவிக்கப்படும்.'
              : 'You will receive silent local notifications whenever your saved items go on Today\'s Offer or get a price drop!'}
          </span>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-gray-200 text-center shadow-sm">
          <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            ❤️
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            {lang === 'ta' ? 'விருப்பப்பட்டியல் காலியாக உள்ளது' : 'Wishlist is Empty'}
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
            {lang === 'ta'
              ? 'பொருட்களின் மேல் உள்ள இதயக் குறியீட்டைக் கிளிக் செய்து சேமிக்கவும்.'
              : 'Click the heart icon on any product to save it here for future shopping.'}
          </p>
          <button
            onClick={onExploreProducts}
            className="bg-[#1B5E20] hover:bg-green-800 text-white font-bold px-6 py-3 rounded-2xl text-xs shadow-md transition-all"
          >
            {lang === 'ta' ? 'பொருட்களைப் பார்க்க' : 'Explore Groceries'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlist.map((product) => {
            const firstVariant = product.weightPrices[0];
            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="relative w-full aspect-video rounded-2xl bg-gray-50 overflow-hidden mb-3 cursor-pointer group"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.nameEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Offer / Price Drop Badges */}
                    {product.isTodayOffer && (
                      <span className="absolute top-2 left-2 bg-[#FF6F00] text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        <span>{lang === 'ta' ? 'இன்றைய சலுகை' : "Today's Offer"}</span>
                      </span>
                    )}

                    {!product.isTodayOffer && product.discountPercent && product.discountPercent > 0 && (
                      <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-sm flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        <span>{product.discountPercent}% OFF</span>
                      </span>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFromWishlist(product);
                      }}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 text-gray-500 hover:text-red-500 shadow-md"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h4
                    onClick={() => onSelectProduct(product)}
                    className="font-black text-gray-900 text-sm line-clamp-2 hover:text-[#1B5E20] cursor-pointer"
                  >
                    {lang === 'ta' ? product.nameTa : product.nameEn}
                  </h4>

                  <div className="flex items-baseline gap-2 my-2">
                    <span className="text-xs font-black text-[#FF6F00]">
                      Rs. {firstVariant.price} / {firstVariant.weight}
                    </span>
                    {firstVariant.originalPrice && (
                      <span className="text-[11px] text-gray-400 line-through">
                        Rs. {firstVariant.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 mt-2">
                  <button
                    onClick={() => onAddToCart(product, firstVariant.weight, 1)}
                    className="py-2 px-2 bg-[#1B5E20] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-xs hover:bg-green-800"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{lang === 'ta' ? 'கூடையில்' : 'Add Cart'}</span>
                  </button>

                  <button
                    onClick={() => {
                      const url = generateWhatsAppOrderUrl(
                        { name: 'Wishlist Customer', phone: '', address: 'Direct Purchase', area: 'Jaffna' },
                        [{ name: lang === 'ta' ? product.nameTa : product.nameEn, weight: firstVariant.weight, qty: 1, unitPrice: firstVariant.price, total: firstVariant.price }],
                        firstVariant.price,
                        150,
                        firstVariant.price + 150,
                        'WhatsApp Direct'
                      );
                      window.open(url, '_blank');
                    }}
                    className="py-2 px-2 bg-[#25D366] text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 shadow-xs hover:bg-emerald-600"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
