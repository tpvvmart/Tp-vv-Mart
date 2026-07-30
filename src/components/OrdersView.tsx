import React, { useState } from 'react';
import {
  Package,
  Clock,
  CheckCircle2,
  Truck,
  AlertCircle,
  MessageSquare,
  MapPin,
  XCircle,
  Check,
  Star,
  Search,
  X,
  Filter,
  Calendar,
  Send,
  ThumbsUp,
  Phone,
  Navigation,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Info,
  ShieldCheck,
  Building,
  ShoppingBag,
  Zap,
  Copy,
  ArrowRight,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { Order, OrderStatus, Language, DeliveryFeedback, Product, WeightOption } from '../types';
import { DELIVERY_AREAS, INITIAL_PRODUCTS } from '../data/mockData';

interface OrdersViewProps {
  orders: Order[];
  products?: Product[];
  lang: Language;
  onExploreProducts: () => void;
  onSelectProductForReview?: (productId: string) => void;
  onSubmitDeliveryFeedback?: (orderId: string, feedback: DeliveryFeedback) => void;
  onUpdateOrderStatus?: (orderId: string, status: OrderStatus) => void;
  onAddToCart?: (product: Product, weight: WeightOption, quantity: number) => void;
  onOpenCart?: () => void;
}

const TRACKING_STEPS = [
  {
    key: 'Confirmed',
    stepNumber: 1,
    labelTa: 'உறுதி செய்யப்பட்டது',
    labelEn: 'Confirmed',
    subTa: 'ஆர்டர் உறுதி செய்யப்பட்டது',
    subEn: 'Order Confirmed',
    icon: CheckCircle2,
    detailTa: 'ஆர்டர் TP VV Mart அமைப்பில் பெறப்பட்டு, இருப்பு சரிபார்க்கப்பட்டு வெற்றிகரமாக உறுதி செய்யப்பட்டது.',
    detailEn: 'Order successfully logged and confirmed in TP VV Mart system. Stock items reserved.',
    hubLocationTa: 'TP VV பிரதான மையம், யாழ்ப்பாணம்',
    hubLocationEn: 'TP VV Central Store, Jaffna',
    actionNoteTa: 'ஆர்டரை மாற்றியமைக்க வாட்ஸ்அப் உதவிமையத்தை தொடர்புகொள்ளலாம்.',
    actionNoteEn: 'You can update delivery address or items via WhatsApp hotline.',
  },
  {
    key: 'Processing',
    stepNumber: 2,
    labelTa: 'தயாராகிறது',
    labelEn: 'Processing',
    subTa: 'தர சரிபார்ப்பு & பேக்கிங்',
    subEn: 'Packing & Quality Check',
    icon: Package,
    detailTa: 'புதிய மளிகை மற்றும் உலர் பொருட்கள் தர பரிசோதனை செய்யப்பட்டு, துல்லியமாக எடையிடப்பட்டு பேக் செய்யப்படுகின்றன.',
    detailEn: 'Fresh groceries & dry goods inspected for quality, weighed, and sealed securely for dispatch.',
    hubLocationTa: 'பேக்கிங் & தரக்கட்டுப்பாட்டு பிரிவு',
    hubLocationEn: 'Packing & Quality Check Division',
    actionNoteTa: 'எங்கள் பணியாளர்கள் எடையையும் புதிய தன்மையையும் சரிபார்க்கின்றனர்.',
    actionNoteEn: 'Staff verifying exact weight and freshness before sealing.',
  },
  {
    key: 'Out for Delivery',
    stepNumber: 3,
    labelTa: 'விநியோகத்தில்',
    labelEn: 'Out for Delivery',
    subTa: 'வாகனம் புறப்பட்டது',
    subEn: 'Rider En Route',
    icon: Truck,
    detailTa: 'ஆர்டர் தீவுப்பகுதி பிரத்தியேக விநியோக வாகனத்தில் ஏற்றப்பட்டு உங்கள் முகவரியை நோக்கி வருகிறது.',
    detailEn: 'Order dispatched with TP VV Island Express Rider. En route directly to your address.',
    hubLocationTa: 'தீவுப்பகுதி விநியோகப் பாதை',
    hubLocationEn: 'Island Region Delivery Route',
    actionNoteTa: 'வாகன ஓட்டுனர் வருகைக்கு முன் உங்களைத் தொலைபேசியில் தொடர்புகொள்வார்.',
    actionNoteEn: 'Delivery rider will call your mobile number prior to arrival.',
  },
  {
    key: 'Delivered',
    stepNumber: 4,
    labelTa: 'வழங்கப்பட்டது',
    labelEn: 'Delivered',
    subTa: 'ஆர்டர் நிறைவடைந்தது',
    subEn: 'Order Completed',
    icon: CheckCircle2,
    detailTa: 'பொருட்கள் உங்களிடம் ஒப்படைக்கப்பட்டு, பணம் மற்றும் பெறுகை உறுதி செய்யப்பட்டது.',
    detailEn: 'Order successfully delivered to customer address. Handover & payment confirmed.',
    hubLocationTa: 'வாடிக்கையாளர் முகவரி',
    hubLocationEn: 'Customer Delivery Address',
    actionNoteTa: 'உங்கள் விநியோக அனுபவத்தை கீழே உள்ள படிவத்தில் மதிப்பிடலாம்!',
    actionNoteEn: 'Please rate your delivery experience using the feedback card below!',
  },
];

interface DeliveryFeedbackFormProps {
  orderId: string;
  lang: Language;
  onSubmit?: (orderId: string, feedback: DeliveryFeedback) => void;
}

const DeliveryFeedbackForm: React.FC<DeliveryFeedbackFormProps> = ({
  orderId,
  lang,
  onSubmit,
}) => {
  const [speedRating, setSpeedRating] = useState(5);
  const [serviceRating, setServiceRating] = useState(5);
  const [conditionRating, setConditionRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const overall = Math.round(((speedRating + serviceRating + conditionRating) / 3) * 10) / 10;
    const feedback: DeliveryFeedback = {
      speedRating,
      serviceRating,
      conditionRating,
      overallRating: overall,
      comments: comment.trim() || undefined,
      submittedAt: new Date().toLocaleDateString(lang === 'ta' ? 'ta-LK' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    if (onSubmit) {
      onSubmit(orderId, feedback);
    }
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="mx-4 my-3 p-4 bg-emerald-50 border border-emerald-200/90 rounded-2xl text-center space-y-1.5 animate-fadeIn">
        <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto font-black text-lg shadow-xs">
          ✓
        </div>
        <h5 className="font-extrabold text-xs text-emerald-950">
          {lang === 'ta' ? 'மிக்க நன்றி! உங்கள் கருத்து பதிவு செய்யப்பட்டது.' : 'Thank you! Your delivery rating has been submitted.'}
        </h5>
        <p className="text-[11px] text-emerald-800 font-medium">
          {lang === 'ta'
            ? 'உங்கள் கருத்து எங்கள் சேவைத் தரத்தை மேலும் உயர்த்த உதவும்.'
            : 'Your feedback helps us continuously improve our delivery service!'}
        </p>
      </div>
    );
  }

  const overall = Math.round(((speedRating + serviceRating + conditionRating) / 3) * 10) / 10;

  return (
    <div className="mx-4 my-3 p-4 bg-gradient-to-br from-amber-50/90 via-orange-50/50 to-amber-100/60 border-2 border-amber-300/80 rounded-2xl shadow-2xs">
      <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-amber-200/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black shadow-xs shrink-0">
            <Star className="w-4 h-4 fill-current text-white" />
          </div>
          <div>
            <h5 className="text-xs font-black text-amber-950 uppercase tracking-wider">
              {lang === 'ta' ? 'விநியோக அனுபவத்தை மதிப்பிடுக' : 'Rate Your Delivery Experience'}
            </h5>
            <p className="text-[11px] text-amber-900 font-bold">
              {lang === 'ta'
                ? 'வேகம், சேவை மற்றும் பொருட்களின் நிலையை 5-நட்சத்திர அளவில் மதிப்பிடுக'
                : 'Rate speed, service & item condition on a 5-star scale'}
            </p>
          </div>
        </div>

        <div className="bg-amber-400 text-amber-950 font-black text-xs px-2.5 py-1 rounded-xl shadow-2xs flex items-center gap-1 border border-amber-300 shrink-0">
          <span>{overall.toFixed(1)}</span>
          <Star className="w-3.5 h-3.5 fill-amber-950 text-amber-950" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5">
        {/* Rating Row 1: Speed */}
        <div className="flex flex-wrap items-center justify-between bg-white/90 p-2.5 rounded-xl border border-amber-200/80 gap-2">
          <div>
            <span className="text-xs font-bold text-gray-900 block">
              ⚡ {lang === 'ta' ? 'விநியோக வேகம்' : 'Delivery Speed'}
            </span>
            <span className="text-[10px] text-gray-500 font-medium">
              {lang === 'ta' ? 'நேரத்திற்கு வந்து சேர்ந்ததா?' : 'Delivered on time?'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setSpeedRating(star)}
                className="p-1 hover:scale-110 active:scale-95 transition-transform"
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= speedRating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300 hover:text-amber-200'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Rating Row 2: Service */}
        <div className="flex flex-wrap items-center justify-between bg-white/90 p-2.5 rounded-xl border border-amber-200/80 gap-2">
          <div>
            <span className="text-xs font-bold text-gray-900 block">
              🤝 {lang === 'ta' ? 'ஊழியர் சேவை' : 'Delivery Agent Service'}
            </span>
            <span className="text-[10px] text-gray-500 font-medium">
              {lang === 'ta' ? 'பணிவான அணுகுமுறை' : 'Polite & professional behavior'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setServiceRating(star)}
                className="p-1 hover:scale-110 active:scale-95 transition-transform"
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= serviceRating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300 hover:text-amber-200'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Rating Row 3: Item Condition */}
        <div className="flex flex-wrap items-center justify-between bg-white/90 p-2.5 rounded-xl border border-amber-200/80 gap-2">
          <div>
            <span className="text-xs font-bold text-gray-900 block">
              📦 {lang === 'ta' ? 'பொருட்களின் நிலை & பேக்கிங்' : 'Item Condition & Packaging'}
            </span>
            <span className="text-[10px] text-gray-500 font-medium">
              {lang === 'ta' ? 'பாதுகாப்பான பேக்கிங்' : 'Clean & fresh condition'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setConditionRating(star)}
                className="p-1 hover:scale-110 active:scale-95 transition-transform"
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= conditionRating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300 hover:text-amber-200'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comment Text Area */}
        <div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={
              lang === 'ta'
                ? 'கூடுதல் கருத்துக்கள் அல்லது ஆலோசனைகள் (விருப்பத்தேர்வு)...'
                : 'Any additional notes or feedback for our delivery team (optional)...'
            }
            rows={2}
            className="w-full text-xs p-2.5 rounded-xl border border-amber-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-500 to-[#FF6F00] hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 active:scale-98"
        >
          <Send className="w-3.5 h-3.5 fill-current" />
          <span>
            {lang === 'ta' ? 'விநியோக மதிப்பீட்டைச் சமர்ப்பிக்க' : 'Submit Delivery Rating'}
          </span>
        </button>
      </form>
    </div>
  );
};

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  products = INITIAL_PRODUCTS,
  lang,
  onExploreProducts,
  onSelectProductForReview,
  onSubmitDeliveryFeedback,
  onUpdateOrderStatus,
  onAddToCart,
  onOpenCart,
}) => {
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');

  // Interactive Timeline States
  const [selectedStepMap, setSelectedStepMap] = useState<Record<string, number>>({});
  const [simulatedStatusMap, setSimulatedStatusMap] = useState<Record<string, OrderStatus>>({});
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  // Re-order notification state
  const [reorderMessageMap, setReorderMessageMap] = useState<
    Record<string, { text: string; isError: boolean; isPartial: boolean }>
  >({});

  const handleReorderOrder = (order: Order) => {
    if (!onAddToCart) return;

    let addedItemsCount = 0;
    let outOfStockCount = 0;

    order.items.forEach((item) => {
      // Find matching product in current products catalog
      const catalogProduct = products.find((p) => p.id === item.productId);

      if (catalogProduct && catalogProduct.inStock) {
        // Find if requested weight exists, otherwise fallback to first weight price option
        const targetWeight =
          catalogProduct.weightPrices.find((wp) => wp.weight === item.weight)?.weight ||
          catalogProduct.weightPrices[0]?.weight ||
          ('1kg' as WeightOption);

        onAddToCart(catalogProduct, targetWeight as WeightOption, item.quantity || 1);
        addedItemsCount++;
      } else {
        outOfStockCount++;
      }
    });

    if (addedItemsCount > 0) {
      const msg =
        outOfStockCount > 0
          ? lang === 'ta'
            ? `கூடையில் ${addedItemsCount} பொருட்கள் சேர்க்கப்பட்டன! (${outOfStockCount} பொருள் இருப்பில் இல்லை)`
            : `${addedItemsCount} item(s) added to cart! (${outOfStockCount} item(s) out of stock)`
          : lang === 'ta'
          ? `அனைத்து ${addedItemsCount} பொருட்களும் வெற்றிகரமாக கூடையில் சேர்க்கப்பட்டன!`
          : `All ${addedItemsCount} item(s) added back to cart successfully!`;

      setReorderMessageMap((prev) => ({
        ...prev,
        [order.id]: { text: msg, isError: false, isPartial: outOfStockCount > 0 },
      }));

      if (onOpenCart) {
        onOpenCart();
      }
    } else {
      const msg =
        lang === 'ta'
          ? 'மன்னிக்கவும்! இந்த ஆர்டரின் பொருட்கள் எதுவும் தற்போது இருப்பில் இல்லை.'
          : 'Sorry! None of the items from this order are currently in stock.';

      setReorderMessageMap((prev) => ({
        ...prev,
        [order.id]: { text: msg, isError: true, isPartial: false },
      }));
    }

    setTimeout(() => {
      setReorderMessageMap((prev) => {
        const next = { ...prev };
        delete next[order.id];
        return next;
      });
    }, 4500);
  };

  const handleAdvanceStatus = (order: Order, currentEffectiveStatus: OrderStatus) => {
    let nextStatus: OrderStatus = currentEffectiveStatus;
    if (currentEffectiveStatus === 'Pending') nextStatus = 'Confirmed';
    else if (currentEffectiveStatus === 'Confirmed') nextStatus = 'Processing';
    else if (currentEffectiveStatus === 'Processing') nextStatus = 'Out for Delivery';
    else if (currentEffectiveStatus === 'Out for Delivery') nextStatus = 'Delivered';

    setSimulatedStatusMap((prev) => ({
      ...prev,
      [order.id]: nextStatus,
    }));

    if (onUpdateOrderStatus) {
      onUpdateOrderStatus(order.id, nextStatus);
    }
  };

  const getEffectiveStatus = (order: Order): OrderStatus => {
    return simulatedStatusMap[order.id] || order.status;
  };

  const getStatusColorInfo = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return {
          badgeBg: 'bg-amber-100 text-amber-950 border-amber-400 shadow-2xs font-black',
          dotBg: 'bg-amber-500',
          gradientBar: 'from-amber-400 via-yellow-400 to-amber-500',
          icon: Clock,
          labelTa: 'காத்திருக்கிறது (Pending)',
          labelEn: 'Pending',
          stepIndex: 0,
        };
      case 'Confirmed':
        return {
          badgeBg: 'bg-blue-100 text-blue-950 border-blue-400 shadow-2xs font-black',
          dotBg: 'bg-blue-600',
          gradientBar: 'from-blue-400 to-indigo-600',
          icon: CheckCircle2,
          labelTa: 'உறுதி செய்யப்பட்டது (Confirmed)',
          labelEn: 'Confirmed',
          stepIndex: 1,
        };
      case 'Processing':
        return {
          badgeBg: 'bg-purple-100 text-purple-950 border-purple-400 shadow-2xs font-black',
          dotBg: 'bg-purple-600',
          gradientBar: 'from-purple-400 to-indigo-600',
          icon: Package,
          labelTa: 'தயாராகிறது (Preparing)',
          labelEn: 'Preparing / Packing',
          stepIndex: 1,
        };
      case 'Out for Delivery':
        return {
          badgeBg: 'bg-orange-500 text-white border-orange-600 shadow-xs font-black',
          dotBg: 'bg-amber-300',
          gradientBar: 'from-amber-500 via-orange-500 to-red-500',
          icon: Truck,
          labelTa: 'விநியோகத்தில் (Delivering)',
          labelEn: 'Delivering',
          stepIndex: 2,
        };
      case 'Delivered':
        return {
          badgeBg: 'bg-emerald-100 text-emerald-950 border-emerald-400 shadow-2xs font-black',
          dotBg: 'bg-emerald-600',
          gradientBar: 'from-emerald-400 to-green-600',
          icon: CheckCircle2,
          labelTa: 'வழங்கப்பட்டது (Delivered)',
          labelEn: 'Delivered',
          stepIndex: 3,
        };
      case 'Cancelled':
        return {
          badgeBg: 'bg-rose-100 text-rose-950 border-rose-300 shadow-2xs font-black',
          dotBg: 'bg-rose-600',
          gradientBar: 'from-rose-400 to-red-600',
          icon: XCircle,
          labelTa: 'ரத்து செய்யப்பட்டது (Cancelled)',
          labelEn: 'Cancelled',
          stepIndex: -1,
        };
      default:
        return {
          badgeBg: 'bg-gray-100 text-gray-800 border-gray-300 font-bold',
          dotBg: 'bg-gray-400',
          gradientBar: 'from-gray-300 to-gray-500',
          icon: AlertCircle,
          labelTa: status,
          labelEn: status,
          stepIndex: 0,
        };
    }
  };

  const handleInquireOrder = (order: Order) => {
    const status = getEffectiveStatus(order);
    const text = `Hi TP VV MART! I would like to inquire about my Order #${order.id}.
Status: ${status}
Customer Name: ${order.customer.name}
Total: Rs. ${order.grandTotal}

Could you please update me on delivery time? Thank you!`;

    window.open(`https://wa.me/94774316842?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareOrderDetails = (order: Order) => {
    const itemsText = order.items
      .map(
        (item, idx) =>
          `${idx + 1}. ${lang === 'ta' ? item.productNameTa : item.productNameEn} (${item.weight}) x${item.quantity} = Rs.${item.totalPrice}`
      )
      .join('\n');

    const effectiveStatus = getEffectiveStatus(order);

    const message =
      lang === 'ta'
        ? `🛒 *TP VV MART - மளிகை ஆர்டர் விபரம்*\n\n` +
          `📋 *ஆர்டர் எண்:* ${order.id}\n` +
          `📅 *தேதி:* ${order.date}\n` +
          `👤 *வாடிக்கையாளர்:* ${order.customer.name} (${order.customer.area})\n` +
          `📍 *முகவரி:* ${order.customer.address}\n\n` +
          `📦 *பொருட்கள் பட்டியல்:*\n${itemsText}\n\n` +
          `💰 *மொத்தத் தொகை:* Rs. ${order.grandTotal.toLocaleString()}\n` +
          `🚚 *தற்போதைய நிலை:* ${effectiveStatus}\n\n` +
          `குடும்பத்தினர் மளிகைப் பொருட்களைப் பெற்றுக்கொள்ளவும் சரிபார்க்கவும் பகிரப்பட்டது! 🛍️`
        : `🛒 *TP VV MART - Grocery Order Summary*\n\n` +
          `📋 *Order ID:* ${order.id}\n` +
          `📅 *Date:* ${order.date}\n` +
          `👤 *Customer:* ${order.customer.name} (${order.customer.area})\n` +
          `📍 *Delivery Address:* ${order.customer.address}\n\n` +
          `📦 *Items Ordered:*\n${itemsText}\n\n` +
          `💰 *Total Amount:* Rs. ${order.grandTotal.toLocaleString()}\n` +
          `🚚 *Status:* ${effectiveStatus}\n\n` +
          `Shared for family grocery pickup & verification! 🛍️`;

    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const getEstimatedDeliveryDetails = (order: Order) => {
    const effectiveStatus = getEffectiveStatus(order);
    const areaInfo =
      DELIVERY_AREAS.find(
        (a) => a.name.toLowerCase() === (order.customer.area || '').toLowerCase()
      ) || DELIVERY_AREAS[0];

    if (effectiveStatus === 'Cancelled') {
      return {
        areaInfo,
        estimatedText: lang === 'ta' ? 'ரத்து செய்யப்பட்டது (N/A)' : 'Cancelled (N/A)',
        remainingTimeBadge: null,
      };
    }

    if (effectiveStatus === 'Delivered') {
      return {
        areaInfo,
        estimatedText:
          lang === 'ta'
            ? `வழங்கப்பட்டு விட்டது (${order.date})`
            : `Delivered successfully (${order.date})`,
        remainingTimeBadge:
          lang === 'ta' ? 'சேர்க்கப்பட்டுவிட்டது' : 'Delivered on Schedule',
      };
    }

    // Try parsing the order date
    let orderTimeMs = Date.parse(order.date.replace(' ', 'T'));
    if (isNaN(orderTimeMs)) {
      orderTimeMs = Date.now() - 30 * 60 * 1000; // default 30 mins ago
    }

    // Parse standard hours e.g. "2 - 3 Hours" -> min 2, max 3
    const parsedNums = areaInfo.estimatedTime.match(/\d+/g)?.map(Number) || [1, 2];
    const minHours = parsedNums[0] || 1;
    const maxHours = parsedNums[1] || parsedNums[0] || 2;

    const targetMin = new Date(orderTimeMs + minHours * 60 * 60 * 1000);
    const targetMax = new Date(orderTimeMs + maxHours * 60 * 60 * 1000);

    const formatTimeStr = (d: Date) =>
      d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const isToday = targetMin.toDateString() === new Date().toDateString();
    const dateLabel = isToday
      ? lang === 'ta'
        ? 'இன்று'
        : 'Today'
      : targetMin.toLocaleDateString(lang === 'ta' ? 'ta-LK' : 'en-US', {
          month: 'short',
          day: 'numeric',
        });

    const windowTimeStr = `${formatTimeStr(targetMin)} - ${formatTimeStr(targetMax)}`;
    const estimatedText = `${dateLabel}, ${windowTimeStr}`;

    // Calculate dynamic step timestamps for timeline step details
    const stepTimes = [
      formatTimeStr(new Date(orderTimeMs)),
      formatTimeStr(new Date(orderTimeMs + 15 * 60 * 1000)),
      formatTimeStr(new Date(orderTimeMs + 40 * 60 * 1000)),
      formatTimeStr(targetMin),
    ];

    let remainingMins = Math.max(10, Math.round((targetMin.getTime() - Date.now()) / (1000 * 60)));
    if (effectiveStatus === 'Out for Delivery') {
      remainingMins = Math.min(remainingMins, 25);
    }

    const remainingTimeBadge =
      lang === 'ta'
        ? `⏱️ ~${remainingMins} நிமிடங்களில் வந்து சேரும்`
        : `⏱️ Est. ~${remainingMins} mins remaining`;

    return {
      areaInfo,
      estimatedText,
      stepTimes,
      remainingTimeBadge,
    };
  };

  // Filter logic for Orders by date, product name, order ID, customer area
  const filteredOrders = orders.filter((order) => {
    const query = orderSearchQuery.toLowerCase().trim();

    const matchesStatus =
      selectedStatusFilter === 'ALL' || order.status === selectedStatusFilter;

    if (!query) return matchesStatus;

    const matchesId = order.id.toLowerCase().includes(query);
    const matchesDate = order.date.toLowerCase().includes(query);
    const matchesCustomer =
      order.customer.name.toLowerCase().includes(query) ||
      order.customer.area.toLowerCase().includes(query) ||
      order.customer.address.toLowerCase().includes(query);

    const matchesItems = order.items.some(
      (item) =>
        item.productNameTa.toLowerCase().includes(query) ||
        item.productNameEn.toLowerCase().includes(query) ||
        item.weight.toLowerCase().includes(query)
    );

    return matchesStatus && (matchesId || matchesDate || matchesCustomer || matchesItems);
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-black text-[#1B5E20] flex items-center gap-2">
            <Package className="w-6 h-6 text-[#FF6F00]" />
            <span>{lang === 'ta' ? 'எனது ஆர்டர்கள்' : 'My Orders'}</span>
            {orders.length > 0 && (
              <span className="text-xs font-bold bg-[#1B5E20]/10 text-[#1B5E20] px-2.5 py-0.5 rounded-full ml-1">
                {orders.length}
              </span>
            )}
          </h2>
          <p className="text-xs text-gray-500 font-medium mt-0.5">
            {lang === 'ta'
              ? 'உங்கள் கொள்முதல் தகவல்கள் & நேரலை விநியோக நிலை'
              : 'Track live order status, search items and delivery progress'}
          </p>
        </div>
      </div>

      {orders.length > 0 && (
        /* SEARCH BAR & STATUS FILTER CONTROLS */
        <div className="bg-white rounded-2xl p-3 border border-gray-200/90 shadow-xs mb-6 space-y-3">
          {/* Input Search Field */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 shrink-0" />
            <input
              type="text"
              value={orderSearchQuery}
              onChange={(e) => setOrderSearchQuery(e.target.value)}
              placeholder={
                lang === 'ta'
                  ? 'தேதி, பொருள் பெயர், அல்லது ஆர்டர் இலக்கம் மூலம் தேட...'
                  : 'Search by date, product name, or Order ID...'
              }
              className="w-full bg-gray-50/80 border border-gray-200 pl-10 pr-9 py-2.5 rounded-xl text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all placeholder:text-gray-400"
            />
            {orderSearchQuery && (
              <button
                onClick={() => setOrderSearchQuery('')}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-700 p-0.5 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Status Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-bold no-scrollbar">
            <span className="text-gray-400 flex items-center gap-1 mr-1 shrink-0">
              <Filter className="w-3 h-3" />
              <span>{lang === 'ta' ? 'வடிகட்டி:' : 'Filter:'}</span>
            </span>

            {[
              { id: 'ALL', labelTa: 'அனைத்தும்', labelEn: 'All' },
              { id: 'Pending', labelTa: 'காத்திருக்கிறது', labelEn: 'Pending' },
              { id: 'Processing', labelTa: 'தயாராகிறது', labelEn: 'Preparing' },
              { id: 'Out for Delivery', labelTa: 'விநியோகத்தில்', labelEn: 'Out for Delivery' },
              { id: 'Delivered', labelTa: 'வழங்கப்பட்டது', labelEn: 'Delivered' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedStatusFilter(f.id)}
                className={`px-3 py-1 rounded-full whitespace-nowrap transition-all border ${
                  selectedStatusFilter === f.id
                    ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-2xs'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {lang === 'ta' ? f.labelTa : f.labelEn}
              </button>
            ))}
          </div>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-gray-200 text-center shadow-sm">
          <div className="w-20 h-20 bg-green-50 text-[#1B5E20] rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            📦
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">
            {lang === 'ta' ? 'ஆர்டர்கள் எதுவும் இல்லை' : 'No Orders Found'}
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
            {lang === 'ta'
              ? 'நீங்கள் இன்னும் எந்த பொருட்களையும் ஆர்டர் செய்யவில்லை.'
              : 'You have not placed any orders yet. Explore our grocery collections!'}
          </p>
          <button
            onClick={onExploreProducts}
            className="bg-[#1B5E20] hover:bg-green-800 text-white font-bold px-6 py-3 rounded-2xl text-xs shadow-md transition-all"
          >
            {lang === 'ta' ? 'பொருட்களைப் பார்க்க' : 'Start Shopping'}
          </button>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-gray-200 text-center shadow-xs space-y-3">
          <Search className="w-10 h-10 text-gray-300 mx-auto" />
          <h3 className="text-base font-black text-gray-800">
            {lang === 'ta' ? 'தேடலுக்கு ஏற்ப ஆர்டர்கள் எதுவும் கிடைக்கவில்லை' : 'No Matching Orders Found'}
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {lang === 'ta'
              ? `"${orderSearchQuery}" தொடர்பான எந்த ஆர்டர்களும் கண்டறியப்படவில்லை. தயவுசெய்து வேறு சொல் அல்லது தேதியை முயற்சி செய்க.`
              : `No orders matched "${orderSearchQuery}". Try searching with a different product name, date, or order ID.`}
          </p>
          <button
            onClick={() => {
              setOrderSearchQuery('');
              setSelectedStatusFilter('ALL');
            }}
            className="bg-amber-100 text-[#FF6F00] font-black px-4 py-2 rounded-xl text-xs border border-amber-300 hover:bg-amber-200 transition-all inline-block"
          >
            {lang === 'ta' ? 'தேடலை அழிக்க' : 'Reset Search'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const effectiveStatus = getEffectiveStatus(order);
            const statusInfo = getStatusColorInfo(effectiveStatus);
            const StatusIcon = statusInfo.icon;
            const activeStepIndex = statusInfo.stepIndex;

            const { areaInfo, estimatedText, stepTimes, remainingTimeBadge } =
              getEstimatedDeliveryDetails(order);

            // Active step selected by user for detailed inspection (defaults to current active stage)
            const focusedStepIndex =
              selectedStepMap[order.id] !== undefined
                ? selectedStepMap[order.id]
                : Math.max(0, activeStepIndex >= 0 ? activeStepIndex : 0);

            const focusedStepData = TRACKING_STEPS[focusedStepIndex] || TRACKING_STEPS[0];
            const focusedStepTime = stepTimes ? stepTimes[focusedStepIndex] : order.date;

            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Top Status Gradient Bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${statusInfo.gradientBar}`} />

                {/* Header Row */}
                <div className="bg-gray-50/80 p-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-[#1B5E20]">
                        #{order.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(order.id);
                          setCopiedOrderId(order.id);
                          setTimeout(() => setCopiedOrderId(null), 2000);
                        }}
                        className="text-gray-400 hover:text-gray-700 p-1 rounded-md hover:bg-gray-200/60 transition-colors"
                        title={lang === 'ta' ? 'இலக்கத்தை நகலெடு' : 'Copy Order ID'}
                      >
                        {copiedOrderId === order.id ? (
                          <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                            <Check className="w-3 h-3" />
                            {lang === 'ta' ? 'நகலெடுக்கப்பட்டது' : 'Copied'}
                          </span>
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <span className="text-xs text-gray-400 font-medium">
                        • {order.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6F00] shrink-0" />
                      <span>
                        {order.customer.area} ({order.customer.address})
                      </span>
                    </div>
                  </div>

                  {/* Status Indicator Pill & Live Sim Control */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold border ${statusInfo.badgeBg}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${statusInfo.dotBg} animate-pulse`} />
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{lang === 'ta' ? statusInfo.labelTa : statusInfo.labelEn}</span>
                    </span>

                    {/* Interactive Live Status Simulator Button */}
                    {effectiveStatus !== 'Delivered' && effectiveStatus !== 'Cancelled' && (
                      <button
                        type="button"
                        onClick={() => handleAdvanceStatus(order, effectiveStatus)}
                        className="bg-amber-50 hover:bg-amber-100 text-[#FF6F00] border border-amber-300 font-bold px-2.5 py-1 rounded-full text-[11px] flex items-center gap-1 shadow-2xs transition-all active:scale-95"
                        title={
                          lang === 'ta'
                            ? 'நேரலை விநியோக நிலையை சோதிக்க'
                            : 'Simulate next delivery stage'
                        }
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span className="hidden sm:inline">
                          {lang === 'ta' ? 'அடுத்த நிலை சோதிக்க' : 'Advance Stage'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* VISUAL INTERACTIVE ORDER TRACKING TIMELINE */}
                {effectiveStatus === 'Cancelled' ? (
                  <div className="mx-4 my-3 p-3 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs text-red-800 font-medium">
                    <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    <span>
                      {lang === 'ta'
                        ? 'இந்த ஆர்டர் ரத்து செய்யப்பட்டுள்ளது. மேலும் தகவலுக்கு எங்களை தொடர்பு கொள்ளவும்.'
                        : 'This order has been cancelled. Please contact helpline for details.'}
                    </span>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50/70 border-b border-gray-100 space-y-4">
                    {/* Stepper Header */}
                    <div className="flex items-center justify-between text-xs font-bold text-gray-700 px-1">
                      <span className="flex items-center gap-1.5 text-[#1B5E20]">
                        <Truck className="w-4 h-4 text-[#FF6F00]" />
                        <span>{lang === 'ta' ? 'ஊடாடும் ஆர்டர் காலவரிசை' : 'Interactive Order Timeline'}</span>
                      </span>
                      <span className="text-[11px] text-[#1B5E20] font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#FF6F00]" />
                        <span>
                          {lang === 'ta'
                            ? `தற்போதைய நிலை: ${Math.max(1, activeStepIndex + 1)} / 4`
                            : `Current Stage: ${Math.max(1, activeStepIndex + 1)} of 4`}
                        </span>
                      </span>
                    </div>

                    {/* Timeline Node Track */}
                    <div className="relative flex items-center justify-between max-w-2xl mx-auto px-2 pt-2 pb-1">
                      {/* Base Track Line */}
                      <div className="absolute left-8 right-8 top-5 h-1.5 bg-gray-200 -z-0 rounded-full" />

                      {/* Active Progress Fill Line */}
                      <div
                        className="absolute left-8 top-5 h-1.5 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] -z-0 rounded-full transition-all duration-500 shadow-2xs"
                        style={{
                          width:
                            activeStepIndex <= 0
                              ? '0%'
                              : `${(activeStepIndex / (TRACKING_STEPS.length - 1)) * 100}%`,
                          maxWidth: 'calc(100% - 4rem)',
                        }}
                      />

                      {TRACKING_STEPS.map((step, index) => {
                        const isCompleted = index < activeStepIndex;
                        const isCurrentActive = index === activeStepIndex;
                        const isFocused = index === focusedStepIndex;
                        const StepIcon = step.icon;

                        return (
                          <button
                            key={step.key}
                            type="button"
                            onClick={() =>
                              setSelectedStepMap((prev) => ({
                                ...prev,
                                [order.id]: index,
                              }))
                            }
                            className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                          >
                            {/* Step Node Button Badge */}
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                                isFocused
                                  ? 'ring-4 ring-amber-300 ring-offset-2 scale-110 shadow-md'
                                  : ''
                              } ${
                                isCompleted
                                  ? 'bg-[#1B5E20] border-[#1B5E20] text-white shadow-xs'
                                  : isCurrentActive
                                  ? 'bg-white border-[#FF6F00] text-[#FF6F00] shadow-md ring-2 ring-amber-200 scale-105'
                                  : 'bg-white border-gray-300 text-gray-400 hover:border-gray-400'
                              }`}
                            >
                              {isCompleted ? (
                                <Check className="w-5 h-5 stroke-[3]" />
                              ) : (
                                <StepIcon
                                  className={`w-4.5 h-4.5 ${
                                    isCurrentActive ? 'animate-bounce' : ''
                                  }`}
                                />
                              )}
                            </div>

                            {/* Step Text Labels */}
                            <div className="text-center mt-2.5 max-w-[70px] sm:max-w-[100px]">
                              <p
                                className={`text-[11px] leading-tight font-extrabold transition-colors ${
                                  isFocused
                                    ? 'text-[#FF6F00] underline decoration-amber-400 underline-offset-2'
                                    : isCurrentActive
                                    ? 'text-[#FF6F00]'
                                    : isCompleted
                                    ? 'text-[#1B5E20]'
                                    : 'text-gray-400'
                                }`}
                              >
                                {lang === 'ta' ? step.labelTa : step.labelEn}
                              </p>
                              <p className="text-[9px] text-gray-400 hidden sm:block mt-0.5">
                                {lang === 'ta' ? step.subTa : step.subEn}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* INTERACTIVE TIMELINE STEP INSPECTION PANEL */}
                    <div className="bg-white rounded-2xl p-4 border border-emerald-200/90 shadow-2xs space-y-3 animate-fadeIn">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-2xs ${
                              focusedStepIndex < activeStepIndex
                                ? 'bg-[#1B5E20]'
                                : focusedStepIndex === activeStepIndex
                                ? 'bg-[#FF6F00]'
                                : 'bg-slate-400'
                            }`}
                          >
                            #{focusedStepData.stepNumber}
                          </div>
                          <div>
                            <h4 className="text-xs font-black text-gray-900 flex items-center gap-2">
                              <span>
                                {lang === 'ta'
                                  ? focusedStepData.labelTa
                                  : focusedStepData.labelEn}
                              </span>
                              <span className="text-[10px] text-gray-500 font-bold bg-gray-100 px-2 py-0.5 rounded-full">
                                🕒 {focusedStepTime}
                              </span>
                            </h4>
                            <p className="text-[11px] text-gray-500 font-medium">
                              📍 {lang === 'ta' ? focusedStepData.hubLocationTa : focusedStepData.hubLocationEn}
                            </p>
                          </div>
                        </div>

                        {/* Step State Badge */}
                        <div className="flex items-center gap-1.5">
                          {focusedStepIndex < activeStepIndex ? (
                            <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-1 rounded-full flex items-center gap-1">
                              <Check className="w-3 h-3" />
                              <span>{lang === 'ta' ? 'நிறைவுற்றது' : 'Completed'}</span>
                            </span>
                          ) : focusedStepIndex === activeStepIndex ? (
                            <span className="text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-full flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-[#FF6F00] animate-ping" />
                              <span>{lang === 'ta' ? 'தற்போது நடப்பில்' : 'Active In-Progress'}</span>
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-300 px-2.5 py-1 rounded-full">
                              ⏳ {lang === 'ta' ? 'அடுத்த படிநிலை' : 'Upcoming Stage'}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Detail Text & Action Note */}
                      <p className="text-xs text-gray-700 leading-relaxed font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                        {lang === 'ta' ? focusedStepData.detailTa : focusedStepData.detailEn}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                        <span className="text-gray-500 italic flex items-center gap-1">
                          <Info className="w-3.5 h-3.5 text-[#FF6F00] shrink-0" />
                          <span>
                            {lang === 'ta'
                              ? focusedStepData.actionNoteTa
                              : focusedStepData.actionNoteEn}
                          </span>
                        </span>

                        <div className="flex items-center gap-2 shrink-0 ml-auto">
                          {focusedStepIndex !== activeStepIndex && (
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedStepMap((prev) => ({
                                  ...prev,
                                  [order.id]: Math.max(0, activeStepIndex),
                                }))
                              }
                              className="text-[10px] font-bold text-[#1B5E20] hover:underline"
                            >
                              {lang === 'ta' ? 'நடப்பு நிலைக்குச் செல்க' : 'Jump to Current Stage'}
                            </button>
                          )}

                          <a
                            href="tel:+94774316842"
                            className="bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] transition-colors"
                          >
                            <Phone className="w-3 h-3 text-emerald-600" />
                            <span>{lang === 'ta' ? 'அழைக்க' : 'Call Helpline'}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* EXPECTED DELIVERY DATE & TIME TIMING CARD */}
                <div className="mx-4 my-3 p-3.5 bg-gradient-to-r from-emerald-50/90 via-teal-50/40 to-emerald-100/60 border border-emerald-300/80 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs shadow-2xs">
                  <div className="flex items-center gap-3 min-w-[240px] flex-1">
                    <div className="w-9 h-9 rounded-2xl bg-[#1B5E20] text-white flex items-center justify-center font-bold shrink-0 shadow-2xs">
                      <Clock className="w-4.5 h-4.5 text-amber-300" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-[#1B5E20] uppercase tracking-wider flex items-center gap-1.5">
                        <span>{lang === 'ta' ? 'எதிர்பார்க்கப்படும் விநியோக நேரம்' : 'Estimated Delivery Timing'}</span>
                        <span className="text-[9px] bg-amber-100 text-amber-900 px-2 py-0.2 rounded-full font-black border border-amber-300">
                          {areaInfo.estimatedTime}
                        </span>
                      </div>
                      <div className="font-black text-sm text-gray-900 mt-0.5">
                        {estimatedText}
                      </div>
                    </div>
                  </div>

                  {/* Remaining Time & Area Info */}
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    {remainingTimeBadge && (
                      <span className="text-[11px] font-black bg-[#1B5E20] text-white px-3 py-1 rounded-xl shadow-2xs">
                        {remainingTimeBadge}
                      </span>
                    )}
                    <div className="text-[10px] font-bold text-gray-600 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FF6F00]" />
                      <span>
                        {areaInfo.name} • {lang === 'ta' ? 'கட்டணம்' : 'Fee'}: Rs. {areaInfo.fee}
                      </span>
                    </div>
                  </div>
                </div>

                {/* POST-DELIVERY FEEDBACK (When order is Delivered) */}
                {order.status === 'Delivered' && (
                  <>
                    {order.deliveryFeedback ? (
                      <div className="mx-4 my-3 p-3.5 bg-gradient-to-br from-amber-50/90 to-orange-50/60 border border-amber-300/80 rounded-2xl shadow-2xs">
                        <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-amber-200/70">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black shadow-2xs">
                              <Star className="w-4 h-4 fill-current text-white" />
                            </div>
                            <div>
                              <h5 className="text-xs font-black text-amber-950 flex items-center gap-1.5">
                                <span>{lang === 'ta' ? 'விநியோக அனுபவ மதிப்பீடு' : 'Delivery Experience Rated'}</span>
                                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-black border border-emerald-300 flex items-center gap-0.5">
                                  <Check className="w-3 h-3" />
                                  <span>{lang === 'ta' ? 'பதிவானது' : 'Submitted'}</span>
                                </span>
                              </h5>
                              <span className="text-[10px] text-amber-800 font-bold">
                                {order.deliveryFeedback.submittedAt}
                              </span>
                            </div>
                          </div>

                          <div className="bg-amber-400 text-amber-950 font-black text-xs px-2.5 py-1 rounded-xl shadow-2xs flex items-center gap-1 border border-amber-300">
                            <span>{order.deliveryFeedback.overallRating.toFixed(1)}</span>
                            <Star className="w-3.5 h-3.5 fill-amber-950 text-amber-950" />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-center text-xs my-2">
                          <div className="bg-white/90 p-2 rounded-xl border border-amber-200/70">
                            <div className="text-[10px] text-gray-600 font-extrabold mb-0.5">
                              ⚡ {lang === 'ta' ? 'வேகம்' : 'Speed'}
                            </div>
                            <div className="flex justify-center items-center gap-0.5 text-amber-500">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${
                                    s <= order.deliveryFeedback!.speedRating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="bg-white/90 p-2 rounded-xl border border-amber-200/70">
                            <div className="text-[10px] text-gray-600 font-extrabold mb-0.5">
                              🤝 {lang === 'ta' ? 'சேவை' : 'Service'}
                            </div>
                            <div className="flex justify-center items-center gap-0.5 text-amber-500">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${
                                    s <= order.deliveryFeedback!.serviceRating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="bg-white/90 p-2 rounded-xl border border-amber-200/70">
                            <div className="text-[10px] text-gray-600 font-extrabold mb-0.5">
                              📦 {lang === 'ta' ? 'பொருட்கள்' : 'Condition'}
                            </div>
                            <div className="flex justify-center items-center gap-0.5 text-amber-500">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${
                                    s <= order.deliveryFeedback!.conditionRating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {order.deliveryFeedback.comments && (
                          <p className="text-xs italic text-amber-950 bg-white/80 p-2 rounded-xl border border-amber-200/80 mt-2 font-medium">
                            "{order.deliveryFeedback.comments}"
                          </p>
                        )}
                      </div>
                    ) : (
                      <DeliveryFeedbackForm
                        orderId={order.id}
                        lang={lang}
                        onSubmit={onSubmitDeliveryFeedback}
                      />
                    )}
                  </>
                )}

                {/* Items List */}
                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                    {lang === 'ta' ? 'ஆர்டர் செய்யப்பட்ட பொருட்கள்' : 'Ordered Items'}
                  </div>
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap justify-between items-center text-xs py-1.5 border-b border-gray-100 last:border-0 gap-2"
                    >
                      <div className="flex-1 min-w-[200px]">
                        <span className="font-bold text-gray-800">
                          {lang === 'ta' ? item.productNameTa : item.productNameEn}
                        </span>
                        <span className="text-gray-400 ml-2 font-medium">
                          ({item.weight}) x {item.quantity}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-bold text-gray-700">
                          Rs. {item.totalPrice.toLocaleString()}
                        </span>

                        {onSelectProductForReview && (
                          <button
                            onClick={() => onSelectProductForReview(item.productId)}
                            className="text-[10px] font-bold text-amber-700 bg-amber-100/80 hover:bg-amber-200 px-2 py-1 rounded-lg border border-amber-300 flex items-center gap-1 transition-all active:scale-95"
                          >
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span>
                              {lang === 'ta' ? 'மதிப்பீடு செய்க' : 'Rate Item'}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Re-order Feedback Notification Banner */}
                {reorderMessageMap[order.id] && (
                  <div
                    className={`mx-4 my-2 p-3 rounded-xl text-xs font-black flex items-center gap-2 animate-fadeIn ${
                      reorderMessageMap[order.id].isError
                        ? 'bg-rose-100 text-rose-950 border border-rose-300'
                        : reorderMessageMap[order.id].isPartial
                        ? 'bg-amber-100 text-amber-950 border border-amber-300'
                        : 'bg-emerald-100 text-emerald-950 border border-emerald-300'
                    }`}
                  >
                    {reorderMessageMap[order.id].isError ? (
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    <span>{reorderMessageMap[order.id].text}</span>
                  </div>
                )}

                {/* Total & WhatsApp Action Footer */}
                <div className="bg-amber-50/60 p-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-gray-500 font-medium">
                        {lang === 'ta' ? 'மொத்த தொகை:' : 'Total:'}{' '}
                      </span>
                      <span className="font-black text-base text-[#FF6F00]">
                        Rs. {order.grandTotal.toLocaleString()}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black border ${statusInfo.badgeBg}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotBg} animate-pulse shrink-0`} />
                        <span>{lang === 'ta' ? statusInfo.labelTa : statusInfo.labelEn}</span>
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-400 block font-medium mt-0.5">
                      ({order.paymentMethod})
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Share Order Details Button */}
                    <button
                      type="button"
                      onClick={() => handleShareOrderDetails(order)}
                      className="bg-amber-100 hover:bg-amber-200 text-amber-950 font-black px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 border border-amber-300 shadow-2xs transition-all active:scale-95"
                      title={lang === 'ta' ? 'ஆர்டர் விபரங்களை வாட்ஸ்அப்பில் பகிர்க' : 'Share order details via WhatsApp for family pickup'}
                    >
                      <Share2 className="w-3.5 h-3.5 text-amber-700" />
                      <span>{lang === 'ta' ? 'பகிர்க' : 'Share Details'}</span>
                    </button>

                    {/* Re-order Button for completed orders */}
                    {effectiveStatus === 'Delivered' && (
                      <button
                        type="button"
                        onClick={() => handleReorderOrder(order)}
                        className="bg-[#1B5E20] hover:bg-green-800 text-white font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95 border border-green-700"
                        title={lang === 'ta' ? 'இந்த ஆர்டரை மீண்டும் செய்க' : 'Re-order all items from this order'}
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-amber-300" />
                        <span>{lang === 'ta' ? 'மறுபடியும் ஆர்டர் செய்க' : 'Re-order'}</span>
                      </button>
                    )}

                    <button
                      onClick={() => handleInquireOrder(order)}
                      className="bg-[#25D366] hover:bg-emerald-600 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-all"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>{lang === 'ta' ? 'வாட்ஸ்அப்பில் விசாரிக்க' : 'Track on WhatsApp'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

