import React, { useState } from 'react';
import { Heart, ShoppingBag, MessageSquare, Check, Star, Flame, AlertTriangle } from 'lucide-react';
import { Product, WeightOption, Language } from '../types';
import { generateWhatsAppOrderUrl, WHATSAPP_NUMBER } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWishlisted: boolean;
  onToggleWishlist: (p: Product) => void;
  onAddToCart: (p: Product, weight: WeightOption, qty: number) => void;
  onSelectProduct: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
}) => {
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(
    product.weightPrices[0]?.weight || '1kg'
  );
  const [addedSuccess, setAddedSuccess] = useState(false);

  const currentVariant =
    product.weightPrices.find((wp) => wp.weight === selectedWeight) ||
    product.weightPrices[0];

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedWeight, 1);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 1800);
  };

  const handleBuyWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = generateWhatsAppOrderUrl(
      {
        name: 'Quick Customer',
        phone: '',
        address: 'Direct WhatsApp Purchase Request',
        area: 'Jaffna',
      },
      [
        {
          name: lang === 'ta' ? product.nameTa : product.nameEn,
          weight: selectedWeight,
          qty: 1,
          unitPrice: currentVariant.price,
          total: currentVariant.price,
        },
      ],
      currentVariant.price,
      150,
      currentVariant.price + 150,
      'WhatsApp Direct'
    );
    window.open(url, '_blank');
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group bg-white rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden cursor-pointer relative"
    >
      {/* Product Image Box */}
      <div className="relative w-full aspect-square bg-gray-50 overflow-hidden flex items-center justify-center p-3">
        <img
          src={product.images[0]}
          alt={product.nameEn}
          className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start z-10">
          {product.discountPercent && product.discountPercent > 0 ? (
            <span className="bg-[#FF6F00] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
              {product.discountPercent}% OFF
            </span>
          ) : null}

          {product.inStock && product.stockQty <= 5 && (
            <span className="bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-md flex items-center gap-1 animate-pulse border border-rose-300/80">
              <Flame className="w-3 h-3 text-amber-300 fill-amber-300" />
              <span>
                {lang === 'ta' ? `${product.stockQty} மட்டுமே!` : `Only ${product.stockQty} Left!`}
              </span>
            </span>
          )}

          {product.isTodayOffer && (
            <span className="bg-amber-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
              {lang === 'ta' ? 'இன்றைய சலுகை' : "Today's Offer"}
            </span>
          )}

          {product.isBestSeller && (
            <span className="bg-[#1B5E20] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 shadow-md ${
            isWishlisted
              ? 'bg-rose-500 text-white'
              : 'bg-white/80 text-gray-600 hover:bg-white hover:text-rose-500'
          }`}
          aria-label="Wishlist toggle"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Stock Tag */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-20">
            <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-lg uppercase tracking-wider shadow-lg">
              {lang === 'ta' ? 'கையிருப்பில் இல்லை' : 'Out of Stock'}
            </span>
          </div>
        )}
      </div>

      {/* Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
            <span className="font-semibold uppercase tracking-wider text-green-800 bg-green-50 px-2 py-0.5 rounded-md">
              {product.category.replace('_', ' ')}
            </span>
            {product.rating && (
              <span className="flex items-center gap-1 font-bold text-amber-600">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
              </span>
            )}
          </div>

          {/* Product Title */}
          <h4 className="font-black text-gray-900 text-sm sm:text-base leading-snug line-clamp-2 mb-1 group-hover:text-[#1B5E20] transition-colors">
            {lang === 'ta' ? product.nameTa : product.nameEn}
          </h4>

          {/* Low Stock Indicator Banner */}
          {product.inStock && product.stockQty <= 5 && (
            <div className="my-1.5 px-2.5 py-1 bg-amber-50 border border-amber-300/80 rounded-xl flex items-center justify-between gap-1 text-[11px] font-extrabold text-amber-950 shadow-2xs">
              <span className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                </span>
                <span>
                  {lang === 'ta'
                    ? `கையிருப்பில் ${product.stockQty} மட்டுமே உள்ளன!`
                    : `Only ${product.stockQty} left in stock!`}
                </span>
              </span>
              <span className="text-[9px] uppercase tracking-wider text-rose-700 font-black bg-rose-100 px-1.5 py-0.2 rounded border border-rose-200 shrink-0">
                {lang === 'ta' ? 'விரைவாக வாங்கவும்' : 'Order Soon'}
              </span>
            </div>
          )}

          {/* Weight Options Selector */}
          <div className="my-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              {lang === 'ta' ? 'அளவு தெரிவு:' : 'Select Weight:'}
            </span>
            <div className="flex flex-wrap gap-1">
              {product.weightPrices.map((wp) => (
                <button
                  key={wp.weight}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedWeight(wp.weight);
                  }}
                  className={`text-[10px] font-extrabold px-2 py-1 rounded-lg border transition-all ${
                    selectedWeight === wp.weight
                      ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-xs'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-green-300'
                  }`}
                >
                  {wp.weight}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & CTA Actions */}
        <div className="pt-2 border-t border-gray-100 mt-2">
          {/* Price Display */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-black text-[#FF6F00]">
              Rs. {currentVariant.price.toLocaleString()}
            </span>
            {currentVariant.originalPrice && currentVariant.originalPrice > currentVariant.price && (
              <span className="text-xs text-gray-400 line-through font-medium">
                Rs. {currentVariant.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-[10px] text-gray-500 font-medium">
              / {selectedWeight}
            </span>
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-2 gap-2">
            {/* Add to Cart */}
            <button
              disabled={!product.inStock}
              onClick={handleAddToCartClick}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                addedSuccess
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1B5E20] hover:bg-green-800 text-white active:scale-95'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{lang === 'ta' ? 'சேர்க்கப்பட்டது' : 'Added'}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{lang === 'ta' ? 'கூடையில் சேர்க்க' : 'Add to Cart'}</span>
                </>
              )}
            </button>

            {/* Buy via WhatsApp */}
            <button
              disabled={!product.inStock}
              onClick={handleBuyWhatsApp}
              className="py-2 px-2 bg-[#25D366] hover:bg-emerald-600 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 transition-all shadow-sm active:scale-95 disabled:opacity-50"
              title="Order this product directly on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>{lang === 'ta' ? 'வாட்ஸ்அப் ஆர்டர்' : 'Buy WhatsApp'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
