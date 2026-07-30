import React, { useState } from 'react';
import {
  Sparkles,
  RotateCcw,
  ShoppingBag,
  Clock,
  Heart,
  Check,
  Flame,
  Zap,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { Order, Product, Language, WeightOption } from '../types';

interface RecommendedSectionProps {
  orders: Order[];
  products: Product[];
  lang: Language;
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, weight: WeightOption, qty: number) => void;
  onSelectProduct: (product: Product) => void;
  onExploreCategory?: () => void;
}

interface ReorderItemInfo {
  product: Product;
  lastOrderedWeight: WeightOption;
  lastOrderedQty: number;
  lastOrderDate: string;
  daysElapsed: number;
  avgCycleDays: number;
  consumptionPercent: number;
  orderCount: number;
  isDueForRestock: boolean;
}

/**
 * Estimates standard household consumption cycle (in days) based on product category & weight
 */
function getEstimatedConsumptionCycle(category: string, weight: WeightOption): number {
  if (category === 'rice') {
    if (weight === '5kg') return 21;
    if (weight === '1kg') return 7;
    if (weight === '500g') return 4;
    return 3;
  }
  if (category === 'spices') {
    if (weight === '1kg') return 45;
    if (weight === '500g') return 25;
    if (weight === '250g') return 14;
    return 10;
  }
  if (category === 'dry_fish') {
    if (weight === '1kg') return 21;
    if (weight === '500g') return 14;
    return 7;
  }
  if (category === 'cooking_essentials') {
    if (weight === '1kg' || weight === '5kg') return 25;
    return 14;
  }
  if (category === 'beverages') {
    return 20;
  }
  if (category === 'grains') {
    return 14;
  }
  return 14; // default standard cycle
}

export const RecommendedSection: React.FC<RecommendedSectionProps> = ({
  orders,
  products,
  lang,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onExploreCategory,
}) => {
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  // Compute past purchased products & consumption metrics
  const validOrders = orders.filter((o) => o.status !== 'Cancelled');

  const productPurchaseMap: {
    [productId: string]: {
      lastDateMs: number;
      lastDateStr: string;
      lastWeight: WeightOption;
      lastQty: number;
      count: number;
    };
  } = {};

  validOrders.forEach((order) => {
    let orderMs = Date.parse(order.date.replace(' ', 'T'));
    if (isNaN(orderMs)) {
      orderMs = Date.now() - 3 * 24 * 60 * 60 * 1000; // fallback 3 days ago
    }

    order.items.forEach((item) => {
      if (!productPurchaseMap[item.productId]) {
        productPurchaseMap[item.productId] = {
          lastDateMs: orderMs,
          lastDateStr: order.date,
          lastWeight: item.weight,
          lastQty: item.quantity,
          count: 1,
        };
      } else {
        productPurchaseMap[item.productId].count += 1;
        if (orderMs > productPurchaseMap[item.productId].lastDateMs) {
          productPurchaseMap[item.productId].lastDateMs = orderMs;
          productPurchaseMap[item.productId].lastDateStr = order.date;
          productPurchaseMap[item.productId].lastWeight = item.weight;
          productPurchaseMap[item.productId].lastQty = item.quantity;
        }
      }
    });
  });

  const nowMs = Date.now();

  const userReorderSuggestions: ReorderItemInfo[] = [];

  Object.keys(productPurchaseMap).forEach((pId) => {
    const product = products.find((p) => p.id === pId);
    if (!product || !product.inStock) return;

    const data = productPurchaseMap[pId];
    const diffDays = Math.max(
      1,
      Math.floor((nowMs - data.lastDateMs) / (1000 * 60 * 60 * 24))
    );
    const avgCycle = getEstimatedConsumptionCycle(product.category, data.lastWeight);
    const consumptionPercent = Math.min(100, Math.round((diffDays / avgCycle) * 100));
    const isDue = diffDays >= avgCycle - 2 || consumptionPercent >= 75;

    userReorderSuggestions.push({
      product,
      lastOrderedWeight: data.lastWeight,
      lastOrderedQty: data.lastQty,
      lastOrderDate: data.lastDateStr,
      daysElapsed: diffDays,
      avgCycleDays: avgCycle,
      consumptionPercent,
      orderCount: data.count,
      isDueForRestock: isDue,
    });
  });

  // Sort by consumption percentage descending (items due for reorder first)
  userReorderSuggestions.sort((a, b) => b.consumptionPercent - a.consumptionPercent);

  // Fallback for users with no/few past purchases: Pick top essential products
  const hasUserPurchases = userReorderSuggestions.length > 0;

  const fallbackProducts: ReorderItemInfo[] = products
    .filter((p) => p.isBestSeller || p.isFeatured || p.isTodayOffer)
    .slice(0, 4)
    .map((product, idx) => {
      const defaultWeight: WeightOption = product.weightPrices[0]?.weight || '1kg';
      const avgCycle = getEstimatedConsumptionCycle(product.category, defaultWeight);
      const simulatedDays = Math.floor(avgCycle * 0.85); // simulate 85% cycle completed for showcase
      return {
        product,
        lastOrderedWeight: defaultWeight,
        lastOrderedQty: 1,
        lastOrderDate: 'Standard Cycle',
        daysElapsed: simulatedDays,
        avgCycleDays: avgCycle,
        consumptionPercent: 85 - idx * 5,
        orderCount: 1,
        isDueForRestock: true,
      };
    });

  const displayList = hasUserPurchases
    ? userReorderSuggestions
    : fallbackProducts;

  const handleQuickReorder = (item: ReorderItemInfo, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(item.product, item.lastOrderedWeight, item.lastOrderedQty);
    setAddedAnimationId(item.product.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1800);
  };

  return (
    <section className="px-4 py-2">
      <div className="bg-gradient-to-br from-emerald-900 via-[#1B5E20] to-emerald-950 rounded-3xl p-4 sm:p-6 text-white shadow-lg border border-emerald-700/50 relative overflow-hidden">
        {/* Background Decorative Graphic Pattern */}
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6F00] to-amber-400 text-white flex items-center justify-center font-black shadow-md shrink-0">
              <RotateCcw className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-2">
                  {lang === 'ta'
                    ? 'உங்களுக்கான பரிந்துரைகள் (Re-Order Suggestions)'
                    : 'Recommended for You'}
                </h3>
                <span className="bg-amber-400 text-emerald-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-2xs">
                  <Sparkles className="w-3 h-3 fill-current" />
                  <span>{lang === 'ta' ? 'ஸ்மார்ட்' : 'Smart AI'}</span>
                </span>
              </div>
              <p className="text-xs text-emerald-200/90 font-medium mt-0.5">
                {hasUserPurchases
                  ? lang === 'ta'
                    ? 'உங்கள் முந்தைய கொள்முதல் & பயன்பாட்டுக் காலத்தின் அடிப்படையில் தயாரிப்புகள்'
                    : 'Tailored based on your past purchase history & average consumption cycle'
                  : lang === 'ta'
                  ? 'குடும்பத்தின் வழக்கமான மளிகைப் பயன்பாட்டுச் சுழற்சி அடிப்படையில்'
                  : 'Based on average household restocking cycles for daily essentials'}
              </p>
            </div>
          </div>

          {hasUserPurchases && (
            <div className="text-[11px] font-bold bg-emerald-800/80 border border-emerald-600/60 text-emerald-100 px-3 py-1.5 rounded-xl shrink-0 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {lang === 'ta'
                  ? `${validOrders.length} ஆர்டர்கள் பகுப்பாய்வு செய்யப்பட்டன`
                  : `${validOrders.length} Past Orders Analyzed`}
              </span>
            </div>
          )}
        </div>

        {/* Product Suggestions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {displayList.slice(0, 4).map((item) => {
            const { product, lastOrderedWeight, lastOrderedQty, daysElapsed, avgCycleDays, consumptionPercent, isDueForRestock } = item;
            const isWishlisted = wishlist.some((w) => w.id === product.id);
            const isRecentlyAdded = addedAnimationId === product.id;

            // Find price for last ordered weight
            const wp =
              product.weightPrices.find((w) => w.weight === lastOrderedWeight) ||
              product.weightPrices[0];

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 text-gray-900 border border-emerald-100 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between group relative"
              >
                <div>
                  {/* Top Restock Status Badge */}
                  <div className="flex items-center justify-between gap-1 mb-2">
                    {isDueForRestock ? (
                      <span className="bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-black px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Zap className="w-3 h-3 text-[#FF6F00] fill-current" />
                        <span>
                          {lang === 'ta'
                            ? `மீண்டும் வாங்க வேண்டிய நேரம்!`
                            : `Time to Restock!`}
                        </span>
                      </span>
                    ) : (
                      <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Clock className="w-3 h-3 text-emerald-600" />
                        <span>
                          {lang === 'ta' ? 'வழக்கமான கொள்முதல்' : 'Regular Restock'}
                        </span>
                      </span>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`p-1.5 rounded-full transition-colors ${
                        isWishlisted
                          ? 'text-rose-500 bg-rose-50'
                          : 'text-gray-400 hover:text-rose-500 hover:bg-gray-100'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Image & Product Title */}
                  <div className="flex gap-3 items-center mb-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200/80">
                      <img
                        src={product.images[0]}
                        alt={product.nameEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-black text-gray-900 line-clamp-2 leading-snug group-hover:text-[#1B5E20] transition-colors">
                        {lang === 'ta' ? product.nameTa : product.nameEn}
                      </h4>
                      <div className="text-[11px] font-black text-[#FF6F00] mt-1 flex items-baseline gap-1">
                        <span>Rs. {wp?.price}</span>
                        <span className="text-[10px] text-gray-400 font-normal">
                          / {lastOrderedWeight}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Consumption Cycle Progress Bar */}
                  <div className="bg-gray-50 border border-gray-200/80 rounded-xl p-2 mb-3 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-gray-600 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-gray-400" />
                        {hasUserPurchases
                          ? lang === 'ta'
                            ? `முந்தைய கொள்முதல்: ${daysElapsed} நாட்களுக்கு முன்`
                            : `Ordered: ${daysElapsed}d ago`
                          : lang === 'ta'
                          ? `சராசரி பயன்பாடு: ~${avgCycleDays} நாட்கள்`
                          : `Avg Cycle: ~${avgCycleDays} Days`}
                      </span>
                      <span className={consumptionPercent >= 75 ? 'text-amber-600 font-black' : 'text-emerald-700 font-extrabold'}>
                        {consumptionPercent}%
                      </span>
                    </div>

                    <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          consumptionPercent >= 75
                            ? 'bg-gradient-to-r from-amber-500 to-[#FF6F00]'
                            : 'bg-gradient-to-r from-emerald-500 to-green-600'
                        }`}
                        style={{ width: `${consumptionPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* 1-Tap Re-Order Button */}
                <button
                  onClick={(e) => handleQuickReorder(item, e)}
                  disabled={isRecentlyAdded}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-2xs ${
                    isRecentlyAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#1B5E20] hover:bg-emerald-800 text-white hover:shadow-xs active:scale-98'
                  }`}
                >
                  {isRecentlyAdded ? (
                    <>
                      <Check className="w-4 h-4 text-amber-300" />
                      <span>{lang === 'ta' ? 'கார்ட்டில் சேர்க்கப்பட்டது!' : 'Added to Cart!'}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                      <span>
                        {lang === 'ta'
                          ? `1-க்ளிக் மறுஆர்டர் (${lastOrderedWeight})`
                          : `1-Tap Re-Order (${lastOrderedWeight})`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
