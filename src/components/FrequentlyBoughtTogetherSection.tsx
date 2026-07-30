import React, { useState } from 'react';
import { ShoppingBag, Check, Plus, Sparkles, Tag, Layers, TrendingUp } from 'lucide-react';
import { Language, Product, WeightOption } from '../types';
import { getFrequentlyBoughtTogether, FrequentlyBoughtPair } from '../utils/orderAnalytics';

interface FrequentlyBoughtTogetherProps {
  product: Product;
  allProducts: Product[];
  orders?: any[];
  lang: Language;
  onAddToCart: (p: Product, weight: WeightOption, qty: number) => void;
}

export const FrequentlyBoughtTogetherSection: React.FC<FrequentlyBoughtTogetherProps> = ({
  product,
  allProducts,
  orders = [],
  lang,
  onAddToCart,
}) => {
  const recommendation = getFrequentlyBoughtTogether(product, allProducts, orders);
  const pairs = recommendation.frequentlyBoughtPairs;

  if (pairs.length === 0) return null;

  // Selected state for items in bundle (main item is always selected)
  const [selectedItemIds, setSelectedItemIds] = useState<Record<string, boolean>>({
    [product.id]: true,
    ...pairs.reduce((acc, pair) => ({ ...acc, [pair.product.id]: true }), {}),
  });

  // Selected weights for items in bundle
  const [selectedWeights, setSelectedWeights] = useState<Record<string, WeightOption>>({
    [product.id]: product.weightPrices[0]?.weight || '1kg',
    ...pairs.reduce(
      (acc, pair) => ({
        ...acc,
        [pair.product.id]: pair.product.weightPrices[0]?.weight || '1kg',
      }),
      {}
    ),
  });

  const [addedSuccess, setAddedSuccess] = useState(false);

  const toggleItem = (id: string) => {
    if (id === product.id) return; // Main product cannot be unselected
    setSelectedItemIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setWeight = (id: string, weight: WeightOption) => {
    setSelectedWeights((prev) => ({ ...prev, [id]: weight }));
  };

  // Calculate prices for selected items
  const activeItems: { product: Product; weight: WeightOption; price: number }[] = [];

  // Main item
  if (selectedItemIds[product.id]) {
    const w = selectedWeights[product.id] || product.weightPrices[0]?.weight || '1kg';
    const wp = product.weightPrices.find((p) => p.weight === w) || product.weightPrices[0];
    activeItems.push({ product, weight: w, price: wp?.price || 0 });
  }

  // Pair items
  pairs.forEach((pair) => {
    if (selectedItemIds[pair.product.id]) {
      const w = selectedWeights[pair.product.id] || pair.product.weightPrices[0]?.weight || '1kg';
      const wp =
        pair.product.weightPrices.find((p) => p.weight === w) || pair.product.weightPrices[0];
      activeItems.push({ product: pair.product, weight: w, price: wp?.price || 0 });
    }
  });

  const rawTotal = activeItems.reduce((sum, item) => sum + item.price, 0);

  // Apply 5% Combo Savings if 2+ items selected
  const hasBundleDiscount = activeItems.length >= 2;
  const discountPercent = hasBundleDiscount ? 5 : 0;
  const comboTotal = Math.round(rawTotal * (1 - discountPercent / 100));
  const savingsAmount = rawTotal - comboTotal;

  const handleAddBundleToCart = () => {
    activeItems.forEach((item) => {
      onAddToCart(item.product, item.weight, 1);
    });
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 3000);
  };

  return (
    <div className="mb-6 p-4 sm:p-5 bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-emerald-50/80 border-2 border-amber-300/80 rounded-3xl shadow-sm space-y-4">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#FF6F00] to-amber-500 text-white flex items-center justify-center font-black shadow-2xs shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
              <span>
                {lang === 'ta'
                  ? 'அடிக்கடி சேர்ந்து வாங்கப்படும் பொருட்கள்'
                  : 'Frequently Bought Together'}
              </span>
              <span className="text-[10px] bg-amber-200 text-amber-950 px-2 py-0.5 rounded-full font-extrabold border border-amber-300">
                Combo Deal
              </span>
            </h4>
            <p className="text-[11px] text-amber-800 font-bold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#FF6F00]" />
              <span>
                {lang === 'ta'
                  ? 'முந்தைய வாடிக்கையாளர்களின் ஆர்டர் பகுப்பாய்வின் அடிப்படையில்'
                  : `Analyzed from previous completed customer orders`}
              </span>
            </p>
          </div>
        </div>

        <span className="text-[10px] font-extrabold bg-emerald-100 text-[#1B5E20] px-2.5 py-1 rounded-xl border border-emerald-300 shadow-2xs">
          📊 Pattern Verified
        </span>
      </div>

      {/* Visual Bundle Items Grid */}
      <div className="flex flex-col lg:flex-row items-center gap-4">
        {/* Items List */}
        <div className="flex-1 w-full space-y-3">
          {/* Main Product Item Card */}
          <BundleItemRow
            product={product}
            isSelected={selectedItemIds[product.id]}
            isMain
            selectedWeight={selectedWeights[product.id]}
            onToggle={() => toggleItem(product.id)}
            onSelectWeight={(w) => setWeight(product.id, w)}
            lang={lang}
          />

          {/* Pair Items Cards */}
          {pairs.map((pair, idx) => (
            <React.Fragment key={pair.product.id}>
              <div className="flex justify-center -my-1">
                <span className="bg-amber-200 text-amber-900 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shadow-2xs border border-amber-300">
                  +
                </span>
              </div>
              <BundleItemRow
                product={pair.product}
                isSelected={selectedItemIds[pair.product.id]}
                isMain={false}
                selectedWeight={selectedWeights[pair.product.id]}
                onToggle={() => toggleItem(pair.product.id)}
                onSelectWeight={(w) => setWeight(pair.product.id, w)}
                coOccurrencePercent={pair.coOccurrencePercent}
                isOrderHistoryBased={pair.isOrderHistoryBased}
                lang={lang}
              />
            </React.Fragment>
          ))}
        </div>

        {/* Bundle Price & Add to Cart Action Sidebar */}
        <div className="w-full lg:w-60 bg-white p-4 rounded-2xl border border-amber-200 shadow-sm flex flex-col justify-between space-y-3 shrink-0 text-center lg:text-left">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase text-gray-500 tracking-wider block">
              {lang === 'ta'
                ? `தேர்ந்தெடுக்கப்பட்ட பொருட்கள் (${activeItems.length})`
                : `Selected Combo (${activeItems.length} items)`}
            </span>

            <div className="flex items-baseline justify-center lg:justify-start gap-2">
              <span className="text-2xl font-black text-[#FF6F00]">
                Rs. {comboTotal.toLocaleString()}
              </span>
              {hasBundleDiscount && savingsAmount > 0 && (
                <span className="text-xs text-gray-400 line-through font-bold">
                  Rs. {rawTotal.toLocaleString()}
                </span>
              )}
            </div>

            {hasBundleDiscount && (
              <div className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-300">
                <Tag className="w-3 h-3 text-emerald-700" />
                <span>
                  {lang === 'ta'
                    ? `சேர்க்கை தள்ளுபடி (-${discountPercent}%): Rs. ${savingsAmount} சேமிப்பு`
                    : `Bundle Discount (-${discountPercent}%): Save Rs. ${savingsAmount}`}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddBundleToCart}
            disabled={activeItems.length === 0}
            className={`w-full py-3 px-3 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 ${
              addedSuccess
                ? 'bg-emerald-600 text-white'
                : 'bg-gradient-to-r from-[#1B5E20] to-green-800 hover:from-green-800 hover:to-emerald-900 text-white border border-green-700'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check className="w-4 h-4 text-amber-300" />
                <span>
                  {lang === 'ta' ? 'காம்போ சேர்க்கப்பட்டது!' : 'Combo Added to Cart!'}
                </span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>
                  {lang === 'ta'
                    ? `காம்போவை கூடையில் சேர்க்க (Rs.${comboTotal})`
                    : `Add Combo to Cart (Rs.${comboTotal.toLocaleString()})`}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

interface BundleItemRowProps {
  product: Product;
  isSelected: boolean;
  isMain: boolean;
  selectedWeight: WeightOption;
  onToggle: () => void;
  onSelectWeight: (w: WeightOption) => void;
  coOccurrencePercent?: number;
  isOrderHistoryBased?: boolean;
  lang: Language;
}

const BundleItemRow: React.FC<BundleItemRowProps> = ({
  product,
  isSelected,
  isMain,
  selectedWeight,
  onToggle,
  onSelectWeight,
  coOccurrencePercent,
  isOrderHistoryBased = true,
  lang,
}) => {
  const currentVariant =
    product.weightPrices.find((wp) => wp.weight === selectedWeight) || product.weightPrices[0];

  return (
    <div
      className={`p-3 rounded-2xl border transition-all flex items-center gap-3 ${
        isSelected
          ? 'bg-white border-amber-300 shadow-xs ring-1 ring-amber-200'
          : 'bg-gray-50/80 border-gray-200 opacity-60'
      }`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isSelected}
        disabled={isMain}
        onChange={onToggle}
        className="w-4 h-4 accent-[#1B5E20] rounded cursor-pointer disabled:cursor-not-allowed"
      />

      {/* Product Image */}
      <img
        src={product.images[0]}
        alt={product.nameEn}
        className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0"
      />

      {/* Info & Weight Selector */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <h5 className="text-xs font-bold text-gray-900 truncate">
            {lang === 'ta' ? product.nameTa : product.nameEn}
          </h5>

          {isMain ? (
            <span className="text-[9px] font-black bg-[#FF6F00] text-white px-1.5 py-0.2 rounded">
              {lang === 'ta' ? 'தற்போதைய பொருள்' : 'This Item'}
            </span>
          ) : coOccurrencePercent ? (
            <span className="text-[9px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded border border-amber-300">
              ⚡ {coOccurrencePercent}% {lang === 'ta' ? 'ஆர்டர்களில் இணைந்துள்ளது' : 'bought together'}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2 mt-1">
          {/* Weight Options Picker */}
          <select
            value={selectedWeight}
            onChange={(e) => onSelectWeight(e.target.value as WeightOption)}
            className="text-[11px] font-bold bg-gray-100 border border-gray-300 rounded-lg px-2 py-0.5 text-gray-800 focus:outline-none"
          >
            {product.weightPrices.map((wp) => (
              <option key={wp.weight} value={wp.weight}>
                {wp.weight} - Rs.{wp.price}
              </option>
            ))}
          </select>

          <span className="text-xs font-extrabold text-[#1B5E20]">
            Rs. {currentVariant?.price}
          </span>
        </div>
      </div>
    </div>
  );
};
