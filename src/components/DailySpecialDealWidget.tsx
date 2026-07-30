import React, { useState, useEffect } from 'react';
import {
  Clock,
  Flame,
  Zap,
  Bell,
  ShoppingBag,
  Sparkles,
  Check,
  ChevronRight,
  Gift,
  Timer,
  Tag,
  Volume2,
} from 'lucide-react';
import { Product, Language, NotificationItem, WeightOption } from '../types';

interface DailySpecialDealWidgetProps {
  products: Product[];
  lang: Language;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, selectedWeight: WeightOption, quantity?: number) => void;
  onTriggerNotification: (notification: NotificationItem, toastMsg?: { titleTa: string; titleEn: string; messageTa: string; messageEn: string; productId?: string }) => void;
}

export const DailySpecialDealWidget: React.FC<DailySpecialDealWidgetProps> = ({
  products,
  lang,
  onSelectProduct,
  onAddToCart,
  onTriggerNotification,
}) => {
  // Timer state - 4 hours 30 mins default flash deal countdown
  const INITIAL_SECONDS = 4 * 3600 + 30 * 60 + 15; // 4h 30m 15s
  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const saved = localStorage.getItem('tp_vv_flash_timer');
    if (saved) {
      const parsed = parseInt(saved, 10);
      return isNaN(parsed) || parsed <= 0 ? INITIAL_SECONDS : parsed;
    }
    return INITIAL_SECONDS;
  });

  const [isAlertSubscribed, setIsAlertSubscribed] = useState<boolean>(() => {
    return localStorage.getItem('tp_vv_flash_subscribed') === 'true';
  });

  const [claimedPercent] = useState<number>(84);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});
  const [showTriggerSuccess, setShowTriggerSuccess] = useState<boolean>(false);

  // Countdown timer effect
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Timer reached 0! Trigger Flash Sale Notification
          triggerFlashSaleStartedNotification();
          return INITIAL_SECONDS; // Loop back
        }
        const nextVal = prev - 1;
        localStorage.setItem('tp_vv_flash_timer', nextVal.toString());
        return nextVal;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Format time display
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const pad = (num: number) => num.toString().padStart(2, '0');

  // Trigger Flash Sale Notification helper
  const triggerFlashSaleStartedNotification = () => {
    const notif: NotificationItem = {
      id: `notif-flash-${Date.now()}`,
      titleTa: `⚡ மின்னல் சலுகை தொடக்கம்!`,
      titleEn: `⚡ Flash Sale Live Now!`,
      messageTa: `யாழ்ப்பாணக் கருவாடு, வறுத்த மிளகாய்த்தூள் மற்றும் பொன்னி அரிசிக்கு 35% வரை தள்ளுபடி கிடைக்கிறது!`,
      messageEn: `Up to 35% OFF on Jaffna Dry Fish, Dark Roasted Chili Powder & Ponni Rice for the next 4 hours!`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'offer',
    };

    const toastMsg = {
      titleTa: notif.titleTa,
      titleEn: notif.titleEn,
      messageTa: notif.messageTa,
      messageEn: notif.messageEn,
    };

    onTriggerNotification(notif, toastMsg);
    setShowTriggerSuccess(true);
    setTimeout(() => setShowTriggerSuccess(false), 4000);
  };

  const handleToggleSubscribeAlert = () => {
    const nextState = !isAlertSubscribed;
    setIsAlertSubscribed(nextState);
    localStorage.setItem('tp_vv_flash_subscribed', nextState ? 'true' : 'false');

    if (nextState) {
      const notif: NotificationItem = {
        id: `notif-sub-${Date.now()}`,
        titleTa: `🔔 சலுகை எச்சரிக்கை பதிவு செய்யப்பட்டது!`,
        titleEn: `🔔 Flash Deal Notification Subscribed!`,
        messageTa: `அடுத்த சிறப்பு மின்னல் சலுகை தொடங்கும் போது உங்களுக்கு உடனடியாக அறிவிக்கப்படும்.`,
        messageEn: `You will be immediately notified as soon as the next Jaffna flash sale goes live.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        type: 'offer',
      };

      onTriggerNotification(notif, {
        titleTa: notif.titleTa,
        titleEn: notif.titleEn,
        messageTa: notif.messageTa,
        messageEn: notif.messageEn,
      });
    }
  };

  const handleQuickAdd = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultWeight = p.weightPrices[0]?.weight || '1kg';
    onAddToCart(p, defaultWeight, 1);

    setAddedItemIds((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [p.id]: false }));
    }, 2000);
  };

  // Select top featured deal items
  const dealProducts = products.filter((p) => p.isTodayOffer || p.discountPercent).slice(0, 4);
  const featuredDealProducts = dealProducts.length > 0 ? dealProducts : products.slice(0, 4);

  return (
    <div className="mx-4 my-6">
      <div className="bg-gradient-to-br from-[#1B5E20] via-[#144718] to-[#0A2E0D] rounded-3xl p-5 md:p-6 text-white shadow-xl border-2 border-amber-500/30 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/15">
          {/* Title & Badge */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                <Flame className="w-3.5 h-3.5 fill-white text-white animate-bounce" />
                <span>{lang === 'ta' ? 'இன்றைய சிறப்புச் சலுகை' : 'Daily Flash Deal'}</span>
              </span>

              <span className="bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-400/30 flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
                <span>{lang === 'ta' ? '35% வரை தள்ளுபடி' : 'Up to 35% OFF'}</span>
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>
                {lang === 'ta'
                  ? 'யாழ்ப்பாண பிரத்யேக மளிகைப் பொருட்கள் மின்னல் சலுகை!'
                  : 'Jaffna Premium Essentials Flash Sale!'}
              </span>
            </h3>
            <p className="text-xs text-emerald-200 font-medium">
              {lang === 'ta'
                ? 'தூய நல்லெண்ணெய், வறுத்த மிளகாய்த்தூள் மற்றும் கட்டுக்கருவாடு பிரத்யேக தள்ளுபடி விலையில்!'
                : 'Limited stock available at direct island factory prices. Order before timer expires!'}
            </p>
          </div>

          {/* COUNTDOWN TIMER WIDGET */}
          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <div className="text-[10px] font-black uppercase text-amber-300 tracking-wider flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <span>{lang === 'ta' ? 'முடிவடைய மீதமுள்ள நேரம்:' : 'Offer Ends In:'}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Hours */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-2xl text-center min-w-[50px] shadow-inner">
                <span className="text-xl font-black text-amber-400 tracking-wider block leading-none">
                  {pad(hours)}
                </span>
                <span className="text-[9px] font-bold text-gray-300 uppercase block mt-1">
                  {lang === 'ta' ? 'மணி' : 'HRS'}
                </span>
              </div>

              <span className="text-xl font-black text-amber-400 animate-pulse">:</span>

              {/* Minutes */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-2xl text-center min-w-[50px] shadow-inner">
                <span className="text-xl font-black text-amber-400 tracking-wider block leading-none">
                  {pad(minutes)}
                </span>
                <span className="text-[9px] font-bold text-gray-300 uppercase block mt-1">
                  {lang === 'ta' ? 'நிமி' : 'MIN'}
                </span>
              </div>

              <span className="text-xl font-black text-amber-400 animate-pulse">:</span>

              {/* Seconds */}
              <div className="bg-amber-500/20 backdrop-blur-md border border-amber-400/40 px-3 py-1.5 rounded-2xl text-center min-w-[50px] shadow-inner">
                <span className="text-xl font-black text-amber-300 tracking-wider block leading-none">
                  {pad(seconds)}
                </span>
                <span className="text-[9px] font-bold text-amber-200 uppercase block mt-1">
                  {lang === 'ta' ? 'விநாடி' : 'SEC'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Claimed Progress Bar & Trigger Notification Bar */}
        <div className="my-4 bg-white/10 rounded-2xl p-3 border border-white/15 flex flex-wrap items-center justify-between gap-3">
          {/* Progress Bar */}
          <div className="flex-1 min-w-[200px] space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-amber-300 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                <span>
                  {lang === 'ta'
                    ? `${claimedPercent}% சலுகை பயன்படுத்தப்பட்டுள்ளது`
                    : `${claimedPercent}% Deals Claimed Already`}
                </span>
              </span>
              <span className="text-emerald-200 text-[11px]">
                {lang === 'ta' ? 'வேகமாக முடிகிறது!' : 'Hurry, limited stock!'}
              </span>
            </div>

            <div className="w-full h-2.5 bg-black/30 rounded-full overflow-hidden p-0.5 border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-300 rounded-full transition-all duration-500 relative"
                style={{ width: `${claimedPercent}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
              </div>
            </div>
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Manual Trigger Flash Sale Alert */}
            <button
              type="button"
              onClick={triggerFlashSaleStartedNotification}
              className="bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 font-black text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-md transition-all border border-amber-300"
              title={lang === 'ta' ? 'மின்னல் அறிவிப்பு அனுப்பு' : 'Trigger Instant Flash Alert'}
            >
              <Zap className="w-3.5 h-3.5 fill-slate-950" />
              <span>{lang === 'ta' ? 'அறிவிப்பு சோதிக்க' : 'Test Flash Alert'}</span>
            </button>

            {/* Subscribe Alert Toggle */}
            <button
              type="button"
              onClick={handleToggleSubscribeAlert}
              className={`px-3 py-2 rounded-xl font-black text-xs flex items-center gap-1.5 border transition-all active:scale-95 ${
                isAlertSubscribed
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
              }`}
            >
              <Bell className={`w-3.5 h-3.5 ${isAlertSubscribed ? 'fill-white' : ''}`} />
              <span>
                {isAlertSubscribed
                  ? lang === 'ta'
                    ? 'எச்சரிக்கை பதிவு செய்யப்பட்டுள்ளது'
                    : 'Alert Subscribed'
                  : lang === 'ta'
                  ? 'சலுகை எச்சரிக்கை பதிவு செய்'
                  : 'Notify Me'}
              </span>
            </button>
          </div>
        </div>

        {showTriggerSuccess && (
          <div className="mb-4 bg-amber-400 text-slate-950 text-xs font-black p-2.5 rounded-xl border border-amber-300 flex items-center gap-2 shadow-sm animate-fadeIn">
            <Sparkles className="w-4 h-4 shrink-0 text-slate-900" />
            <span>
              {lang === 'ta'
                ? 'மின்னல் சலுகை அறிவிப்பு உங்கள் முகப்பிற்கு அனுப்பப்பட்டது!'
                : 'Flash Sale notification triggered & posted to your app inbox!'}
            </span>
          </div>
        )}

        {/* FEATURED DEAL PRODUCTS CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {featuredDealProducts.map((product) => {
            const firstVariant = product.weightPrices[0];
            const originalPrice = Math.round(firstVariant.price * 1.25); // Simulated original MSRP
            const isAdded = !!addedItemIds[product.id];

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="bg-white text-gray-900 rounded-2xl p-3 border border-amber-200/80 shadow-md hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden"
              >
                {/* Sale Badge */}
                <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-red-600 to-[#FF6F00] text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-sm flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  <span>
                    {product.discountPercent
                      ? `${product.discountPercent}% OFF`
                      : '20% OFF'}
                  </span>
                </div>

                {/* Product Image */}
                <div className="relative aspect-4/3 rounded-xl overflow-hidden mb-2 bg-gray-100">
                  <img
                    src={product.images[0]}
                    alt={product.nameEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold text-[#1B5E20] uppercase tracking-wider block">
                      {product.weightPrices[0]?.weight || '1kg'}
                    </span>
                    <h4 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-[#1B5E20] transition-colors">
                      {lang === 'ta' ? product.nameTa : product.nameEn}
                    </h4>
                  </div>

                  {/* Pricing */}
                  <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-black text-[#1B5E20]">
                          Rs. {firstVariant.price}
                        </span>
                        <span className="text-[11px] text-gray-400 line-through">
                          Rs. {originalPrice}
                        </span>
                      </div>
                    </div>

                    {/* Quick Add Button */}
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(product, e)}
                      className={`px-2.5 py-1.5 rounded-xl font-black text-[11px] flex items-center gap-1 shadow-xs transition-all ${
                        isAdded
                          ? 'bg-emerald-600 text-white scale-105'
                          : 'bg-[#FF6F00] hover:bg-amber-600 text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{lang === 'ta' ? 'சேர்க்கப்பட்டது' : 'Added'}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{lang === 'ta' ? 'வாங்கு' : 'Claim'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
