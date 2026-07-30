import React, { useState, useEffect } from 'react';
import {
  User,
  MapPin,
  Phone,
  Globe,
  MessageSquare,
  Shield,
  Check,
  Save,
  Star,
  Gift,
  Award,
  Sparkles,
  TrendingUp,
  Info,
  Zap,
  ShoppingBag,
  ListChecks,
  Plus,
  Trash2,
  RefreshCw,
  PlusCircle,
  ShoppingBasket,
  CheckCircle2,
  Calendar,
  History,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  X,
  Clock,
  Filter,
  Wallet,
  PieChart,
  AlertTriangle,
} from 'lucide-react';
import { DeliveryArea, Language, UserProfile, Product, WeightOption, LoyaltyTransaction, CartItem } from '../types';
import { DELIVERY_AREAS, WHATSAPP_NUMBER, INITIAL_PRODUCTS, INITIAL_LOYALTY_TRANSACTIONS } from '../data/mockData';

interface WeeklyListItem {
  productId: string;
  weight: string;
  quantity: number;
}

interface ProfileViewProps {
  profile: UserProfile;
  lang: Language;
  products?: Product[];
  cartItems?: CartItem[];
  onLanguageToggle: () => void;
  onUpdateProfile: (updated: UserProfile) => void;
  onOpenAdmin: () => void;
  isAdmin: boolean;
  onAddToCart?: (product: Product, selectedWeight: WeightOption, quantity?: number) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  lang,
  products = INITIAL_PRODUCTS,
  cartItems = [],
  onLanguageToggle,
  onUpdateProfile,
  onOpenAdmin,
  isAdmin,
  onAddToCart,
}) => {
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [area, setArea] = useState<DeliveryArea>(profile.area);
  const [saved, setSaved] = useState(false);

  // WEEKLY BUDGET PLANNER STATE
  const [budgetAmount, setBudgetAmount] = useState<number>(profile.weeklyBudget ?? 5000);
  const [budgetSaved, setBudgetSaved] = useState<boolean>(false);

  useEffect(() => {
    if (profile.weeklyBudget !== undefined) {
      setBudgetAmount(profile.weeklyBudget);
    }
  }, [profile.weeklyBudget]);

  const handleSaveBudget = (amount: number) => {
    const cleanAmount = Math.max(0, amount);
    onUpdateProfile({
      ...profile,
      weeklyBudget: cleanAmount,
    });
    setBudgetSaved(true);
    setTimeout(() => setBudgetSaved(false), 2500);
  };

  const currentCartTotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const budgetPercent = budgetAmount > 0 ? Math.round((currentCartTotal / budgetAmount) * 100) : 0;
  const remainingBudget = budgetAmount - currentCartTotal;
  const isBudgetExceeded = currentCartTotal > budgetAmount;

  // WEEKLY SHOPPING LIST STATE
  const DEFAULT_WEEKLY_ITEMS: WeeklyListItem[] = [
    { productId: 'p1', weight: '5kg', quantity: 1 },
    { productId: 'p2', weight: '500g', quantity: 1 },
    { productId: 'p4', weight: '1L', quantity: 1 },
    { productId: 'p5', weight: '250g', quantity: 1 },
  ];

  const [weeklyList, setWeeklyList] = useState<WeeklyListItem[]>(() => {
    try {
      const savedList = localStorage.getItem('tp_vv_weekly_shopping_list');
      if (savedList) {
        const parsed = JSON.parse(savedList);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.error('Failed to load weekly list', err);
    }
    return DEFAULT_WEEKLY_ITEMS;
  });

  const [selectedAddProductId, setSelectedAddProductId] = useState<string>(
    products[0]?.id || 'p1'
  );
  const [selectedAddWeight, setSelectedAddWeight] = useState<string>('');
  const [selectedAddQty, setSelectedAddQty] = useState<number>(1);
  const [addedAllSuccess, setAddedAllSuccess] = useState<boolean>(false);

  // LOYALTY HISTORY MODAL STATE
  const [showLoyaltyModal, setShowLoyaltyModal] = useState<boolean>(false);
  const [historyFilter, setHistoryFilter] = useState<'all' | 'earned' | 'redeemed' | 'bonus'>('all');
  const [historySearch, setHistorySearch] = useState<string>('');

  const [loyaltyTransactions] = useState<LoyaltyTransaction[]>(() => {
    try {
      const saved = localStorage.getItem('tp_vv_loyalty_transactions');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (err) {
      console.error('Failed to load loyalty transactions', err);
    }
    return INITIAL_LOYALTY_TRANSACTIONS;
  });

  const filteredTransactions = loyaltyTransactions.filter((tx) => {
    if (historyFilter !== 'all' && tx.type !== historyFilter) return false;
    if (historySearch.trim()) {
      const q = historySearch.toLowerCase();
      const matchDescEn = tx.descriptionEn.toLowerCase().includes(q);
      const matchDescTa = tx.descriptionTa.toLowerCase().includes(q);
      const matchOrder = tx.orderId ? tx.orderId.toLowerCase().includes(q) : false;
      return matchDescEn || matchDescTa || matchOrder;
    }
    return true;
  });

  const totalEarnedPoints = loyaltyTransactions
    .filter((t) => t.type === 'earned' || t.type === 'bonus')
    .reduce((sum, t) => sum + t.points, 0);

  const totalRedeemedPoints = loyaltyTransactions
    .filter((t) => t.type === 'redeemed')
    .reduce((sum, t) => sum + t.points, 0);

  // Update default selected weight when chosen add product changes
  useEffect(() => {
    const p = products.find((prod) => prod.id === selectedAddProductId);
    if (p && p.weightPrices.length > 0) {
      setSelectedAddWeight(p.weightPrices[0].weight);
    }
  }, [selectedAddProductId, products]);

  // Persist weekly list
  const saveWeeklyList = (newList: WeeklyListItem[]) => {
    setWeeklyList(newList);
    localStorage.setItem('tp_vv_weekly_shopping_list', JSON.stringify(newList));
  };

  const handleAddToList = () => {
    const prod = products.find((p) => p.id === selectedAddProductId);
    if (!prod) return;

    const weightToUse =
      selectedAddWeight || prod.weightPrices[0]?.weight || '1kg';

    const existingIdx = weeklyList.findIndex(
      (item) => item.productId === selectedAddProductId && item.weight === weightToUse
    );

    let updated: WeeklyListItem[];
    if (existingIdx >= 0) {
      updated = weeklyList.map((item, idx) =>
        idx === existingIdx
          ? { ...item, quantity: item.quantity + selectedAddQty }
          : item
      );
    } else {
      updated = [
        ...weeklyList,
        {
          productId: selectedAddProductId,
          weight: weightToUse,
          quantity: selectedAddQty,
        },
      ];
    }

    saveWeeklyList(updated);
    setSelectedAddQty(1);
  };

  const handleRemoveFromList = (productId: string, weight: string) => {
    const updated = weeklyList.filter(
      (item) => !(item.productId === productId && item.weight === weight)
    );
    saveWeeklyList(updated);
  };

  const handleUpdateItemQty = (
    productId: string,
    weight: string,
    delta: number
  ) => {
    const updated = weeklyList
      .map((item) => {
        if (item.productId === productId && item.weight === weight) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as WeeklyListItem[];

    saveWeeklyList(updated);
  };

  const handleUpdateItemWeight = (
    productId: string,
    oldWeight: string,
    newWeight: string
  ) => {
    const updated = weeklyList.map((item) => {
      if (item.productId === productId && item.weight === oldWeight) {
        return { ...item, weight: newWeight };
      }
      return item;
    });
    saveWeeklyList(updated);
  };

  const handleResetToDefaultList = () => {
    saveWeeklyList(DEFAULT_WEEKLY_ITEMS);
  };

  // Calculate total price of weekly list
  const calculatedListTotal = weeklyList.reduce((sum, item) => {
    const p = products.find((prod) => prod.id === item.productId);
    if (!p) return sum;
    const variant =
      p.weightPrices.find((w) => w.weight === item.weight) || p.weightPrices[0];
    const price = variant ? variant.price : 0;
    return sum + price * item.quantity;
  }, 0);

  // Add Entire List to Cart Handler
  const handleAddEntireListToCart = () => {
    if (!onAddToCart || weeklyList.length === 0) return;

    weeklyList.forEach((item) => {
      const p = products.find((prod) => prod.id === item.productId);
      if (p) {
        onAddToCart(p, item.weight as WeightOption, item.quantity);
      }
    });

    setAddedAllSuccess(true);
    setTimeout(() => {
      setAddedAllSuccess(false);
    }, 4500);
  };

  const points = profile.loyaltyPoints ?? 35; // Default points balance if unassigned
  const redeemValue = points * 1000; // 1 point = Rs. 1000 discount

  // Tier calculation
  let tierName = lang === 'ta' ? 'வெண்கலம் (Bronze)' : 'Bronze Member';
  let tierBadgeBg = 'bg-amber-100 text-amber-900 border-amber-300';
  if (points >= 150) {
    tierName = lang === 'ta' ? 'வைரம் (Diamond VIP)' : 'Diamond VIP';
    tierBadgeBg = 'bg-cyan-100 text-cyan-900 border-cyan-300';
  } else if (points >= 75) {
    tierName = lang === 'ta' ? 'தங்கம் (Gold VIP)' : 'Gold VIP';
    tierBadgeBg = 'bg-amber-200 text-amber-950 border-amber-400';
  } else if (points >= 25) {
    tierName = lang === 'ta' ? 'வெள்ளி (Silver)' : 'Silver Member';
    tierBadgeBg = 'bg-slate-200 text-slate-900 border-slate-300';
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name,
      phone,
      address,
      area,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* Profile Card */}
      <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-emerald-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl font-black border border-white/30 text-amber-300 shadow-inner">
              {name ? name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h2 className="text-xl font-black">{name || 'Valued Customer'}</h2>
              <p className="text-xs text-green-100 flex items-center gap-1 mt-0.5">
                <Phone className="w-3 h-3" />
                <span>{phone || '+94 77 431 6842'}</span>
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-[#FF6F00] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                  Jaffna & Island Member
                </span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${tierBadgeBg}`}>
                  {tierName}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3 px-4 rounded-2xl border border-white/20 text-center shrink-0 w-full sm:w-auto">
            <div className="text-[10px] uppercase font-extrabold text-amber-300 tracking-wider">
              {lang === 'ta' ? 'வாடிக்கையாளர் புள்ளிகள்' : 'Loyalty Points'}
            </div>
            <div className="text-2xl font-black text-amber-300 flex items-center justify-center gap-1">
              <Star className="w-5 h-5 fill-amber-300 text-amber-300 animate-pulse" />
              <span>{points}</span>
            </div>
            <div className="text-[10px] text-emerald-100">
              = Rs. {redeemValue} {lang === 'ta' ? 'தள்ளுபடி மதிப்பு' : 'Discount Value'}
            </div>
          </div>
        </div>
      </div>

      {/* WEEKLY BUDGET PLANNER FEATURE SECTION */}
      <div className="bg-white rounded-3xl p-6 border-2 border-emerald-600/30 shadow-lg space-y-5 relative overflow-hidden">
        {/* Decorative background accent */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-100 rounded-full blur-2xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#1B5E20] to-emerald-700 text-white flex items-center justify-center font-black shadow-md shrink-0">
              <Wallet className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-gray-900">
                  {lang === 'ta' ? 'வாராந்திர பட்ஜெட் திட்டமிடுபவர்' : 'Weekly Grocery Budget Planner'}
                </h3>
                <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-amber-300">
                  Smart Spending
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                {lang === 'ta'
                  ? 'உங்கள் வாராந்திர மளிகைப் பட்ஜெட்டை நிர்ணயித்து, கூடை செலவுகளைக் கட்டுப்படுத்துங்கள்!'
                  : 'Set your weekly target grocery limit & track live shopping cart spending alerts!'}
              </p>
            </div>
          </div>

          {budgetSaved && (
            <span className="text-xs font-black bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1 animate-fadeIn shrink-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{lang === 'ta' ? 'பட்ஜெட் சேமிக்கப்பட்டது!' : 'Budget Saved!'}</span>
            </span>
          )}
        </div>

        {/* Quick Preset Buttons & Input Field */}
        <div className="space-y-3">
          <label className="text-xs font-black text-gray-700 uppercase tracking-wider block">
            {lang === 'ta' ? 'வாராந்திர பட்ஜெட் தொகையை நிர்ணயிக்கவும் (ரூ.):' : 'Set Your Weekly Target Grocery Budget (Rs.):'}
          </label>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">
                Rs.
              </span>
              <input
                type="number"
                min="500"
                step="500"
                value={budgetAmount}
                onChange={(e) => setBudgetAmount(Math.max(0, Number(e.target.value)))}
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-2xl font-black text-gray-900 text-sm focus:border-[#1B5E20] focus:bg-white focus:outline-none transition-all"
                placeholder="e.g. 5000"
              />
            </div>

            <button
              type="button"
              onClick={() => handleSaveBudget(budgetAmount)}
              className="py-2.5 px-6 bg-[#1B5E20] hover:bg-green-800 text-white font-black text-xs rounded-2xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 shrink-0"
            >
              <Save className="w-4 h-4 text-amber-300" />
              <span>{lang === 'ta' ? 'பட்ஜெட்டைச் சேமிக்கவும்' : 'Save Weekly Budget'}</span>
            </button>
          </div>

          {/* Quick Presets */}
          <div className="flex items-center gap-2 flex-wrap pt-1">
            <span className="text-[11px] font-bold text-gray-500">
              {lang === 'ta' ? 'விரைவுத் தேர்வுகள்:' : 'Quick Presets:'}
            </span>
            {[3000, 5000, 8000, 10000, 15000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setBudgetAmount(preset);
                  handleSaveBudget(preset);
                }}
                className={`px-3 py-1 rounded-xl text-xs font-black border transition-all ${
                  budgetAmount === preset
                    ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-2xs'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200'
                }`}
              >
                Rs. {preset.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Real-time Cart Spending vs Budget Health Widget */}
        <div className="p-4 bg-gradient-to-br from-gray-50 via-amber-50/30 to-emerald-50/50 rounded-2xl border border-gray-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between text-xs gap-2">
            <span className="font-extrabold text-gray-800 flex items-center gap-1.5">
              <PieChart className="w-4 h-4 text-[#1B5E20]" />
              <span>{lang === 'ta' ? 'தற்போதைய கூடை செலவு நிலை:' : 'Current Cart Spending vs Weekly Budget:'}</span>
            </span>

            <span className="font-black text-gray-900 bg-white px-2.5 py-1 rounded-xl border border-gray-200 shadow-2xs">
              Rs. {currentCartTotal.toLocaleString()} / Rs. {budgetAmount.toLocaleString()}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-3.5 rounded-full overflow-hidden p-0.5 border border-gray-300 relative">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isBudgetExceeded
                  ? 'bg-red-600 animate-pulse'
                  : budgetPercent >= 80
                  ? 'bg-amber-500'
                  : 'bg-emerald-600'
              }`}
              style={{ width: `${Math.min(100, budgetPercent)}%` }}
            />
          </div>

          {/* Stats & Status Message */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs pt-1">
            <div className="flex items-center gap-1.5 font-bold">
              {isBudgetExceeded ? (
                <span className="text-red-700 bg-red-100 px-3 py-1 rounded-xl border border-red-300 font-black flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>
                    {lang === 'ta'
                      ? `எச்சரிக்கை: ரூ. ${Math.abs(remainingBudget).toLocaleString()} வரம்பை தாண்டியுள்ளது!`
                      : `Exceeds Budget by Rs. ${Math.abs(remainingBudget).toLocaleString()}!`}
                  </span>
                </span>
              ) : (
                <span className="text-emerald-800 bg-emerald-100 px-3 py-1 rounded-xl border border-emerald-300 font-black flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {lang === 'ta'
                      ? `ரூ. ${remainingBudget.toLocaleString()} மீதம் உள்ளது (${100 - budgetPercent}%)`
                      : `Rs. ${remainingBudget.toLocaleString()} Remaining (${100 - budgetPercent}%)`}
                  </span>
                </span>
              )}
            </div>

            <p className="text-[11px] text-gray-500 font-medium italic">
              {lang === 'ta'
                ? 'கொள்முதல் கூடையில் இதற்கான எச்சரிக்கை பார் நேரலையாகக் காட்டப்படும்'
                : 'CartDrawer alerts live if your cart total exceeds this weekly limit.'}
            </p>
          </div>
        </div>
      </div>

      {/* WEEKLY SHOPPING LIST FEATURE SECTION */}
      <div className="bg-white rounded-3xl p-6 border-2 border-emerald-600/30 shadow-lg space-y-5 relative overflow-hidden">
        {/* Decorative background accent */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-100 rounded-full blur-2xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1B5E20] text-white flex items-center justify-center font-black shadow-md shrink-0">
              <Calendar className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-gray-900">
                  {lang === 'ta' ? 'வாராந்திர மளிகைப் பட்டியல்' : 'Weekly Family Shopping List'}
                </h3>
                <span className="bg-emerald-100 text-[#1B5E20] text-[10px] font-black px-2 py-0.5 rounded-md border border-emerald-300">
                  {weeklyList.length} {lang === 'ta' ? 'பொருட்கள்' : 'Items'}
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                {lang === 'ta'
                  ? 'அடிக்கடி வாங்கும் பொருட்களைச் சேமித்து, ஒரே கிளிக்கில் கார்ட்டில் சேர்க்கலாம்!'
                  : 'Save your recurring grocery essentials & add the entire list to your cart in one click!'}
              </p>
            </div>
          </div>

          {/* Reset to Default Bundle Button */}
          <button
            type="button"
            onClick={handleResetToDefaultList}
            className="text-xs font-bold text-gray-500 hover:text-[#1B5E20] flex items-center gap-1 self-start sm:self-center transition-colors"
            title={lang === 'ta' ? 'இயல்பு நிலைக்கு மீட்டமை' : 'Reset to default Jaffna bundle'}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{lang === 'ta' ? 'மீட்டமைக்க' : 'Reset List'}</span>
          </button>
        </div>

        {/* Added All Success Banner */}
        {addedAllSuccess && (
          <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shadow-md flex items-center justify-between gap-3 animate-fadeIn">
            <div className="flex items-center gap-2 text-xs font-bold">
              <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
              <span>
                {lang === 'ta'
                  ? `வெற்றி! ${weeklyList.length} பொருட்களும் (ரூ. ${calculatedListTotal}) உங்கள் கார்ட்டில் சேர்க்கப்பட்டன!`
                  : `Success! All ${weeklyList.length} items (Total: Rs. ${calculatedListTotal}) added to your cart!`}
              </span>
            </div>
            <span className="text-[10px] font-black bg-white text-[#1B5E20] px-2.5 py-1 rounded-xl shrink-0">
              {lang === 'ta' ? 'கார்ட்டைப் பார்க்கவும்' : 'Check Cart'}
            </span>
          </div>
        )}

        {/* ADD ITEM TO WEEKLY LIST CONTROLS */}
        <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200/80 space-y-3">
          <div className="text-xs font-black text-[#1B5E20] flex items-center gap-1.5">
            <PlusCircle className="w-4 h-4 text-[#FF6F00]" />
            <span>
              {lang === 'ta'
                ? 'வாராந்திர பட்டியலில் புதிய பொருளைச் சேர்க்க:'
                : 'Add Item to Weekly Shopping List:'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            {/* Product Select */}
            <div className="sm:col-span-6">
              <select
                value={selectedAddProductId}
                onChange={(e) => setSelectedAddProductId(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs font-semibold text-gray-800 focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
              >
                {products.map((prod) => (
                  <option key={prod.id} value={prod.id}>
                    {lang === 'ta' ? prod.nameTa : prod.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Weight Variant Select */}
            <div className="sm:col-span-3">
              <select
                value={selectedAddWeight}
                onChange={(e) => setSelectedAddWeight(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-xl p-2.5 text-xs font-bold text-gray-800 focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
              >
                {products
                  .find((p) => p.id === selectedAddProductId)
                  ?.weightPrices.map((wp) => (
                    <option key={wp.weight} value={wp.weight}>
                      {wp.weight} - Rs.{wp.price}
                    </option>
                  ))}
              </select>
            </div>

            {/* Add Button */}
            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={handleAddToList}
                className="w-full h-full bg-[#1B5E20] hover:bg-green-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>{lang === 'ta' ? 'சேர்க்க' : 'Add Item'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* LIST OF SAVED WEEKLY ITEMS */}
        {weeklyList.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-300 space-y-2">
            <ShoppingBasket className="w-10 h-10 text-gray-400 mx-auto" />
            <p className="text-xs font-bold text-gray-600">
              {lang === 'ta'
                ? 'வாராந்திர பட்டியலில் பொருட்கள் எதுவும் இல்லை.'
                : 'Your weekly shopping list is currently empty.'}
            </p>
            <button
              type="button"
              onClick={handleResetToDefaultList}
              className="text-xs font-extrabold text-[#1B5E20] underline hover:text-green-800"
            >
              {lang === 'ta'
                ? 'இயல்புநிலை மளிகைப் பட்டியலை ஏற்றுக'
                : 'Load default Jaffna essentials list'}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto pr-1">
              {weeklyList.map((item) => {
                const prod = products.find((p) => p.id === item.productId);
                if (!prod) return null;

                const selectedVariant =
                  prod.weightPrices.find((wp) => wp.weight === item.weight) ||
                  prod.weightPrices[0];
                const itemPrice = selectedVariant ? selectedVariant.price : 0;
                const lineTotal = itemPrice * item.quantity;

                return (
                  <div
                    key={`${item.productId}-${item.weight}`}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    {/* Item info */}
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.images[0]}
                        alt={prod.nameEn}
                        className="w-12 h-12 object-cover rounded-xl border border-gray-200 shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-black text-gray-900 leading-tight">
                          {lang === 'ta' ? prod.nameTa : prod.nameEn}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          {/* Weight Dropdown selector for live variant changes */}
                          <select
                            value={item.weight}
                            onChange={(e) =>
                              handleUpdateItemWeight(
                                item.productId,
                                item.weight,
                                e.target.value
                              )
                            }
                            className="bg-gray-100 border border-gray-300 rounded-lg text-[11px] font-bold text-gray-700 px-1.5 py-0.5 focus:outline-none"
                          >
                            {prod.weightPrices.map((wp) => (
                              <option key={wp.weight} value={wp.weight}>
                                {wp.weight}
                              </option>
                            ))}
                          </select>

                          <span className="text-xs font-bold text-[#1B5E20]">
                            Rs. {itemPrice}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity controls, Line total & Delete */}
                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      {/* Qty +/- */}
                      <div className="flex items-center bg-gray-100 rounded-xl border border-gray-300 p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateItemQty(item.productId, item.weight, -1)
                          }
                          className="w-6 h-6 rounded-lg bg-white text-gray-700 font-bold text-xs flex items-center justify-center hover:bg-gray-200 shadow-2xs"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-black text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateItemQty(item.productId, item.weight, 1)
                          }
                          className="w-6 h-6 rounded-lg bg-white text-gray-700 font-bold text-xs flex items-center justify-center hover:bg-gray-200 shadow-2xs"
                        >
                          +
                        </button>
                      </div>

                      {/* Line Total Price */}
                      <div className="text-right min-w-[70px]">
                        <span className="text-xs font-black text-gray-900 block">
                          Rs. {lineTotal}
                        </span>
                      </div>

                      {/* Remove item */}
                      <button
                        type="button"
                        onClick={() =>
                          handleRemoveFromList(item.productId, item.weight)
                        }
                        className="text-gray-400 hover:text-red-600 p-1 rounded-lg transition-colors"
                        title={lang === 'ta' ? 'நீக்கு' : 'Remove item'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ACTION FOOTER BAR WITH "ADD ENTIRE LIST TO CART" BUTTON */}
            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 bg-gradient-to-r from-emerald-50 to-amber-50 p-4 rounded-2xl border border-emerald-200">
              <div>
                <span className="text-[10px] uppercase font-black text-gray-500 tracking-wider block">
                  {lang === 'ta' ? 'வாராந்திர மொத்த மதிப்பு:' : 'Total Estimated Bundle Price:'}
                </span>
                <span className="text-xl font-black text-[#1B5E20]">
                  Rs. {calculatedListTotal}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddEntireListToCart}
                disabled={weeklyList.length === 0}
                className="w-full sm:w-auto bg-gradient-to-r from-[#FF6F00] to-amber-600 hover:from-amber-600 hover:to-[#FF6F00] text-white font-black px-6 py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all border border-amber-300/40 disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4 text-white" />
                <span>
                  {lang === 'ta'
                    ? `அனைத்தையும் கார்ட்டில் சேர்க்க (ரூ. ${calculatedListTotal})`
                    : `Add Entire List to Cart (Rs. ${calculatedListTotal})`}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Loyalty Points Rewards Hub Banner & Card */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 rounded-3xl p-6 border-2 border-amber-300/80 shadow-md relative overflow-hidden space-y-4">
        <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-[#FF6F00] text-white flex items-center justify-center font-black shadow-sm">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-black text-amber-950 flex items-center gap-1.5">
                <span>{lang === 'ta' ? 'வாடிக்கையாளர் வெகுமதி புள்ளிகள்' : 'TP VV Rewards & Loyalty Program'}</span>
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
              </h3>
              <p className="text-xs text-amber-800 font-medium">
                {lang === 'ta'
                  ? 'ஒவ்வொரு ரூ. 1,000 கொள்முதலுக்கும் 1 புள்ளி இலவசமாகப் பெறுங்கள்!'
                  : 'Earn 1 point for every Rs. 1000 spent & redeem at checkout!'}
              </p>
            </div>
          </div>

          <span className="text-xs font-black bg-amber-500 text-amber-950 px-3 py-1 rounded-full border border-amber-400 shadow-2xs">
            {points} {lang === 'ta' ? 'புள்ளிகள்' : 'PTS'}
          </span>
        </div>

        {/* Balance & Earnings Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
              {lang === 'ta' ? 'தற்போதைய கையிருப்பு' : 'Active Balance'}
            </div>
            <div className="text-xl font-black text-[#1B5E20] mt-1 flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{points} {lang === 'ta' ? 'புள்ளிகள்' : 'Points'}</span>
            </div>
            <p className="text-[10px] text-gray-500 mt-0.5">
              {lang === 'ta' ? 'செக்அவுட்டில் தள்ளுபடி பெறலாம்' : 'Ready to redeem at checkout'}
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
              {lang === 'ta' ? 'தள்ளுபடி மதிப்பு' : 'Redeem Value'}
            </div>
            <div className="text-xl font-black text-[#FF6F00] mt-1">
              Rs. {redeemValue.toLocaleString()}
            </div>
            <p className="text-[10px] text-gray-500 mt-0.5">
              1 {lang === 'ta' ? 'புள்ளி = ரூ. 1,000 தள்ளுபடி' : 'Point = Rs. 1,000 Discount'}
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-wider">
              {lang === 'ta' ? 'சம்பாதிக்கும் விகிதம்' : 'Earning Rate'}
            </div>
            <div className="text-xl font-black text-emerald-700 mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>1 PTS / Rs. 1000</span>
            </div>
            <p className="text-[10px] text-gray-500 mt-0.5">
              {lang === 'ta' ? 'எல்லா பொருட்களுக்கும் பொருந்தும்' : 'Applies to all grocery orders'}
            </p>
          </div>
        </div>

        {/* Explanation & Rules Banner */}
        <div className="bg-amber-100/70 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-950 space-y-1.5">
          <div className="font-extrabold flex items-center gap-1 text-amber-900">
            <Zap className="w-4 h-4 text-amber-600 fill-amber-500" />
            <span>{lang === 'ta' ? 'புள்ளிகளைப் பயன்படுத்துவது எவ்வாறு?' : 'How Loyalty Rewards Work:'}</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-[11px] text-amber-900 font-medium pl-1">
            <li>
              {lang === 'ta'
                ? 'ஒவ்வொரு ரூ. 1,000 தொகையான கொள்முதலுக்கும் 1 புள்ளி உங்கள் கணக்கில் சேரும்.'
                : 'For every Rs. 1,000 spent on orders, you automatically earn 1 Loyalty Point.'}
            </li>
            <li>
              {lang === 'ta'
                ? 'செக்அவுட் செய்யும்போது "புள்ளிகளைப் பயன்படுத்துக" என்பதைக் கிளிக் செய்து உடனடித் தள்ளுபடி பெறலாம்.'
                : 'At checkout, select "Redeem Loyalty Points" to get instant discounts off your grand total!'}
            </li>
            <li>
              {lang === 'ta'
                ? '1 புள்ளி = ரூ. 1,000 நேரடி தள்ளுபடிக்கு சமமாகும் (எ.கா: 10 புள்ளிகள் = ரூ. 10,000 தள்ளுபடி).'
                : '1 Point equals Rs. 1,000 off your order (e.g., 10 points = Rs. 10,000 instant discount).'}
            </li>
          </ul>
        </div>

        {/* View History Button */}
        <div className="pt-2 border-t border-amber-200/80">
          <button
            type="button"
            onClick={() => setShowLoyaltyModal(true)}
            className="w-full bg-[#FF6F00] hover:bg-amber-700 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
          >
            <History className="w-4 h-4 text-amber-200" />
            <span>
              {lang === 'ta'
                ? 'புள்ளிகள் வரலாறு மற்றும் பயன்பாட்டு விவரங்கள்'
                : 'View Detailed Points History & Breakdown'}
            </span>
          </button>
        </div>
      </div>

      {/* DETAILED LOYALTY POINTS HISTORY MODAL */}
      {showLoyaltyModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-amber-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#1B5E20] via-emerald-800 to-amber-900 p-5 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-amber-300">
                  <History className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-base font-black flex items-center gap-2">
                    <span>{lang === 'ta' ? 'புள்ளிகள் வரலாறு' : 'Loyalty Points History'}</span>
                    <span className="text-[10px] bg-amber-400 text-amber-950 font-black px-2 py-0.5 rounded-md">
                      {loyaltyTransactions.length} {lang === 'ta' ? 'பதிவுகள்' : 'Txns'}
                    </span>
                  </h3>
                  <p className="text-xs text-green-100">
                    {lang === 'ta'
                      ? 'ஆர்டர் வாரியாக ஈட்டப்பட்ட & பயன்படுத்தப்பட்ட புள்ளிகள்'
                      : 'Track earned & redeemed points per order'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowLoyaltyModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Stats Overview */}
            <div className="bg-amber-50/90 p-4 border-b border-amber-200 grid grid-cols-3 gap-2 text-center shrink-0">
              <div className="bg-white p-2.5 rounded-2xl border border-amber-200/80 shadow-2xs">
                <div className="text-[10px] font-black text-gray-400 uppercase">
                  {lang === 'ta' ? 'தற்போது' : 'Active Balance'}
                </div>
                <div className="text-base font-black text-[#1B5E20] flex items-center justify-center gap-0.5 mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{points} PTS</span>
                </div>
              </div>
              <div className="bg-white p-2.5 rounded-2xl border border-amber-200/80 shadow-2xs">
                <div className="text-[10px] font-black text-gray-400 uppercase">
                  {lang === 'ta' ? 'மொத்தம் ஈட்டியது' : 'Total Earned'}
                </div>
                <div className="text-base font-black text-emerald-700 mt-0.5">
                  +{totalEarnedPoints} PTS
                </div>
              </div>
              <div className="bg-white p-2.5 rounded-2xl border border-amber-200/80 shadow-2xs">
                <div className="text-[10px] font-black text-gray-400 uppercase">
                  {lang === 'ta' ? 'பயன்படுத்தியது' : 'Total Redeemed'}
                </div>
                <div className="text-base font-black text-rose-600 mt-0.5">
                  -{totalRedeemedPoints} PTS
                </div>
              </div>
            </div>

            {/* Filters & Search */}
            <div className="p-4 border-b border-gray-100 bg-gray-50/80 space-y-3 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={
                    lang === 'ta'
                      ? 'ஆர்டர் எண் அல்லது விவரிக்க தேடுக...'
                      : 'Search by order ID or description...'
                  }
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  className="w-full bg-white pl-9 pr-8 py-2 rounded-xl text-xs border border-gray-300 font-medium focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
                />
                {historySearch && (
                  <button
                    type="button"
                    onClick={() => setHistorySearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                <button
                  type="button"
                  onClick={() => setHistoryFilter('all')}
                  className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-colors ${
                    historyFilter === 'all'
                      ? 'bg-[#1B5E20] text-white'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {lang === 'ta' ? 'அனைத்தும்' : 'All'} ({loyaltyTransactions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryFilter('earned')}
                  className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-colors ${
                    historyFilter === 'earned'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {lang === 'ta' ? 'ஈட்டியது (+)' : 'Earned (+)'}
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryFilter('redeemed')}
                  className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-colors ${
                    historyFilter === 'redeemed'
                      ? 'bg-rose-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {lang === 'ta' ? 'பயன்படுத்தியது (-)' : 'Redeemed (-)'}
                </button>
                <button
                  type="button"
                  onClick={() => setHistoryFilter('bonus')}
                  className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-colors ${
                    historyFilter === 'bonus'
                      ? 'bg-amber-500 text-amber-950 font-black'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {lang === 'ta' ? 'போனஸ் (★)' : 'Bonus (★)'}
                </button>
              </div>
            </div>

            {/* Transaction Timeline List */}
            <div className="p-4 overflow-y-auto space-y-3 flex-1">
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <History className="w-10 h-10 text-gray-300 mx-auto" />
                  <p className="text-xs font-bold text-gray-500">
                    {lang === 'ta'
                      ? 'பதிவுகள் எதுவும் பெறப்படவில்லை.'
                      : 'No loyalty transactions found.'}
                  </p>
                </div>
              ) : (
                filteredTransactions.map((tx) => {
                  const isEarned = tx.type === 'earned' || tx.type === 'bonus';
                  const isBonus = tx.type === 'bonus';
                  const valueLkr = tx.points * 1000;

                  return (
                    <div
                      key={tx.id}
                      className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-2xs hover:border-amber-300 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black shrink-0 ${
                            isBonus
                              ? 'bg-amber-100 text-amber-700 border border-amber-300'
                              : isEarned
                              ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                              : 'bg-rose-100 text-rose-700 border border-rose-300'
                          }`}
                        >
                          {isBonus ? (
                            <Sparkles className="w-5 h-5 text-amber-600 fill-amber-400" />
                          ) : isEarned ? (
                            <ArrowDownRight className="w-5 h-5" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-xs font-black text-gray-900 leading-snug truncate">
                            {lang === 'ta' ? tx.descriptionTa : tx.descriptionEn}
                          </h4>

                          <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-0.5 flex-wrap">
                            <span className="flex items-center gap-1 font-medium">
                              <Clock className="w-3 h-3 text-gray-400 shrink-0" />
                              {tx.date}
                            </span>
                            {tx.orderId && (
                              <span className="bg-gray-100 text-gray-700 font-bold px-1.5 py-0.5 rounded-md text-[10px]">
                                #{tx.orderId}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div
                          className={`text-sm font-black ${
                            isBonus
                              ? 'text-amber-600'
                              : isEarned
                              ? 'text-emerald-700'
                              : 'text-rose-600'
                          }`}
                        >
                          {isEarned ? `+${tx.points}` : `-${tx.points}`} PTS
                        </div>
                        <div className="text-[10px] font-bold text-gray-400 mt-0.5">
                          {isEarned ? '+' : '-'}Rs. {valueLkr.toLocaleString()} Value
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-xs shrink-0">
              <span className="text-gray-500 font-medium">
                {lang === 'ta' ? '1 புள்ளி = ரூ. 1,000 தள்ளுபடி' : '1 Point = Rs. 1,000 Discount'}
              </span>
              <button
                type="button"
                onClick={() => setShowLoyaltyModal(false)}
                className="bg-gray-900 hover:bg-black text-white font-bold py-2 px-5 rounded-xl text-xs transition-colors"
              >
                {lang === 'ta' ? 'மூடுக' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings & Profile Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-sm space-y-5">
        <h3 className="text-base font-black text-[#1B5E20] border-b pb-2 flex items-center justify-between">
          <span>{lang === 'ta' ? 'தனிநபர் விவரங்கள்' : 'Personal Details & Saved Address'}</span>
          {saved && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-md">
              <Check className="w-3.5 h-3.5" />
              <span>{lang === 'ta' ? 'சேமிக்கப்பட்டது' : 'Saved'}</span>
            </span>
          )}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">
              {lang === 'ta' ? 'பெயர்:' : 'Full Name:'}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">
              {lang === 'ta' ? 'தொலைபேசி எண்:' : 'Phone Number:'}
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">
              {lang === 'ta' ? 'விருப்பமான விநியோகப் பகுதி:' : 'Preferred Delivery Area:'}
            </label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value as DeliveryArea)}
              className="w-full bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs font-bold text-gray-800 focus:ring-2 focus:ring-[#FF6F00] focus:outline-none"
            >
              {DELIVERY_AREAS.map((a) => (
                <option key={a.name} value={a.name}>
                  {a.name} (Delivery Fee: Rs.{a.fee})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">
              {lang === 'ta' ? 'வீட்டு முகவரி:' : 'Delivery Address:'}
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#1B5E20] hover:bg-green-800 text-white font-bold py-3 px-6 rounded-xl text-xs shadow-md flex items-center gap-2 transition-all active:scale-95"
        >
          <Save className="w-4 h-4" />
          <span>{lang === 'ta' ? 'விவரங்களைச் சேமிக்க' : 'Save Details'}</span>
        </button>
      </form>

      {/* App Preferences */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/90 shadow-sm mt-6 space-y-4">
        <h3 className="text-base font-black text-[#1B5E20] border-b pb-2">
          {lang === 'ta' ? 'செயலி அமைப்புகள்' : 'App Preferences'}
        </h3>

        {/* Language Switcher */}
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-[#FF6F00]" />
            <div>
              <p className="font-bold text-xs text-gray-800">
                {lang === 'ta' ? 'மொழி (Language)' : 'Display Language'}
              </p>
              <p className="text-[11px] text-gray-400">
                {lang === 'ta' ? 'தற்போது: தமிழ்' : 'Current: English'}
              </p>
            </div>
          </div>
          <button
            onClick={onLanguageToggle}
            className="bg-green-100 text-[#1B5E20] hover:bg-green-200 font-bold px-3 py-1.5 rounded-xl text-xs transition-colors"
          >
            {lang === 'ta' ? 'English - க்கு மாற்றுக' : 'Switch to தமிழ்'}
          </button>
        </div>

        {/* Admin Mode Switcher */}
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-amber-600" />
            <div>
              <p className="font-bold text-xs text-gray-800">
                {lang === 'ta' ? 'நிர்வாகி பகுதி (Admin Panel)' : 'Store Admin Dashboard'}
              </p>
              <p className="text-[11px] text-gray-400">
                {lang === 'ta' ? 'பொருட்கள் & ஆர்டர்களை நிர்வகிக்க' : 'Manage products, stocks and orders'}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenAdmin}
            className={`font-bold px-3 py-1.5 rounded-xl text-xs transition-colors ${
              isAdmin
                ? 'bg-amber-500 text-black font-extrabold'
                : 'bg-[#1B5E20] text-white hover:bg-green-800'
            }`}
          >
            {isAdmin ? 'Exit Admin' : 'Open Admin'}
          </button>
        </div>

        {/* WhatsApp Store Help desk */}
        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 flex items-center justify-between gap-3">
          <div>
            <p className="font-bold text-xs text-emerald-900">
              {lang === 'ta' ? 'வாடிக்கையாளர் உதவி மையம்' : 'Customer Helpline & WhatsApp Desk'}
            </p>
            <p className="text-[11px] text-emerald-700 mt-0.5">
              +94 77 431 6842 • TP VV PRODUCTS
            </p>
          </div>
          <a
            href={`https://wa.me/94774316842`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white font-extrabold px-3 py-2 rounded-xl text-xs flex items-center gap-1 shadow-sm hover:bg-emerald-600 transition-colors shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span>Chat</span>
          </a>
        </div>
      </div>
    </div>
  );
};
