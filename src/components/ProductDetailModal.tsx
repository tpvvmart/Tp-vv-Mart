import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  MessageSquare,
  Check,
  ShieldCheck,
  Truck,
  Star,
  UserCheck,
  Send,
  MessageCircle,
  ThumbsUp,
  Bell,
  BellRing,
  Trash2,
  Zap,
  Tag,
  Flame,
  Utensils,
  ChefHat,
  Clock,
  Sparkles,
  ChevronRight,
  Info,
  BookOpen,
  ArrowRight,
  Share2,
  TrendingDown,
  TrendingUp,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Product, WeightOption, Language, Review, UserProfile, Order, PriceAlert } from '../types';
import { generateWhatsAppOrderUrl, INITIAL_PRODUCTS } from '../data/mockData';
import { getRecipesForProduct, JaffnaRecipe } from '../data/jaffnaRecipes';
import { FrequentlyBoughtTogetherSection } from './FrequentlyBoughtTogetherSection';

interface PriceHistoryPoint {
  date: string;
  fullDate: string;
  price: number;
}

const generate30DayPriceHistory = (
  productId: string,
  weight: WeightOption,
  currentPrice: number,
  originalPrice?: number
): PriceHistoryPoint[] => {
  const points: PriceHistoryPoint[] = [];
  const now = new Date();

  let seed = 0;
  const key = `${productId}_${weight}`;
  for (let i = 0; i < key.length; i++) {
    seed += key.charCodeAt(i);
  }

  const baseOriginal =
    originalPrice && originalPrice > currentPrice
      ? originalPrice
      : Math.round(currentPrice * 1.08 + (seed % 15));
  const totalDiff = baseOriginal - currentPrice;

  for (let i = 0; i < 30; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - (29 - i));
    const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const fullDate = d.toLocaleDateString('en-US', { dateStyle: 'medium' });

    const progress = i / 29;
    const wave = Math.sin((i + (seed % 7)) * 0.6) * Math.max(8, currentPrice * 0.025);

    let simulatedPrice = Math.round(baseOriginal - totalDiff * Math.pow(progress, 0.75) + wave);
    if (i === 29) {
      simulatedPrice = currentPrice;
    }

    points.push({
      date: dateLabel,
      fullDate,
      price: Math.max(10, simulatedPrice),
    });
  }

  return points;
};

interface ProductDetailModalProps {
  product: Product | null;
  allProducts?: Product[];
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (p: Product) => void;
  onAddToCart: (p: Product, weight: WeightOption, qty: number) => void;
  reviews?: Review[];
  onAddReview?: (review: {
    productId: string;
    userName: string;
    rating: number;
    comment: string;
    verifiedPurchase: boolean;
  }) => void;
  userProfile?: UserProfile;
  orders?: Order[];
  priceAlerts?: PriceAlert[];
  onSetPriceAlert?: (productId: string, weight: WeightOption, targetPrice: number) => void;
  onRemovePriceAlert?: (alertId: string) => void;
  onTriggerSimulatedPriceDrop?: (productId: string, weight: WeightOption, targetPrice: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  allProducts = [],
  lang,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  reviews = [],
  onAddReview,
  userProfile,
  orders = [],
  priceAlerts = [],
  onSetPriceAlert,
  onRemovePriceAlert,
  onTriggerSimulatedPriceDrop,
}) => {
  if (!isOpen || !product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>(
    product.weightPrices[0]?.weight || '1kg'
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const [customTargetPrice, setCustomTargetPrice] = useState<string>('');
  const [priceAlertSuccessMsg, setPriceAlertSuccessMsg] = useState<string | null>(null);

  // Review Form & Tab state
  const [newRating, setNewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewerName, setReviewerName] = useState<string>(userProfile?.name || 'Customer');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'recipes' | 'reviews'>('details');

  // Recipe Bundle state
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [addedBundleRecipeId, setAddedBundleRecipeId] = useState<string | null>(null);
  const [addedIngredientId, setAddedIngredientId] = useState<string | null>(null);

  const storeProducts = allProducts.length > 0 ? allProducts : INITIAL_PRODUCTS;
  const recipeSuggestions = getRecipesForProduct(product, storeProducts);

  const productReviews = reviews.filter((r) => r.productId === product.id);

  // Check if current user has purchased this item in orders
  const hasPurchased = orders.some((o) =>
    o.items.some((item) => item.productId === product.id)
  );

  const avgRating =
    productReviews.length > 0
      ? (
          productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
        ).toFixed(1)
      : product.rating
      ? product.rating.toFixed(1)
      : '5.0';

  const currentVariant =
    product.weightPrices.find((wp) => wp.weight === selectedWeight) ||
    product.weightPrices[0];

  const existingAlert = priceAlerts.find(
    (a) => a.productId === product.id && a.weight === selectedWeight
  );

  const priceHistoryData = React.useMemo(() => {
    return generate30DayPriceHistory(
      product.id,
      selectedWeight,
      currentVariant.price,
      currentVariant.originalPrice
    );
  }, [product.id, selectedWeight, currentVariant.price, currentVariant.originalPrice]);

  const lowestPrice30d = Math.min(...priceHistoryData.map((p) => p.price));
  const highestPrice30d = Math.max(...priceHistoryData.map((p) => p.price));
  const startPrice30d = priceHistoryData[0].price;
  const currentPrice30d = priceHistoryData[priceHistoryData.length - 1].price;
  const priceDiff30d = currentPrice30d - startPrice30d;
  const priceDiffPct30d = startPrice30d > 0 ? Math.round((priceDiff30d / startPrice30d) * 100) : 0;

  useEffect(() => {
    if (currentVariant) {
      const defaultTarget = Math.round(currentVariant.price * 0.9);
      setCustomTargetPrice(String(defaultTarget));
    }
  }, [selectedWeight, product.id, currentVariant.price]);

  // Set default selected recipe if available
  useEffect(() => {
    if (recipeSuggestions.length > 0 && !selectedRecipeId) {
      setSelectedRecipeId(recipeSuggestions[0].id);
    }
  }, [product.id, recipeSuggestions]);

  const handleCreatePriceAlert = (targetVal: number) => {
    if (!targetVal || targetVal <= 0) return;
    if (onSetPriceAlert) {
      onSetPriceAlert(product.id, selectedWeight, targetVal);
      setPriceAlertSuccessMsg(
        lang === 'ta'
          ? `இலக்கு விலை Rs. ${targetVal} நிர்ணயிக்கப்பட்டது! விலை குறையும் போது அறிவிப்பு வரும்.`
          : `Target price Rs. ${targetVal} set! You'll be notified when the price drops.`
      );
      setTimeout(() => setPriceAlertSuccessMsg(null), 3000);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedWeight, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleAddRecipeBundleToCart = (recipe: JaffnaRecipe) => {
    recipe.requiredProductIds.forEach((pid) => {
      const item = storeProducts.find((p) => p.id === pid);
      if (item && item.inStock) {
        const defaultWeight = item.weightPrices[0]?.weight || '1kg';
        onAddToCart(item, defaultWeight, 1);
      }
    });
    setAddedBundleRecipeId(recipe.id);
    setTimeout(() => setAddedBundleRecipeId(null), 3000);
  };

  const handleAddSingleIngredientToCart = (item: Product) => {
    const defaultWeight = item.weightPrices[0]?.weight || '1kg';
    onAddToCart(item, defaultWeight, 1);
    setAddedIngredientId(item.id);
    setTimeout(() => setAddedIngredientId(null), 2000);
  };

  const getBundleTotal = (recipe: JaffnaRecipe) => {
    return recipe.requiredProductIds.reduce((sum, pid) => {
      const item = storeProducts.find((p) => p.id === pid);
      return sum + (item && item.weightPrices[0] ? item.weightPrices[0].price : 0);
    }, 0);
  };

  const handleWhatsAppBuy = () => {
    const subtotal = currentVariant.price * quantity;
    const url = generateWhatsAppOrderUrl(
      {
        name: userProfile?.name || 'Valued Customer',
        phone: userProfile?.phone || '',
        address: userProfile?.address || 'Direct WhatsApp Purchase',
        area: userProfile?.area || 'Jaffna',
      },
      [
        {
          name: lang === 'ta' ? product.nameTa : product.nameEn,
          weight: selectedWeight,
          qty: quantity,
          unitPrice: currentVariant.price,
          total: subtotal,
        },
      ],
      subtotal,
      150,
      subtotal + 150,
      'WhatsApp Direct'
    );
    window.open(url, '_blank');
  };

  const handleShareOnWhatsApp = () => {
    const productName = lang === 'ta' ? product.nameTa : product.nameEn;
    const unitPrice = currentVariant.price;
    const totalPrice = unitPrice * quantity;

    let priceDetails = `Rs. ${unitPrice.toLocaleString()} (${selectedWeight})`;
    if (quantity > 1) {
      priceDetails = `${quantity} x Rs. ${unitPrice.toLocaleString()} = Rs. ${totalPrice.toLocaleString()} (${selectedWeight})`;
    }

    const message =
      lang === 'ta'
        ? `🛒 *TP VV MART - பொருள் பரிந்துரை*\n\n` +
          `📦 *பொருள்:* ${productName}\n` +
          `⚖️ *எடை:* ${selectedWeight}\n` +
          `💰 *விலை:* ${priceDetails}\n\n` +
          `TP VV MART (யாழ்ப்பாணம் & தீவுப்பகுதிகள்) இல் இந்த பொருளைப் பாருங்கள்!`
        : `🛒 *TP VV MART - Product Recommendation*\n\n` +
          `📦 *Item:* ${productName}\n` +
          `⚖️ *Weight:* ${selectedWeight}\n` +
          `💰 *Price:* ${priceDetails}\n\n` +
          `Check out this product on TP VV MART (Jaffna & Islands)!`;

    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    if (onAddReview) {
      onAddReview({
        productId: product.id,
        userName: reviewerName.trim() || 'Valued Customer',
        rating: newRating,
        comment: reviewComment.trim(),
        verifiedPurchase: hasPurchased,
      });

      setReviewComment('');
      setSubmittedSuccess(true);
      setTimeout(() => setSubmittedSuccess(false), 3000);
    }
  };

  const activeRecipe =
    recipeSuggestions.find((r) => r.id === selectedRecipeId) || recipeSuggestions[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative my-8 my-auto max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-700 flex items-center justify-center shadow-lg border border-gray-200 transition-transform active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Navigation Tabs (Details vs Recipes vs Reviews) */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 pt-4 flex items-center gap-2 sm:gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 shrink-0 ${
              activeTab === 'details'
                ? 'border-[#1B5E20] text-[#1B5E20]'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {lang === 'ta' ? 'பொருள் விபரங்கள்' : 'Product Details'}
          </button>

          <button
            onClick={() => setActiveTab('recipes')}
            className={`pb-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 shrink-0 ${
              activeTab === 'recipes'
                ? 'border-[#FF6F00] text-[#FF6F00]'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            <ChefHat className="w-4 h-4 text-[#FF6F00]" />
            <span>{lang === 'ta' ? 'சமையல் குறிப்புகள்' : 'Recipe Suggestions'}</span>
            <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-full">
              {recipeSuggestions.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-xs font-black uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 shrink-0 ${
              activeTab === 'reviews'
                ? 'border-[#1B5E20] text-[#1B5E20]'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            <span>{lang === 'ta' ? 'வாடிக்கையாளர் விமர்சனங்கள்' : 'Reviews'}</span>
            <span className="bg-emerald-100 text-emerald-900 text-[10px] font-black px-2 py-0.5 rounded-full">
              {productReviews.length}
            </span>
          </button>
        </div>

        {/* Scrollable Modal Content Body */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'details' ? (
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left Gallery */}
              <div className="bg-gray-50 p-6 flex flex-col justify-between items-center relative border-b md:border-b-0 md:border-r border-gray-100">
                {/* Main Image */}
                <div className="w-full aspect-square relative rounded-2xl overflow-hidden bg-white shadow-inner mb-4 flex items-center justify-center">
                  <img
                    src={product.images[activeImageIndex] || product.images[0]}
                    alt={product.nameEn}
                    className="w-full h-full object-cover transition-all duration-300"
                  />

                  {product.discountPercent && (
                    <span className="absolute top-3 left-3 bg-[#FF6F00] text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
                      {product.discountPercent}% OFF
                    </span>
                  )}

                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleShareOnWhatsApp}
                      title={lang === 'ta' ? 'வாட்ஸ்அப்பில் பகிரவும்' : 'Share on WhatsApp'}
                      className="p-2.5 rounded-full shadow-md transition-all bg-white text-emerald-600 hover:bg-emerald-50 hover:scale-105 active:scale-95 border border-gray-100"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      className={`p-2.5 rounded-full shadow-md transition-all ${
                        isWishlisted ? 'bg-rose-500 text-white' : 'bg-white text-gray-600 hover:text-rose-500'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex gap-2 justify-center w-full overflow-x-auto pb-1">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-14 h-14 rounded-xl border-2 overflow-hidden transition-all shrink-0 ${
                          activeImageIndex === idx
                            ? 'border-[#1B5E20] ring-2 ring-green-300'
                            : 'border-gray-200 opacity-60'
                        }`}
                      >
                        <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Trust badge */}
                <div className="mt-4 w-full bg-green-50 rounded-xl p-3 border border-green-200 text-green-900 text-xs flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#1B5E20] shrink-0" />
                  <span>
                    {lang === 'ta'
                      ? '100% தூய்மையான & தரமான தயாரிப்புகள்'
                      : '100% Guaranteed Fresh & Quality Products'}
                  </span>
                </div>
              </div>

              {/* Right Details */}
              <div className="p-6 flex flex-col justify-between">
                <div>
                  {/* Category & Stock Status */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#1B5E20] bg-green-100 px-3 py-1 rounded-full uppercase tracking-wider">
                      {product.category.replace('_', ' ')}
                    </span>
                    {product.inStock ? (
                      product.stockQty <= 5 ? (
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300 flex items-center gap-1 animate-pulse">
                          <Flame className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
                          <span>
                            {lang === 'ta'
                              ? `கையிருப்பில் ${product.stockQty} மட்டுமே!`
                              : `Low Stock: Only ${product.stockQty} left!`}
                          </span>
                        </span>
                      ) : (
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                          {lang === 'ta' ? 'இருப்பில் உள்ளது' : 'In Stock'}
                        </span>
                      )
                    ) : (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-red-100 text-red-800">
                        {lang === 'ta' ? 'கையிருப்பில் இல்லை' : 'Out of Stock'}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug mb-1">
                    {lang === 'ta' ? product.nameTa : product.nameEn}
                  </h2>
                  {lang === 'ta' && (
                    <p className="text-xs text-gray-500 font-medium mb-3">{product.nameEn}</p>
                  )}

                  {/* Rating Clickable to Reviews */}
                  <div
                    onClick={() => setActiveTab('reviews')}
                    className="flex items-center gap-2 text-sm font-bold text-amber-600 mb-4 cursor-pointer hover:underline group"
                  >
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.round(Number(avgRating))
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-800 font-extrabold">{avgRating}</span>
                    <span className="text-xs text-gray-500">
                      ({productReviews.length} {lang === 'ta' ? 'விமர்சனங்கள்' : 'reviews'})
                    </span>
                  </div>

                  {/* Price Banner */}
                  <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 mb-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-3xl font-black text-[#FF6F00]">
                        Rs. {(currentVariant.price * quantity).toLocaleString()}
                      </span>
                      {currentVariant.originalPrice && (
                        <span className="ml-2 text-sm text-gray-400 line-through font-medium">
                          Rs. {(currentVariant.originalPrice * quantity).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-amber-900 bg-amber-200/60 px-2.5 py-1 rounded-lg">
                      Rs. {currentVariant.price} / {selectedWeight}
                    </span>
                  </div>

                  {/* Low Stock Notice Banner in Modal */}
                  {product.inStock && product.stockQty <= 5 && (
                    <div className="mb-4 p-3 bg-gradient-to-r from-rose-50 via-amber-50 to-orange-50 border-2 border-rose-200/90 rounded-2xl flex items-center gap-2.5 text-xs text-rose-950 font-extrabold shadow-2xs">
                      <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Flame className="w-4 h-4 fill-current text-white animate-bounce" />
                      </div>
                      <div className="flex-1">
                        <div className="text-rose-900 font-black uppercase tracking-wider text-[10px]">
                          {lang === 'ta' ? 'அவசர வாய்ப்பு' : 'Hurry! Limited Inventory'}
                        </div>
                        <div className="text-gray-900 text-xs font-bold">
                          {lang === 'ta'
                            ? `இந்த பொருள் கையிருப்பில் ${product.stockQty} மட்டுமே எஞ்சியுள்ளது. விரைவில் வாங்குங்கள்!`
                            : `Only ${product.stockQty} items left in stock. Place your order now before it sells out!`}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Weight Options */}
                  <div className="mb-4">
                    <label className="text-xs font-black text-gray-700 uppercase tracking-wider block mb-2">
                      {lang === 'ta' ? 'எடை அளவு தெரிவு செய்க:' : 'Choose Weight Option:'}
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {product.weightPrices.map((wp) => (
                        <button
                          key={wp.weight}
                          onClick={() => setSelectedWeight(wp.weight)}
                          className={`py-2 px-1 rounded-xl font-black text-xs border-2 text-center transition-all ${
                            selectedWeight === wp.weight
                              ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-sm'
                              : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'
                          }`}
                        >
                          <div>{wp.weight}</div>
                          <div className="text-[10px] font-normal opacity-90 mt-0.5">
                            Rs.{wp.price}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* USER DEFINED PRICE DROP ALERT FEATURE */}
                  <div className="mb-5 p-3.5 bg-gradient-to-r from-amber-50 via-orange-50/60 to-yellow-50 rounded-2xl border-2 border-amber-300/80 shadow-2xs">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black shadow-2xs shrink-0">
                          <BellRing className="w-4 h-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                            <span>{lang === 'ta' ? 'விலை குறைப்பு எச்சரிக்கை' : 'Price Drop Alert'}</span>
                            <span className="text-[9px] bg-amber-200 text-amber-950 px-1.5 py-0.2 rounded font-black border border-amber-300">
                              {selectedWeight}
                            </span>
                          </h5>
                          <p className="text-[10px] text-amber-800 font-bold leading-tight">
                            {lang === 'ta'
                              ? 'இலக்கு விலையை நிர்ணயிக்கவும், விலை குறையும் போது புஷ் அறிவிப்பு கிடைக்கும்'
                              : 'Set target price & get push notification when price drops to or below it'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {priceAlertSuccessMsg && (
                      <div className="mb-2.5 p-2 bg-emerald-600 text-white text-[11px] font-bold rounded-xl flex items-center gap-1.5 animate-fadeIn shadow-xs">
                        <Check className="w-3.5 h-3.5 text-amber-300" />
                        <span>{priceAlertSuccessMsg}</span>
                      </div>
                    )}

                    {existingAlert ? (
                      <div className="bg-white/90 p-2.5 rounded-xl border border-amber-300/80 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5">
                            <Zap className="w-4 h-4 text-amber-500 fill-amber-400" />
                            <span className="font-extrabold text-gray-900">
                              {lang === 'ta' ? 'செயலில் உள்ள இலக்கு:' : 'Active Target Price:'}
                            </span>
                            <span className="font-black text-[#FF6F00] text-sm">
                              Rs. {existingAlert.targetPrice}
                            </span>
                          </div>

                          <button
                            onClick={() => onRemovePriceAlert && onRemovePriceAlert(existingAlert.id)}
                            className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-1.5 rounded-lg transition-colors flex items-center gap-1 text-[11px] font-bold"
                            title={lang === 'ta' ? 'எச்சரிக்கையை அகற்று' : 'Remove alert'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{lang === 'ta' ? 'அகற்று' : 'Remove'}</span>
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-gray-600 border-t border-amber-100 pt-1.5">
                          <span>
                            {lang === 'ta' ? 'தற்போதைய விலை:' : 'Current:'} <strong className="text-gray-900">Rs. {currentVariant.price}</strong>
                          </span>
                          <button
                            onClick={() =>
                              onTriggerSimulatedPriceDrop &&
                              onTriggerSimulatedPriceDrop(product.id, selectedWeight, existingAlert.targetPrice)
                            }
                            className="bg-amber-500 hover:bg-amber-600 text-white font-black text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-2xs active:scale-95 transition-all"
                          >
                            <Bell className="w-3 h-3 fill-current" />
                            <span>{lang === 'ta' ? 'சோதனை அறிவிப்பு' : 'Test Push Alert'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {/* Quick Discount Presets */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                          <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider shrink-0">
                            {lang === 'ta' ? 'விரைவு இலக்கு:' : 'Presets:'}
                          </span>
                          {[5, 10, 15, 20].map((pct) => {
                            const presetPrice = Math.round(currentVariant.price * (1 - pct / 100));
                            return (
                              <button
                                key={pct}
                                type="button"
                                onClick={() => handleCreatePriceAlert(presetPrice)}
                                className="bg-white hover:bg-amber-100 text-amber-900 font-extrabold text-[10px] px-2 py-1 rounded-lg border border-amber-300 shadow-2xs shrink-0 transition-colors"
                              >
                                -{pct}% (Rs.{presetPrice})
                              </button>
                            );
                          })}
                        </div>

                        {/* Custom target price input */}
                        <div className="flex items-center gap-2">
                          <div className="relative flex-1">
                            <span className="absolute left-2.5 top-2.5 text-xs font-black text-amber-900">Rs.</span>
                            <input
                              type="number"
                              value={customTargetPrice}
                              onChange={(e) => setCustomTargetPrice(e.target.value)}
                              placeholder={lang === 'ta' ? 'இலக்கு விலை' : 'Target price'}
                              className="w-full text-xs font-black pl-9 pr-2.5 py-2 rounded-xl border border-amber-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                          </div>

                          <button
                            onClick={() => handleCreatePriceAlert(Number(customTargetPrice))}
                            className="bg-gradient-to-r from-amber-500 to-[#FF6F00] hover:from-amber-600 hover:to-orange-600 text-white font-black text-xs px-3.5 py-2 rounded-xl shadow-2xs flex items-center gap-1.5 shrink-0 transition-all active:scale-95"
                          >
                            <BellRing className="w-3.5 h-3.5" />
                            <span>{lang === 'ta' ? 'எச்சரிக்கை அமை' : 'Set Alert'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 30-DAY PRICE HISTORY LINE CHART (RECHARTS) */}
                  <div className="mb-5 p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-md">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black border border-emerald-500/30 shrink-0">
                          <Activity className="w-4 h-4" />
                        </div>
                        <div>
                          <h5 className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                            <span>{lang === 'ta' ? '30 நாட்கள் விலை வரலாறு' : '30-Day Price History'}</span>
                            <span className="text-[9px] bg-slate-800 text-emerald-400 px-1.5 py-0.2 rounded font-black border border-slate-700">
                              {selectedWeight}
                            </span>
                          </h5>
                          <p className="text-[10px] text-slate-400 font-medium">
                            {lang === 'ta' ? 'கடந்த 30 நாட்களில் விலை மாறுபாடுகள்' : 'Track price changes over the last 30 days'}
                          </p>
                        </div>
                      </div>

                      {/* Trend Badge */}
                      <div className="shrink-0">
                        {priceDiff30d < 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/30">
                            <TrendingDown className="w-3.5 h-3.5" />
                            <span>{Math.abs(priceDiffPct30d)}% {lang === 'ta' ? 'குறைந்தது' : 'Drop'}</span>
                          </span>
                        ) : priceDiff30d > 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black bg-rose-500/20 text-rose-400 px-2.5 py-1 rounded-full border border-rose-500/30">
                            <TrendingUp className="w-3.5 h-3.5" />
                            <span>+{priceDiffPct30d}% {lang === 'ta' ? 'அதிகரித்தது' : 'Up'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black bg-slate-800 text-slate-300 px-2.5 py-1 rounded-full border border-slate-700">
                            <span>{lang === 'ta' ? 'சீரான விலை' : 'Stable'}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* KPI Stats Row */}
                    <div className="grid grid-cols-3 gap-2 mb-3 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/60 text-center text-xs">
                      <div>
                        <div className="text-[10px] text-slate-400 font-extrabold uppercase">
                          {lang === 'ta' ? 'குறைந்த விலை' : '30d Lowest'}
                        </div>
                        <div className="font-black text-emerald-400 text-xs mt-0.5">
                          Rs. {lowestPrice30d.toLocaleString()}
                        </div>
                      </div>
                      <div className="border-x border-slate-700">
                        <div className="text-[10px] text-slate-400 font-extrabold uppercase">
                          {lang === 'ta' ? 'உயர் விலை' : '30d Highest'}
                        </div>
                        <div className="font-black text-amber-400 text-xs mt-0.5">
                          Rs. {highestPrice30d.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400 font-extrabold uppercase">
                          {lang === 'ta' ? 'இன்றைய விலை' : 'Current'}
                        </div>
                        <div className="font-black text-white text-xs mt-0.5">
                          Rs. {currentPrice30d.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Recharts Area / Line Chart */}
                    <div className="w-full h-44 sm:h-48 pt-1">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={priceHistoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="priceGradientGreen" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                          <XAxis
                            dataKey="date"
                            tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }}
                            axisLine={{ stroke: '#475569' }}
                            tickLine={false}
                            interval={6}
                          />
                          <YAxis
                            tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }}
                            axisLine={false}
                            tickLine={false}
                            domain={['auto', 'auto']}
                            tickFormatter={(val) => `${val}`}
                          />
                          <Tooltip
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                const data = payload[0].payload as PriceHistoryPoint;
                                return (
                                  <div className="bg-slate-950 text-white p-2.5 rounded-xl border border-slate-700 shadow-xl text-xs space-y-1">
                                    <div className="text-[10px] font-bold text-slate-400">{data.fullDate}</div>
                                    <div className="font-black text-emerald-400 text-sm">
                                      Rs. {data.price.toLocaleString()} <span className="text-[10px] font-bold text-slate-300">/ {selectedWeight}</span>
                                    </div>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="price"
                            stroke="#10B981"
                            strokeWidth={2.5}
                            fill="url(#priceGradientGreen)"
                            activeDot={{ r: 6, fill: '#F59E0B', stroke: '#FFFFFF', strokeWidth: 2 }}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-5">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                      {lang === 'ta' ? 'விளக்கம்:' : 'Description:'}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                      {lang === 'ta' ? product.descriptionTa : product.descriptionEn}
                    </p>
                  </div>

                  {/* RECIPE SUGGESTION TEASER CARD IN DETAILS TAB */}
                  {recipeSuggestions.length > 0 && (
                    <div className="mb-5 p-3.5 bg-gradient-to-r from-orange-50 via-amber-50/70 to-emerald-50 border-2 border-amber-300/90 rounded-2xl shadow-2xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF6F00] to-amber-600 text-white flex items-center justify-center font-black shadow-2xs shrink-0">
                            <ChefHat className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider block">
                              {lang === 'ta' ? 'பாரம்பரிய சமையல் வாய்ப்பு' : 'Local Jaffna Recipe Idea'}
                            </span>
                            <h5 className="text-xs font-black text-gray-900 flex items-center gap-1.5">
                              <span>{recipeSuggestions[0].icon}</span>
                              <span>
                                {lang === 'ta'
                                  ? recipeSuggestions[0].titleTa
                                  : recipeSuggestions[0].titleEn}
                              </span>
                            </h5>
                          </div>
                        </div>
                        <span className="text-[10px] font-extrabold bg-amber-200 text-amber-950 px-2 py-0.5 rounded-full border border-amber-300 shrink-0">
                          ⏱️ {recipeSuggestions[0].prepTime}
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-600 font-medium line-clamp-2 leading-relaxed">
                        {lang === 'ta'
                          ? recipeSuggestions[0].descriptionTa
                          : recipeSuggestions[0].descriptionEn}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRecipeId(recipeSuggestions[0].id);
                          setActiveTab('recipes');
                        }}
                        className="w-full mt-1 bg-white hover:bg-amber-100 text-[#FF6F00] border border-amber-300 font-extrabold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-2xs"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'ta'
                            ? 'சமையல் குறிப்பு & தேவையான பொருட்களைக் காண →'
                            : 'View Full Recipe & Store Ingredients →'}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* FREQUENTLY BOUGHT TOGETHER - ORDER PATTERN ANALYTICS SECTION */}
                  <FrequentlyBoughtTogetherSection
                    product={product}
                    allProducts={storeProducts}
                    orders={orders}
                    lang={lang}
                    onAddToCart={onAddToCart}
                  />

                  {/* Quantity Selector */}
                  <div className="flex items-center gap-4 mb-6">
                    <label className="text-xs font-black text-gray-700 uppercase tracking-wider">
                      {lang === 'ta' ? 'எண்ணிக்கை:' : 'Quantity:'}
                    </label>
                    <div className="flex items-center border-2 border-gray-200 rounded-xl bg-gray-50 p-1">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-lg bg-white text-gray-700 flex items-center justify-center font-bold hover:bg-gray-200 shadow-xs"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-black text-sm text-gray-800">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-8 h-8 rounded-lg bg-white text-gray-700 flex items-center justify-center font-bold hover:bg-gray-200 shadow-xs"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2.5 pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      disabled={!product.inStock}
                      onClick={handleAddToCart}
                      className={`py-3.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md ${
                        added
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#1B5E20] hover:bg-green-800 text-white'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>
                            {lang === 'ta' ? 'கூடையில் சேர்க்கப்பட்டது' : 'Added to Cart'}
                          </span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>{lang === 'ta' ? 'கூடையில் சேர்க்க' : 'Add to Cart'}</span>
                        </>
                      )}
                    </button>

                    <button
                      disabled={!product.inStock}
                      onClick={handleWhatsAppBuy}
                      className="py-3.5 px-4 bg-[#25D366] hover:bg-emerald-600 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>{lang === 'ta' ? 'வாட்ஸ்அப்பில் வாங்க' : 'Buy via WhatsApp'}</span>
                    </button>
                  </div>

                  {/* Share on WhatsApp Button */}
                  <button
                    type="button"
                    onClick={handleShareOnWhatsApp}
                    className="w-full py-3 px-4 bg-emerald-50 hover:bg-emerald-100/90 text-emerald-800 border-2 border-emerald-300/80 font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 shadow-2xs transition-all active:scale-98"
                  >
                    <Share2 className="w-4 h-4 text-emerald-600" />
                    <span>
                      {lang === 'ta'
                        ? 'வாட்ஸ்அப்பில் பகிர (Share on WhatsApp)'
                        : 'Share on WhatsApp'}
                    </span>
                  </button>

                  {/* Delivery notice */}
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 mt-2 font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#FF6F00]" />
                    <span>
                      {lang === 'ta'
                        ? 'யாழ்ப்பாணம் & தீவுப்பகுதிகளுக்கு விரைவான விநியோகம் (+94 77 431 6842)'
                        : 'Fast delivery across Jaffna, Velanai, Kayts & Pungudutivu'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'recipes' ? (
            /* RECIPE SUGGESTIONS INTERACTIVE TAB */
            <div className="p-6 space-y-6">
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-700 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
                <div className="absolute right-3 top-3 opacity-20 text-6xl select-none">
                  🍲
                </div>
                <div className="relative z-10">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                    {lang === 'ta' ? 'யாழ்ப்பாணச் சமையல் சுவை' : 'Authentic Jaffna Cooking Ideas'}
                  </span>
                  <h3 className="text-xl font-black mt-1.5 flex items-center gap-2">
                    <ChefHat className="w-6 h-6 text-amber-300" />
                    <span>
                      {lang === 'ta'
                        ? `${product.nameTa} - சமையல் பரிந்துரைகள்`
                        : `Cook Local Jaffna Dishes with ${product.nameEn}`}
                    </span>
                  </h3>
                  <p className="text-xs text-amber-100 font-medium mt-1 max-w-xl">
                    {lang === 'ta'
                      ? 'இந்த உணவுப் பொருளைக் கொண்டு நீங்கள் தயாரிக்கக்கூடிய பாரம்பரிய யாழ்ப்பாண உணவுகள் மற்றும் தேவையான மளிகைப் பொருட்கள் கீழே தரப்பட்டுள்ளன.'
                      : 'Explore curated local Jaffna recipes incorporating this store product. Easily add all missing ingredients to your cart in one click!'}
                  </p>
                </div>
              </div>

              {/* Recipe Selector Pills */}
              {recipeSuggestions.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  <span className="text-xs font-black text-gray-500 uppercase shrink-0">
                    {lang === 'ta' ? 'உணவுகள்:' : 'Dishes:'}
                  </span>
                  {recipeSuggestions.map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => setSelectedRecipeId(rec.id)}
                      className={`px-3.5 py-2 rounded-2xl font-extrabold text-xs flex items-center gap-1.5 transition-all shrink-0 ${
                        activeRecipe.id === rec.id
                          ? 'bg-[#FF6F00] text-white shadow-md scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>{rec.icon}</span>
                      <span>{lang === 'ta' ? rec.titleTa : rec.titleEn}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* ACTIVE RECIPE DETAILS CARD */}
              {activeRecipe && (
                <div className="bg-white rounded-3xl border-2 border-amber-200/90 shadow-sm overflow-hidden space-y-5 p-5">
                  {/* Title & Metadata Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#FF6F00] flex items-center justify-center text-2xl shadow-2xs">
                        {activeRecipe.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-gray-900">
                          {lang === 'ta' ? activeRecipe.titleTa : activeRecipe.titleEn}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5 font-bold">
                          <span className="flex items-center gap-1 text-amber-700">
                            <Clock className="w-3.5 h-3.5 text-[#FF6F00]" />
                            {activeRecipe.prepTime}
                          </span>
                          <span>•</span>
                          <span>👥 {activeRecipe.servings}</span>
                          <span>•</span>
                          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-md border border-emerald-200">
                            {lang === 'ta' ? activeRecipe.difficultyTa : activeRecipe.difficultyEn}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Add Entire Recipe Bundle Button */}
                    <button
                      type="button"
                      onClick={() => handleAddRecipeBundleToCart(activeRecipe)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 shadow-md transition-all active:scale-95 ${
                        addedBundleRecipeId === activeRecipe.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gradient-to-r from-[#1B5E20] to-emerald-800 hover:from-green-800 hover:to-emerald-900 text-white'
                      }`}
                    >
                      {addedBundleRecipeId === activeRecipe.id ? (
                        <>
                          <Check className="w-4 h-4 text-amber-300" />
                          <span>
                            {lang === 'ta'
                              ? 'அனைத்து பொருட்களும் சேர்க்கப்பட்டது!'
                              : 'All Ingredients Added to Cart!'}
                          </span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-amber-300" />
                          <span>
                            {lang === 'ta'
                              ? `அனைத்து பொருட்களையும் வாங்க (Rs. ${getBundleTotal(activeRecipe)})`
                              : `Add Recipe Bundle (Rs. ${getBundleTotal(activeRecipe)})`}
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Chef's Secret Tip */}
                  <div className="p-3.5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300/80 rounded-2xl flex items-start gap-3 text-xs text-amber-950">
                    <Sparkles className="w-5 h-5 text-[#FF6F00] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-black text-[#FF6F00] uppercase tracking-wider text-[10px] block">
                        {lang === 'ta' ? '👨‍🍳 சமையல் ரகசியம் / Chef Tip:' : "👨‍🍳 Chef's Secret Tip:"}
                      </span>
                      <p className="font-semibold leading-relaxed mt-0.5">
                        {lang === 'ta' ? activeRecipe.chefTipTa : activeRecipe.chefTipEn}
                      </p>
                    </div>
                  </div>

                  {/* STORE INGREDIENTS BUNDLE GRID */}
                  <div>
                    <h5 className="text-xs font-black text-[#1B5E20] uppercase tracking-wider mb-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Utensils className="w-4 h-4 text-[#FF6F00]" />
                        <span>
                          {lang === 'ta'
                            ? 'கடையிலுள்ள தேவையான பொருட்கள் (TP VV Mart Ingredients):'
                            : 'Required Ingredients Available in Store:'}
                        </span>
                      </span>
                      <span className="text-[10px] text-gray-500 font-bold bg-gray-100 px-2 py-0.5 rounded-full">
                        {activeRecipe.requiredProductIds.length} {lang === 'ta' ? 'பொருட்கள்' : 'items'}
                      </span>
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.requiredProductIds.map((pid) => {
                        const item = storeProducts.find((p) => p.id === pid);
                        if (!item) return null;

                        const isCurrentProduct = item.id === product.id;
                        const defaultWeight = item.weightPrices[0]?.weight || '1kg';
                        const defaultPrice = item.weightPrices[0]?.price || 0;

                        return (
                          <div
                            key={item.id}
                            className={`p-2.5 rounded-2xl border transition-all flex items-center gap-3 ${
                              isCurrentProduct
                                ? 'bg-amber-50/90 border-amber-300 ring-2 ring-amber-200'
                                : 'bg-slate-50/80 border-gray-200 hover:border-emerald-300'
                            }`}
                          >
                            <img
                              src={item.images[0]}
                              alt={item.nameEn}
                              className="w-12 h-12 rounded-xl object-cover shrink-0 border border-gray-200"
                            />

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1">
                                <h6 className="text-xs font-bold text-gray-900 truncate">
                                  {lang === 'ta' ? item.nameTa : item.nameEn}
                                </h6>
                              </div>

                              <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                                <span className="font-extrabold text-[#1B5E20]">
                                  Rs. {defaultPrice}
                                </span>
                                <span className="text-gray-400">• {defaultWeight}</span>
                                {isCurrentProduct && (
                                  <span className="text-[9px] font-black bg-[#FF6F00] text-white px-1.5 py-0.2 rounded">
                                    {lang === 'ta' ? 'தற்போதைய பொருள்' : 'Current Item'}
                                  </span>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              disabled={!item.inStock}
                              onClick={() => handleAddSingleIngredientToCart(item)}
                              className={`px-2.5 py-1.5 rounded-xl font-extrabold text-[11px] shrink-0 flex items-center gap-1 transition-all ${
                                addedIngredientId === item.id
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#1B5E20] hover:bg-green-800 text-white shadow-2xs'
                              }`}
                            >
                              {addedIngredientId === item.id ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>{lang === 'ta' ? 'சேர்' : 'Add'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cooking Steps Accordion / List */}
                  <div className="pt-2 border-t border-gray-100">
                    <h5 className="text-xs font-black text-gray-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#1B5E20]" />
                      <span>{lang === 'ta' ? 'தயாரிக்கும் முறை:' : 'Preparation Instructions:'}</span>
                    </h5>

                    <ol className="space-y-2 text-xs text-gray-700">
                      {(lang === 'ta' ? activeRecipe.stepsTa : activeRecipe.stepsEn).map(
                        (step, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 bg-gray-50 p-2.5 rounded-xl border border-gray-200/80"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#1B5E20] text-white font-black text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="font-medium leading-relaxed">{step}</span>
                          </li>
                        )
                      )}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* REVIEWS & RATINGS TAB */
            <div className="p-6 space-y-6">
              {/* Summary Score Header */}
              <div className="bg-amber-50/80 rounded-2xl p-5 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left flex items-center gap-4">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-amber-200 text-center min-w-[90px]">
                    <div className="text-3xl font-black text-[#FF6F00]">{avgRating}</div>
                    <div className="flex justify-center text-amber-400 my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.round(Number(avgRating))
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-[10px] text-gray-500 font-bold">
                      {productReviews.length} {lang === 'ta' ? 'மதிப்பீடுகள்' : 'Ratings'}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-black text-gray-900 text-base">
                      {lang === 'ta' ? 'வாடிக்கையாளர் கருத்துக்கள்' : 'Customer Ratings & Reviews'}
                    </h3>
                    <p className="text-xs text-gray-600 mt-0.5">
                      {lang === 'ta'
                        ? 'TP VV MART இல் வாங்கப்பட்ட உண்மையான வாடிக்கையாளர் விமர்சனங்கள்'
                        : 'Verified product reviews from our local island customers'}
                    </p>
                    {hasPurchased && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-800 font-extrabold bg-emerald-100 px-2.5 py-0.5 rounded-full mt-2">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'ta' ? 'உறுதிசெய்யப்பட்ட வாடிக்கையாளர்' : 'Verified Buyer'}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* WRITE A REVIEW FORM */}
              <form
                onSubmit={handleReviewSubmit}
                className="bg-white border-2 border-green-100 rounded-2xl p-4 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm text-[#1B5E20] flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 text-[#FF6F00]" />
                    <span>
                      {lang === 'ta' ? 'உங்கள் கருத்துரையை எழுதுங்கள்' : 'Submit Product Review'}
                    </span>
                  </h4>
                  {hasPurchased && (
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      ✓ {lang === 'ta' ? 'வாங்கிய பொருள்' : 'Verified Purchase'}
                    </span>
                  )}
                </div>

                {/* Rating Star Picker */}
                <div>
                  <label className="text-[11px] font-bold text-gray-500 block mb-1">
                    {lang === 'ta' ? 'நட்சத்திர மதிப்பீடு (1 - 5):' : 'Select Rating:'}
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-1 hover:scale-125 transition-transform"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            (hoverRating !== null ? hoverRating >= star : newRating >= star)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-black text-amber-600 ml-2">
                      {hoverRating !== null ? hoverRating : newRating} / 5
                    </span>
                  </div>
                </div>

                {/* Name & Text Review */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-1">
                    <label className="text-[11px] font-bold text-gray-500 block mb-1">
                      {lang === 'ta' ? 'உங்கள் பெயர்:' : 'Your Name:'}
                    </label>
                    <input
                      type="text"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      placeholder={lang === 'ta' ? 'பெயர்' : 'Your Name'}
                      required
                      className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent outline-none font-medium"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-gray-500 block mb-1">
                      {lang === 'ta' ? 'உங்கள் அனுபவம் / விமர்சனம்:' : 'Your Short Review:'}
                    </label>
                    <input
                      type="text"
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder={
                        lang === 'ta'
                          ? 'எ.கா: சிறந்த தரம், நல்ல சுவை & விரைவான விநியோகம்'
                          : 'e.g. Fresh quality, great taste & fast island delivery'
                      }
                      required
                      className="w-full text-xs p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent outline-none font-medium"
                    />
                  </div>
                </div>

                {submittedSuccess && (
                  <div className="p-2.5 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>
                      {lang === 'ta'
                        ? 'நன்றி! உங்கள் விமர்சனம் வெற்றிகரமாக பதிவிடப்பட்டது.'
                        : 'Thank you! Your review has been submitted successfully.'}
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#1B5E20] hover:bg-green-800 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'ta' ? 'விமர்சனத்தை சமர்ப்பிக்க' : 'Submit Review'}</span>
                </button>
              </form>

              {/* LIST OF REVIEWS */}
              <div className="space-y-3">
                <h4 className="font-black text-sm text-gray-900 flex items-center justify-between border-b pb-2">
                  <span>
                    {lang === 'ta' ? 'சமீபத்திய விமர்சனங்கள்' : 'Recent Reviews'}{' '}
                    ({productReviews.length})
                  </span>
                </h4>

                {productReviews.length === 0 ? (
                  <div className="text-center py-8 bg-gray-50 rounded-2xl border border-gray-200/80">
                    <ThumbsUp className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs text-gray-500 font-bold">
                      {lang === 'ta'
                        ? 'இன்னும் விமர்சனங்கள் இல்லை. முதன்முதலாக உங்கள் விமர்சனத்தை எழுதுங்கள்!'
                        : 'No reviews submitted yet. Be the first to review this product!'}
                    </p>
                  </div>
                ) : (
                  productReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 bg-gray-50/90 rounded-2xl border border-gray-200/80 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[#1B5E20] text-white flex items-center justify-center font-black text-xs uppercase">
                            {rev.userName.charAt(0)}
                          </div>
                          <div>
                            <span className="font-extrabold text-gray-900 block leading-tight">
                              {rev.userName}
                            </span>
                            {rev.verifiedPurchase && (
                              <span className="text-[9px] text-emerald-700 font-bold flex items-center gap-0.5">
                                <UserCheck className="w-3 h-3" />
                                <span>{lang === 'ta' ? 'உறுதிசெய்யப்பட்ட வாங்குபவர்' : 'Verified Purchase'}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-gray-400">{rev.date}</span>
                        </div>
                      </div>

                      <p className="text-gray-700 leading-relaxed font-medium bg-white p-2.5 rounded-xl border border-gray-100">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

