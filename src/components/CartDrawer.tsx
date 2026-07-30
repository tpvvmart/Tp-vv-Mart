import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  MessageSquare,
  MapPin,
  Sparkles,
  FileText,
  Image as ImageIcon,
  Copy,
  Check,
  Download,
  Wallet,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { CartItem, DeliveryArea, Language } from '../types';
import { DELIVERY_AREAS, generateWhatsAppOrderUrl } from '../data/mockData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  weeklyBudget?: number;
  lang: Language;
  onUpdateQty: (productId: string, weight: string, newQty: number) => void;
  onRemoveItem: (productId: string, weight: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: (area: DeliveryArea) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  weeklyBudget,
  lang,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}) => {
  const [selectedArea, setSelectedArea] = useState<DeliveryArea>('Jaffna');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentAreaInfo =
    DELIVERY_AREAS.find((a) => a.name === selectedArea) || DELIVERY_AREAS[0];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const deliveryFee = cartItems.length > 0 ? currentAreaInfo.fee : 0;
  const grandTotal = subtotal + deliveryFee;

  // Weekly Budget calculations
  const budget = weeklyBudget || 0;
  const budgetPercent = budget > 0 ? Math.round((subtotal / budget) * 100) : 0;
  const isOverBudget = budget > 0 && subtotal > budget;
  const overAmount = isOverBudget ? subtotal - budget : 0;
  const remainingAmount = budget > 0 && !isOverBudget ? budget - subtotal : 0;

  const generateCartTextContent = () => {
    const dateStr = new Date().toLocaleDateString('en-GB');
    let text = `========================================\n`;
    text += `       TP VV MART - SHOPPING LIST\n`;
    text += `   யாழ்ப்பாணம் & தீவுப்பகுதிகள் மளிகை\n`;
    text += `========================================\n`;
    text += `Date: ${dateStr}\n`;
    text += `Delivery Area: ${selectedArea}\n`;
    text += `----------------------------------------\n\n`;

    cartItems.forEach((item, i) => {
      const nameEn = item.product.nameEn;
      const nameTa = item.product.nameTa;
      const lineTotal = item.unitPrice * item.quantity;
      text += `${i + 1}. ${nameEn} (${nameTa})\n`;
      text += `   Weight: ${item.selectedWeight} | Qty: ${item.quantity}\n`;
      text += `   Price: Rs. ${item.unitPrice.toLocaleString()} x ${item.quantity} = Rs. ${lineTotal.toLocaleString()}\n\n`;
    });

    text += `----------------------------------------\n`;
    text += `Subtotal: Rs. ${subtotal.toLocaleString()}\n`;
    text += `Delivery Fee (${selectedArea}): Rs. ${deliveryFee.toLocaleString()}\n`;
    text += `----------------------------------------\n`;
    text += `GRAND TOTAL: Rs. ${grandTotal.toLocaleString()}\n`;
    text += `========================================\n`;
    text += `TP VV MART - Fast Island Delivery\n`;
    text += `WhatsApp Order: +94 77 431 6842\n`;
    return text;
  };

  const handleDownloadText = () => {
    if (cartItems.length === 0) return;
    const text = generateCartTextContent();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TP_VV_Mart_Shopping_List_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    if (cartItems.length === 0) return;
    const text = generateCartTextContent();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleDownloadImage = () => {
    if (cartItems.length === 0) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 640;
    const headerHeight = 135;
    const itemRowHeight = 55;
    const footerHeight = 180;
    const height = headerHeight + cartItems.length * itemRowHeight + footerHeight;

    canvas.width = width;
    canvas.height = height;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Top Header Banner
    ctx.fillStyle = '#1B5E20';
    ctx.fillRect(0, 0, width, 95);

    // Header Title
    ctx.fillStyle = '#FFC107';
    ctx.font = 'bold 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('TP VV MART', 30, 40);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      lang === 'ta'
        ? 'யாழ்ப்பாணம் & தீவுப்பகுதிகள் மளிகைப் பட்டியல்'
        : 'Jaffna & Islands Grocery Shopping List',
      30,
      68
    );

    // Subheader Bar
    ctx.fillStyle = '#F3F4F6';
    ctx.fillRect(0, 95, width, 40);

    ctx.fillStyle = '#374151';
    ctx.font = '13px system-ui, -apple-system, sans-serif';
    const dateStr = new Date().toLocaleDateString(lang === 'ta' ? 'ta-LK' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    ctx.fillText(`${lang === 'ta' ? 'தேதி' : 'Date'}: ${dateStr}`, 30, 120);
    ctx.fillText(
      `${lang === 'ta' ? 'விநியோக பகுதி' : 'Delivery Area'}: ${selectedArea}`,
      360,
      120
    );

    // Border line
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(30, 135);
    ctx.lineTo(width - 30, 135);
    ctx.stroke();

    // Items List
    let currentY = 165;
    cartItems.forEach((item, index) => {
      if (index % 2 === 0) {
        ctx.fillStyle = '#F9FAFB';
        ctx.fillRect(20, currentY - 20, width - 40, 48);
      }

      const namePrimary = lang === 'ta' ? item.product.nameTa : item.product.nameEn;
      const nameSecondary = lang === 'ta' ? item.product.nameEn : item.product.nameTa;

      // Item Name
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
      const itemTitle = `${index + 1}. ${namePrimary}`;
      ctx.fillText(
        itemTitle.length > 34 ? itemTitle.substring(0, 31) + '...' : itemTitle,
        30,
        currentY
      );

      // Sub text (Weight & secondary name)
      ctx.fillStyle = '#6B7280';
      ctx.font = '12px system-ui, -apple-system, sans-serif';
      ctx.fillText(`[${item.selectedWeight}] ${nameSecondary}`, 30, currentY + 18);

      // Qty & Price
      ctx.fillStyle = '#374151';
      ctx.font = '13px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `${item.quantity} x Rs. ${item.unitPrice.toLocaleString()}`,
        370,
        currentY + 8
      );

      // Line Total
      ctx.fillStyle = '#1B5E20';
      ctx.font = 'bold 14px system-ui, -apple-system, sans-serif';
      const lineTotalStr = `Rs. ${(item.unitPrice * item.quantity).toLocaleString()}`;
      ctx.fillText(
        lineTotalStr,
        width - 30 - ctx.measureText(lineTotalStr).width,
        currentY + 8
      );

      currentY += itemRowHeight;
    });

    // Summary Box
    currentY += 10;
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(20, currentY, width - 40, footerHeight - 35);
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 1;
    ctx.strokeRect(20, currentY, width - 40, footerHeight - 35);

    // Subtotal
    ctx.fillStyle = '#4B5563';
    ctx.font = '13px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      lang === 'ta' ? 'பொருட்களின் விலை (Subtotal):' : 'Subtotal:',
      40,
      currentY + 28
    );
    const subStr = `Rs. ${subtotal.toLocaleString()}`;
    ctx.fillText(subStr, width - 40 - ctx.measureText(subStr).width, currentY + 28);

    // Delivery Fee
    ctx.fillText(
      `${lang === 'ta' ? 'விநியோகக் கட்டணம்' : 'Delivery Fee'} (${selectedArea}):`,
      40,
      currentY + 52
    );
    const delStr = `Rs. ${deliveryFee.toLocaleString()}`;
    ctx.fillText(delStr, width - 40 - ctx.measureText(delStr).width, currentY + 52);

    // Divider Line inside Summary Box
    ctx.strokeStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(40, currentY + 66);
    ctx.lineTo(width - 40, currentY + 66);
    ctx.stroke();

    // Grand Total
    ctx.fillStyle = '#C2410C';
    ctx.font = 'bold 17px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      lang === 'ta' ? 'மொத்தத் தொகை (Grand Total):' : 'Grand Total:',
      40,
      currentY + 94
    );
    ctx.font = 'bold 19px system-ui, -apple-system, sans-serif';
    const grandStr = `Rs. ${grandTotal.toLocaleString()}`;
    ctx.fillText(
      grandStr,
      width - 40 - ctx.measureText(grandStr).width,
      currentY + 94
    );

    // Branding Footer
    ctx.fillStyle = '#6B7280';
    ctx.font = 'italic 12px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      'TP VV MART | WhatsApp: +94 77 431 6842 | Velanai, Jaffna',
      40,
      currentY + 130
    );

    // Trigger Download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `TP_VV_Mart_Shopping_List_${new Date().toISOString().slice(0, 10)}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWhatsAppQuickOrder = () => {
    const formattedCart = cartItems.map((item) => ({
      name: lang === 'ta' ? item.product.nameTa : item.product.nameEn,
      weight: item.selectedWeight,
      qty: item.quantity,
      unitPrice: item.unitPrice,
      total: item.unitPrice * item.quantity,
    }));

    const url = generateWhatsAppOrderUrl(
      {
        name: 'Cart Customer',
        phone: '',
        address: `Direct Order from ${selectedArea}`,
        area: selectedArea,
      },
      formattedCart,
      subtotal,
      deliveryFee,
      grandTotal,
      'WhatsApp Direct'
    );
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl relative border-l border-gray-100">
        
        {/* Header */}
        <div className="bg-[#1B5E20] text-white p-4 flex items-center justify-between border-b border-green-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h3 className="font-black text-lg">
              {lang === 'ta' ? 'கொள்முதல் கூடை' : 'Shopping Cart'}
            </h3>
            <span className="bg-[#FF6F00] text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Delivery Area Selector Bar */}
        <div className="bg-amber-50 p-3 border-b border-amber-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 shrink-0">
            <MapPin className="w-4 h-4 text-[#FF6F00]" />
            <span>{lang === 'ta' ? 'விநியோக பகுதி:' : 'Delivery Area:'}</span>
          </div>

          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value as DeliveryArea)}
            className="bg-white text-gray-800 text-xs font-bold py-1.5 px-3 rounded-xl border border-amber-300 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]"
          >
            {DELIVERY_AREAS.map((a) => (
              <option key={a.name} value={a.name}>
                {a.name} (+Rs.{a.fee})
              </option>
            ))}
          </select>
        </div>

        {/* WEEKLY BUDGET MONITORING & ALERT PROGRESS BAR */}
        {budget > 0 ? (
          <div className={`p-3 border-b text-xs space-y-2 transition-all ${
            isOverBudget
              ? 'bg-red-50 border-red-200'
              : budgetPercent >= 80
              ? 'bg-amber-50 border-amber-200'
              : 'bg-emerald-50/80 border-emerald-200'
          }`}>
            <div className="flex items-center justify-between font-extrabold">
              <div className="flex items-center gap-1.5">
                <Wallet className={`w-4 h-4 ${
                  isOverBudget ? 'text-red-600' : budgetPercent >= 80 ? 'text-amber-600' : 'text-emerald-700'
                }`} />
                <span className={isOverBudget ? 'text-red-950 font-black' : 'text-gray-900'}>
                  {lang === 'ta' ? 'வாராந்திர பட்ஜெட் வரம்பு:' : 'Weekly Grocery Limit:'}
                </span>
                <span className="font-black bg-white text-gray-900 px-2 py-0.5 rounded-lg border border-gray-300 shadow-2xs">
                  Rs. {budget.toLocaleString()}
                </span>
              </div>

              <span className={`font-black ${
                isOverBudget ? 'text-red-700' : budgetPercent >= 80 ? 'text-amber-700' : 'text-emerald-800'
              }`}>
                {budgetPercent}% {lang === 'ta' ? 'பயன்படுத்தப்பட்டது' : 'used'}
              </span>
            </div>

            {/* Progress Bar Track */}
            <div className="w-full bg-gray-200/90 h-2.5 rounded-full overflow-hidden p-0.5 border border-gray-300">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isOverBudget
                    ? 'bg-red-600 animate-pulse'
                    : budgetPercent >= 80
                    ? 'bg-amber-500'
                    : 'bg-emerald-600'
                }`}
                style={{ width: `${Math.min(100, budgetPercent)}%` }}
              />
            </div>

            {/* Alert Message Banner */}
            {isOverBudget ? (
              <div className="flex items-start gap-2 bg-red-100/90 text-red-950 p-2.5 rounded-xl border border-red-300 text-[11px] font-extrabold shadow-2xs animate-pulse">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-black text-red-700 uppercase tracking-wide">
                    {lang === 'ta' ? '⚠️ பட்ஜெட் வரம்பை தாண்டியுள்ளது!' : '⚠️ Budget Limit Exceeded!'}
                  </div>
                  <p className="mt-0.5 leading-snug">
                    {lang === 'ta'
                      ? `உங்கள் கூடைத் தொகை (ரூ. ${subtotal.toLocaleString()}) வாராந்திர பட்ஜெட்டை விட ரூ. ${overAmount.toLocaleString()} அதிகமாக உள்ளது!`
                      : `Your current cart subtotal (Rs. ${subtotal.toLocaleString()}) exceeds your weekly limit by Rs. ${overAmount.toLocaleString()}!`}
                  </p>
                </div>
              </div>
            ) : budgetPercent >= 80 ? (
              <div className="flex items-center justify-between text-[11px] text-amber-900 font-bold px-1">
                <span className="flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  {lang === 'ta' ? 'பட்ஜெட் வரம்பை நெருங்குகிறது' : 'Approaching budget limit'}
                </span>
                <span className="font-extrabold text-amber-950">
                  {lang === 'ta'
                    ? `மீதம்: ரூ. ${remainingAmount.toLocaleString()}`
                    : `Rs. ${remainingAmount.toLocaleString()} remaining`}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between text-[11px] text-emerald-900 font-extrabold px-1">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  {lang === 'ta' ? 'பட்ஜெட் எல்லைக்குள் உள்ளது' : 'Within target budget'}
                </span>
                <span className="font-extrabold text-emerald-950">
                  {lang === 'ta'
                    ? `மீதம்: ரூ. ${remainingAmount.toLocaleString()}`
                    : `Rs. ${remainingAmount.toLocaleString()} left`}
                </span>
              </div>
            )}
          </div>
        ) : null}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-3xl mb-3">
                🛒
              </div>
              <p className="font-bold text-gray-600 mb-1">
                {lang === 'ta' ? 'உங்கள் கூடை காலியாக உள்ளது' : 'Your Cart is Empty'}
              </p>
              <p className="text-xs max-w-xs">
                {lang === 'ta'
                  ? 'பொருட்களைத் தெரிவு செய்து கூடையில் சேர்க்கவும்'
                  : 'Explore products and add items to your basket'}
              </p>
            </div>
          ) : (
            <>
              {/* Header actions & Download Bar */}
              <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-2.5 mb-2">
                <div className="flex items-center justify-between text-xs font-extrabold text-emerald-950 mb-2 px-1">
                  <span className="flex items-center gap-1">
                    <Download className="w-3.5 h-3.5 text-emerald-700" />
                    {lang === 'ta' ? 'பட்டியலை சேமிக்க:' : 'Save Shopping List:'}
                  </span>
                  <button
                    onClick={onClearCart}
                    className="text-red-600 hover:underline font-bold text-[11px]"
                  >
                    {lang === 'ta' ? 'கூடையை காலியாக்கு' : 'Clear All'}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={handleDownloadText}
                    title={lang === 'ta' ? 'உரை கோப்பாக பதிவிறக்குக' : 'Download as Text File'}
                    className="py-1.5 px-2 bg-white hover:bg-emerald-100/60 text-emerald-900 border border-emerald-300 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs transition-all active:scale-95"
                  >
                    <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{lang === 'ta' ? 'Text (.txt)' : 'Text (.txt)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadImage}
                    title={lang === 'ta' ? 'படமாக பதிவிறக்குக' : 'Download as Image'}
                    className="py-1.5 px-2 bg-white hover:bg-emerald-100/60 text-emerald-900 border border-emerald-300 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs transition-all active:scale-95"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{lang === 'ta' ? 'Image (.png)' : 'Image (.png)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyText}
                    title={lang === 'ta' ? 'படியெடு' : 'Copy Text'}
                    className="py-1.5 px-2 bg-white hover:bg-emerald-100/60 text-emerald-900 border border-emerald-300 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 shadow-2xs transition-all active:scale-95"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate text-emerald-700">{lang === 'ta' ? 'பிரதி செய்யப்பட்டது' : 'Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{lang === 'ta' ? 'Copy List' : 'Copy List'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {cartItems.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedWeight}`}
                  className="bg-gray-50 rounded-2xl p-3 border border-gray-200/80 flex items-center gap-3 relative shadow-xs"
                >
                  {/* Image */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.nameEn}
                    className="w-16 h-16 object-cover rounded-xl border border-gray-200 shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-black text-gray-900 truncate">
                      {lang === 'ta' ? item.product.nameTa : item.product.nameEn}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-0.5">
                      <span className="bg-green-100 text-[#1B5E20] font-bold px-1.5 py-0.2 rounded">
                        {item.selectedWeight}
                      </span>
                      <span>Rs. {item.unitPrice} / unit</span>
                    </div>
                    <div className="text-xs font-black text-[#FF6F00] mt-1">
                      Rs. {(item.unitPrice * item.quantity).toLocaleString()}
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() =>
                        onRemoveItem(item.product.id, item.selectedWeight)
                      }
                      className="text-gray-400 hover:text-red-500 p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-gray-300 rounded-lg bg-white p-0.5">
                      <button
                        onClick={() =>
                          onUpdateQty(
                            item.product.id,
                            item.selectedWeight,
                            item.quantity - 1
                          )
                        }
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 font-bold text-xs"
                      >
                        <Minus className="w-3 h-3 text-gray-600" />
                      </button>
                      <span className="w-6 text-center font-bold text-xs">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQty(
                            item.product.id,
                            item.selectedWeight,
                            item.quantity + 1
                          )
                        }
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-100 font-bold text-xs"
                      >
                        <Plus className="w-3 h-3 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="bg-gray-50 border-t border-gray-200 p-4 space-y-3">
            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>{lang === 'ta' ? 'பொருட்களின் விலை:' : 'Subtotal:'}</span>
                <span className="font-bold text-gray-800">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>
                  {lang === 'ta'
                    ? `விநியோகக் கட்டணம் (${selectedArea}):`
                    : `Delivery Fee (${selectedArea}):`}
                </span>
                <span className="font-bold text-gray-800">
                  Rs. {deliveryFee.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#FF6F00] font-black text-base pt-2 border-t border-gray-200">
                <span>{lang === 'ta' ? 'மொத்தத் தொகை:' : 'Grand Total:'}</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                onClick={() => onProceedToCheckout(selectedArea)}
                className="w-full bg-[#1B5E20] hover:bg-green-800 text-white font-bold py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 text-xs sm:text-sm"
              >
                <span>{lang === 'ta' ? 'செக்அவுட் செய்ய' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWhatsAppQuickOrder}
                className="w-full bg-[#25D366] hover:bg-emerald-600 text-white font-extrabold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 text-xs"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>
                  {lang === 'ta'
                    ? 'வாட்ஸ்அப் மூலம் நேரடியாக ஆர்டர் செய்க'
                    : 'Instant WhatsApp Order (+94 77 431 6842)'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

