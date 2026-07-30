import React, { useState, useEffect } from 'react';
import { X, CheckCircle, MessageSquare, MapPin, User, Phone, Home, CreditCard, Send, Copy, Check, Gift, Star, Sparkles, Tag, Download, QrCode, Printer, ShieldCheck, Share2 } from 'lucide-react';
import { CartItem, DeliveryArea, Language, OrderCustomer, UserProfile } from '../types';
import { DELIVERY_AREAS, generateWhatsAppOrderUrl, formatWhatsAppMessageText, WHATSAPP_NUMBER } from '../data/mockData';
import { generateReceiptImage, generateReceiptQRCode, ReceiptData } from '../utils/receiptCanvas';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  defaultArea: DeliveryArea;
  lang: Language;
  userProfile?: UserProfile;
  onOrderSuccess: (
    customer: OrderCustomer,
    paymentMethod: string,
    orderId: string,
    pointsRedeemed?: number,
    pointsEarned?: number,
    discountAmount?: number
  ) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  defaultArea,
  lang,
  userProfile,
  onOrderSuccess,
}) => {
  if (!isOpen) return null;

  const [name, setName] = useState(userProfile?.name || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [address, setAddress] = useState(userProfile?.address || '');
  const [area, setArea] = useState<DeliveryArea>(defaultArea || userProfile?.area || 'Jaffna');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'WhatsApp Direct' | 'Bank Transfer'>('Cash on Delivery');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [lastOrderId, setLastOrderId] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Web Share API states
  const [isSharing, setIsSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [shareCopiedFallback, setShareCopiedFallback] = useState(false);

  // Loyalty points redemption states
  const availablePoints = userProfile?.loyaltyPoints ?? 35;
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(false);
  const [redeemPointsQty, setRedeemPointsQty] = useState(Math.min(availablePoints, 10));

  const currentAreaInfo =
    DELIVERY_AREAS.find((a) => a.name === area) || DELIVERY_AREAS[0];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  // Maximum points that can be redeemed (each point = Rs. 1000 off, max discount = subtotal)
  const maxRedeemablePoints = Math.min(availablePoints, Math.floor(subtotal / 1000) || 1);
  const actualPointsRedeemed = useLoyaltyPoints
    ? Math.min(redeemPointsQty, maxRedeemablePoints)
    : 0;
  const discountAmount = actualPointsRedeemed * 1000;

  const deliveryFee = currentAreaInfo.fee;
  const grandTotal = Math.max(0, subtotal - discountAmount) + deliveryFee;
  const pointsEarned = Math.floor(grandTotal / 1000); // Earn 1 point per 1000 Rs spent

  const formattedItems = cartItems.map((item) => ({
    name: lang === 'ta' ? item.product.nameTa : item.product.nameEn,
    weight: item.selectedWeight,
    qty: item.quantity,
    unitPrice: item.unitPrice,
    total: item.unitPrice * item.quantity,
  }));

  const customerObj = { name, phone, address, area, notes };

  const whatsAppUrl = generateWhatsAppOrderUrl(
    customerObj,
    formattedItems,
    subtotal,
    deliveryFee,
    grandTotal,
    paymentMethod,
    discountAmount,
    pointsEarned
  );

  const rawMessageText = formatWhatsAppMessageText(
    customerObj,
    formattedItems,
    subtotal,
    deliveryFee,
    grandTotal,
    paymentMethod,
    discountAmount,
    pointsEarned
  );

  // Generate QR Code when order is confirmed
  useEffect(() => {
    if (orderConfirmed && lastOrderId) {
      const receiptData: ReceiptData = {
        orderId: lastOrderId,
        date: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        customerName: name || 'Valued Customer',
        phone: phone || '+94 77 431 6842',
        address: address || 'Default Address',
        area,
        paymentMethod,
        cartItems,
        subtotal,
        discountAmount,
        deliveryFee,
        grandTotal,
        pointsEarned,
        lang,
      };

      generateReceiptQRCode(receiptData).then((url) => {
        if (url) setQrCodeUrl(url);
      });
    }
  }, [orderConfirmed, lastOrderId]);

  const handleDownloadReceipt = async () => {
    setIsDownloading(true);
    setDownloadSuccess(false);

    try {
      const receiptData: ReceiptData = {
        orderId: lastOrderId,
        date: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        customerName: name || 'Valued Customer',
        phone: phone || '+94 77 431 6842',
        address: address || 'Default Address',
        area,
        paymentMethod,
        cartItems,
        subtotal,
        discountAmount,
        deliveryFee,
        grandTotal,
        pointsEarned,
        lang,
      };

      const pngDataUrl = await generateReceiptImage(receiptData);
      if (pngDataUrl) {
        const link = document.createElement('a');
        link.href = pngDataUrl;
        link.download = `TP_VV_Mart_Receipt_${lastOrderId}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Download error', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareReceipt = async () => {
    setIsSharing(true);
    setShareSuccess(false);
    setShareCopiedFallback(false);

    try {
      const receiptData: ReceiptData = {
        orderId: lastOrderId,
        date: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        customerName: name || 'Valued Customer',
        phone: phone || '+94 77 431 6842',
        address: address || 'Default Address',
        area,
        paymentMethod,
        cartItems,
        subtotal,
        discountAmount,
        deliveryFee,
        grandTotal,
        pointsEarned,
        lang,
      };

      const pngDataUrl = await generateReceiptImage(receiptData);

      const itemsListText = cartItems
        .map(
          (item, idx) =>
            `${idx + 1}. ${lang === 'ta' ? item.product.nameTa : item.product.nameEn} (${item.selectedWeight}) x${item.quantity} = Rs.${(item.unitPrice * item.quantity).toLocaleString()}`
        )
        .join('\n');

      const shareTitle = `TP VV MART Order Receipt #${lastOrderId}`;
      const shareText =
        lang === 'ta'
          ? `🛒 *TP VV MART - கொள்முதல் ரசீது*\n\n` +
            `📋 *ஆர்டர் எண்:* #${lastOrderId}\n` +
            `📅 *தேதி:* ${new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}\n` +
            `👤 *வாடிக்கையாளர்:* ${name || 'Valued Customer'} (${phone || '+94 77 431 6842'})\n` +
            `📍 *முகவரி:* ${address || 'Jaffna'} (${area})\n\n` +
            `📦 *பொருட்கள் பட்டியல்:*\n${itemsListText}\n\n` +
            `💰 *மொத்தத் தொகை:* Rs. ${grandTotal.toLocaleString()}\n` +
            `💳 *கட்டண முறை:* ${paymentMethod}\n\n` +
            `TP VV MART மூலம் பகிரப்பட்டது! 🛍️`
          : `🛒 *TP VV MART - Official Order Receipt*\n\n` +
            `📋 *Order ID:* #${lastOrderId}\n` +
            `📅 *Date:* ${new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}\n` +
            `👤 *Customer:* ${name || 'Valued Customer'} (${phone || '+94 77 431 6842'})\n` +
            `📍 *Address:* ${address || 'Jaffna'} (${area})\n\n` +
            `📦 *Items Ordered:*\n${itemsListText}\n\n` +
            `💰 *Grand Total:* Rs. ${grandTotal.toLocaleString()}\n` +
            `💳 *Payment Method:* ${paymentMethod}\n\n` +
            `Shared via TP VV MART App! 🛍️`;

      let imageFile: File | null = null;
      if (pngDataUrl) {
        try {
          const res = await fetch(pngDataUrl);
          const blob = await res.blob();
          imageFile = new File([blob], `TP_VV_Mart_Receipt_${lastOrderId}.png`, { type: 'image/png' });
        } catch (err) {
          console.warn('Could not convert receipt PNG to File for sharing', err);
        }
      }

      // Try Web Share API with image file or text
      if (typeof navigator !== 'undefined' && navigator.share) {
        if (imageFile && navigator.canShare && navigator.canShare({ files: [imageFile] })) {
          await navigator.share({
            title: shareTitle,
            text: shareText,
            files: [imageFile],
          });
          setShareSuccess(true);
          setTimeout(() => setShareSuccess(false), 3000);
          return;
        } else {
          await navigator.share({
            title: shareTitle,
            text: shareText,
          });
          setShareSuccess(true);
          setTimeout(() => setShareSuccess(false), 3000);
          return;
        }
      }

      // Fallback if Web Share API is not supported
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setShareCopiedFallback(true);
        setTimeout(() => setShareCopiedFallback(false), 3500);
      } else {
        const waShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
        window.open(waShareUrl, '_blank');
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        // User closed native share dialog
      } else {
        console.error('Share error, using clipboard fallback', err);
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          try {
            const itemsListText = cartItems
              .map(
                (item, idx) =>
                  `${idx + 1}. ${lang === 'ta' ? item.product.nameTa : item.product.nameEn} (${item.selectedWeight}) x${item.quantity}`
              )
              .join('\n');
            const fallbackText = `🛒 TP VV MART Order #${lastOrderId}\nTotal: Rs.${grandTotal.toLocaleString()}\n\n${itemsListText}`;
            await navigator.clipboard.writeText(fallbackText);
            setShareCopiedFallback(true);
            setTimeout(() => setShareCopiedFallback(false), 3500);
          } catch {
            // ignore
          }
        }
      }
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(rawMessageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = `TPVV-${Math.floor(1000 + Math.random() * 9000)}`;
    setLastOrderId(newOrderId);
    setOrderConfirmed(true);

    onOrderSuccess(
      {
        name: name || 'Valued Customer',
        phone: phone || '+94774316842',
        address: address || 'Default Address',
        area,
        notes,
      },
      paymentMethod,
      newOrderId,
      actualPointsRedeemed,
      pointsEarned,
      discountAmount
    );

    // Automatically open WhatsApp in new tab
    window.open(whatsAppUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden relative my-6 my-auto border border-gray-100">
        
        {/* Header */}
        <div className="bg-[#1B5E20] text-white p-5 flex items-center justify-between border-b border-green-800">
          <div>
            <h3 className="text-xl font-black">
              {lang === 'ta' ? 'ஆர்டர் உறுதிப்படுத்தல்' : 'Complete Checkout'}
            </h3>
            <p className="text-xs text-green-200 mt-0.5">
              TP VV MART - Jaffna & Islands Fast Delivery
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderConfirmed ? (
          /* Order Confirmed & Receipt View Screen */
          <div className="p-6 text-center space-y-5">
            <div className="w-16 h-16 bg-green-100 text-[#1B5E20] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-2xl font-black text-gray-900">
                {lang === 'ta' ? 'ஆர்டர் வெற்றிகரமாக செய்யப்பட்டது!' : 'Order Placed Successfully!'}
              </h4>
              <p className="text-xs font-bold text-[#1B5E20] mt-1 flex items-center justify-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  {lang === 'ta'
                    ? 'உங்கள் ரசீது மற்றும் வாட்ஸ்அப் உறுதிப்படுத்தல் தயாராக உள்ளது'
                    : 'Official Order Receipt & Store Verification Ready'}
                </span>
              </p>
            </div>

            {/* FORMATTED RECEIPT CARD PREVIEW */}
            <div className="bg-white border-2 border-emerald-600/30 rounded-3xl p-5 text-left shadow-lg relative overflow-hidden space-y-4">
              {/* Receipt Top Banner */}
              <div className="bg-[#1B5E20] -mx-5 -mt-5 p-4 text-white flex items-center justify-between border-b border-green-800">
                <div>
                  <h5 className="font-black text-base text-[#FFC107] tracking-wide">TP VV MART</h5>
                  <p className="text-[10px] text-green-100 font-medium">Hospital Road, Jaffna | +94 77 431 6842</p>
                </div>
                <div className="bg-[#FF6F00] text-white text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-2xs">
                  {lang === 'ta' ? 'உறுதிசெய்யப்பட்ட ரசீது' : 'Official Receipt'}
                </div>
              </div>

              {/* Order Meta & QR Code Grid */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                <div className="space-y-1.5 text-xs text-gray-700 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-[#1B5E20] text-sm">#{lastOrderId}</span>
                    <span className="bg-emerald-100 text-[#1B5E20] text-[10px] font-black px-2 py-0.5 rounded-full border border-emerald-300">
                      VERIFIED
                    </span>
                  </div>
                  <p className="font-semibold text-gray-800">
                    <span className="text-gray-500">{lang === 'ta' ? 'வாடிக்கையாளர்:' : 'Customer:'}</span>{' '}
                    <span className="font-bold">{name || 'Valued Customer'}</span> ({phone || '+94 77 431 6842'})
                  </p>
                  <p className="text-gray-600">
                    <span className="text-gray-500">{lang === 'ta' ? 'விநியோக பகுதி:' : 'Area:'}</span>{' '}
                    <span className="font-bold text-gray-800">{area}</span> ({paymentMethod})
                  </p>
                  <p className="text-[10px] text-gray-400">
                    {new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>

                {/* QR Code Container */}
                <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-2xl flex flex-col items-center justify-center shrink-0">
                  {qrCodeUrl ? (
                    <img src={qrCodeUrl} alt="Order QR Code" className="w-24 h-24 rounded-lg shadow-2xs" />
                  ) : (
                    <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center text-gray-400">
                      <QrCode className="w-10 h-10 animate-pulse text-emerald-600" />
                    </div>
                  )}
                  <span className="text-[9px] font-black text-[#1B5E20] mt-1 tracking-wider uppercase flex items-center gap-1">
                    <QrCode className="w-3 h-3 text-emerald-700" />
                    <span>{lang === 'ta' ? 'சரிபார்ப்பு QR' : 'Scan to Verify'}</span>
                  </span>
                </div>
              </div>

              {/* Itemized Order Table */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden text-xs">
                <div className="bg-emerald-50/80 px-3 py-1.5 font-black text-[#1B5E20] flex justify-between border-b border-gray-200 text-[11px]">
                  <span>{lang === 'ta' ? 'பொருட்கள் பட்டியல்' : 'Items Ordered'}</span>
                  <span>{cartItems.length} items</span>
                </div>
                <div className="divide-y divide-gray-100 max-h-36 overflow-y-auto bg-gray-50/50">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="p-2 px-3 flex justify-between items-center text-[11px]">
                      <div className="truncate pr-2">
                        <span className="font-bold text-gray-800">
                          {lang === 'ta' ? item.product.nameTa : item.product.nameEn}
                        </span>
                        <span className="text-[10px] text-gray-500 ml-1.5">({item.selectedWeight})</span>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="text-gray-500 mr-2">x{item.quantity}</span>
                        <span className="font-extrabold text-gray-900">
                          Rs. {(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals Summary */}
              <div className="bg-amber-50/80 rounded-2xl p-3 border border-amber-200 text-xs space-y-1.5">
                <div className="flex justify-between text-gray-600">
                  <span>{lang === 'ta' ? 'பொருட்களின் தொகை:' : 'Items Subtotal:'}</span>
                  <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-extrabold">
                    <span>
                      {lang === 'ta'
                        ? `புள்ளிகள் தள்ளுபடி (${actualPointsRedeemed} PTS):`
                        : `Loyalty Discount (${actualPointsRedeemed} PTS):`}
                    </span>
                    <span>- Rs. {discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>{lang === 'ta' ? 'விநியோகக் கட்டணம்:' : 'Delivery Fee:'}</span>
                  <span className="font-bold">Rs. {deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#FF6F00] font-black text-sm pt-1.5 border-t border-amber-200">
                  <span>{lang === 'ta' ? 'மொத்தத் தொகை:' : 'Grand Total:'}</span>
                  <span>Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* DOWNLOAD RECEIPT & ACTION BUTTONS */}
            <div className="space-y-2.5 pt-1">
              {/* Grid for Download and Share Receipt Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadReceipt}
                  disabled={isDownloading}
                  className="bg-[#1B5E20] hover:bg-green-800 active:scale-95 text-white font-extrabold py-3.5 px-3 rounded-2xl shadow-md flex items-center justify-center gap-2 text-xs transition-all border border-green-700 cursor-pointer disabled:opacity-75"
                >
                  {isDownloading ? (
                    <>
                      <Download className="w-4 h-4 animate-bounce text-amber-300" />
                      <span>{lang === 'ta' ? 'உருவாக்கப்படுகிறது...' : 'Generating PNG...'}</span>
                    </>
                  ) : downloadSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-amber-300" />
                      <span>{lang === 'ta' ? 'பதிவிறக்கப்பட்டது!' : 'Receipt Downloaded!'}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        {lang === 'ta'
                          ? 'ரசீது படம் பதிவிறக்க'
                          : 'Download Receipt (PNG)'}
                      </span>
                    </>
                  )}
                </button>

                {/* Web Share API Share Button */}
                <button
                  type="button"
                  onClick={handleShareReceipt}
                  disabled={isSharing}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:scale-95 text-gray-950 font-black py-3.5 px-3 rounded-2xl shadow-md flex items-center justify-center gap-2 text-xs transition-all border border-amber-400 cursor-pointer disabled:opacity-75"
                  title={lang === 'ta' ? 'சமூக செயலிகள் மூலம் ரசீதைப் பகிரவும்' : 'Share order receipt or image via Web Share API'}
                >
                  {isSharing ? (
                    <>
                      <Share2 className="w-4 h-4 animate-spin text-gray-950" />
                      <span>{lang === 'ta' ? 'பகிர தயாராகிறது...' : 'Preparing Share...'}</span>
                    </>
                  ) : shareSuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-emerald-950" />
                      <span>{lang === 'ta' ? 'பகிரப்பட்டது!' : 'Shared Successfully!'}</span>
                    </>
                  ) : shareCopiedFallback ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-950" />
                      <span>{lang === 'ta' ? 'விபரங்கள் நகலெடுக்கப்பட்டது!' : 'Copied to Clipboard!'}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 text-gray-950 shrink-0" />
                      <span>
                        {lang === 'ta'
                          ? 'ரசீதைப் பகிர்க (Share)'
                          : 'Share Order (Web Share)'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-emerald-600 text-white font-extrabold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>{lang === 'ta' ? 'மீண்டும் வாட்ஸ்அப் திறக்க' : 'Open WhatsApp Again'}</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-xl text-xs transition-colors"
                >
                  {lang === 'ta' ? 'முகப்புக்குச் செல்க' : 'Back to Home'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Form Checkout Screen */
          <form onSubmit={handleConfirmOrder} className="p-6 space-y-4">
            {/* Customer Details */}
            <div className="space-y-3">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#1B5E20]" />
                <span>{lang === 'ta' ? 'வாடிக்கையாளர் தகவல்கள்' : 'Customer Information'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    {lang === 'ta' ? 'பெயர்:' : 'Full Name:'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ta' ? 'உங்கள் பெயர்' : 'e.g. Thusanthan K.'}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    {lang === 'ta' ? 'தொலைபேசி எண்:' : 'Phone Number:'} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 XXX XXXX"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
                  />
                </div>
              </div>

              {/* Area & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6F00]" />
                    <span>{lang === 'ta' ? 'விநியோகப் பகுதி:' : 'Delivery Area:'} *</span>
                  </label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value as DeliveryArea)}
                    className="w-full bg-amber-50 border border-amber-300 rounded-xl p-2.5 text-xs font-bold text-gray-800 focus:ring-2 focus:ring-[#FF6F00] focus:outline-none"
                  >
                    {DELIVERY_AREAS.map((a) => (
                      <option key={a.name} value={a.name}>
                        {a.name} (+Rs.{a.fee} Delivery)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    {lang === 'ta' ? 'முகவரி / அடையாளம்:' : 'Street Address:'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={lang === 'ta' ? 'வீட்டு எண், வீதி பெயர்' : 'e.g. Main Street, Velanai'}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {lang === 'ta' ? 'கூடுதல் குறிப்புகள் (விருப்பம்):' : 'Delivery Notes (Optional):'}
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'ta' ? 'எ.கா: மாலையில் வழங்கவும்' : 'e.g. Deliver before 5 PM'}
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20] focus:outline-none"
                />
              </div>
            </div>

            {/* Loyalty Points Redemption Box */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500 text-amber-950 flex items-center justify-center font-black shadow-xs">
                    <Gift className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-amber-950 flex items-center gap-1">
                      <span>{lang === 'ta' ? 'வெகுமதி புள்ளிகளைப் பயன்படுத்துக' : 'Redeem Loyalty Points'}</span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                    </h5>
                    <p className="text-[10px] text-amber-800 font-bold">
                      {lang === 'ta'
                        ? `கையிருப்பில்: ${availablePoints} புள்ளிகள் (ரூ. ${(availablePoints * 1000).toLocaleString()} தள்ளுபடி)`
                        : `Available: ${availablePoints} PTS (Rs. ${(availablePoints * 1000).toLocaleString()} Discount)`}
                    </p>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useLoyaltyPoints}
                    onChange={(e) => setUseLoyaltyPoints(e.target.checked)}
                    className="sr-only peer"
                    disabled={availablePoints <= 0}
                  />
                  <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#1B5E20]"></div>
                </label>
              </div>

              {useLoyaltyPoints && (
                <div className="pt-2 border-t border-amber-200 space-y-2 animate-fadeIn">
                  <div className="text-[11px] font-bold text-amber-900 flex items-center justify-between">
                    <span>{lang === 'ta' ? 'பயன்படுத்த விரும்பும் புள்ளிகள்:' : 'Points to Redeem:'}</span>
                    <span className="text-xs font-black text-[#FF6F00]">
                      {actualPointsRedeemed} PTS = Rs. {discountAmount.toLocaleString()} OFF
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {[5, 10, maxRedeemablePoints].map((preset) => {
                      if (preset <= 0) return null;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setRedeemPointsQty(preset)}
                          className={`flex-1 py-1 px-2 rounded-xl text-[10px] font-extrabold border transition-all ${
                            redeemPointsQty === preset
                              ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-xs'
                              : 'bg-white text-gray-800 border-amber-300 hover:border-amber-500'
                          }`}
                        >
                          {preset === maxRedeemablePoints ? `All (${preset} PTS)` : `${preset} PTS (-Rs.${(preset * 1000).toLocaleString()})`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <h4 className="text-xs font-black text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#1B5E20]" />
                <span>{lang === 'ta' ? 'செலுத்தும் முறை' : 'Payment Method'}</span>
              </h4>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'Cash on Delivery', labelTa: 'பொருளைப் பெற்றபின் பணம்', labelEn: 'Cash on Delivery' },
                  { id: 'WhatsApp Direct', labelTa: 'வாட்ஸ்அப் மூலம்', labelEn: 'WhatsApp Direct' },
                  { id: 'Bank Transfer', labelTa: 'வங்கி கணக்கு', labelEn: 'Bank Transfer' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPaymentMethod(mode.id as any)}
                    className={`p-2.5 rounded-xl border text-[11px] font-bold text-center transition-all ${
                      paymentMethod === mode.id
                        ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-sm'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-green-300'
                    }`}
                  >
                    {lang === 'ta' ? mode.labelTa : mode.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Order Summary & Calculations */}
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>{lang === 'ta' ? 'பொருட்கள் எண்ணிக்கை:' : 'Total Items:'}</span>
                <span className="font-bold">{cartItems.length} items</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{lang === 'ta' ? 'பொருட்களின் தொகை:' : 'Items Subtotal:'}</span>
                <span className="font-bold">Rs. {subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-extrabold bg-emerald-100/60 p-1.5 px-2 rounded-lg">
                  <span>
                    {lang === 'ta'
                      ? `புள்ளிகள் தள்ளுபடி (${actualPointsRedeemed} PTS):`
                      : `Loyalty Discount (${actualPointsRedeemed} PTS):`}
                  </span>
                  <span>- Rs. {discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>{lang === 'ta' ? `விநியோகக் கட்டணம் (${area}):` : `Delivery Charge (${area}):`}</span>
                <span className="font-bold">Rs. {deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#FF6F00] font-black text-base pt-2 border-t border-amber-200">
                <span>{lang === 'ta' ? 'செலுத்த வேண்டிய மொத்தத் தொகை:' : 'Grand Total:'}</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>

              {/* Earn Points Banner */}
              <div className="pt-2 border-t border-amber-200 flex items-center justify-between text-[11px] font-black text-[#1B5E20]">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>{lang === 'ta' ? 'இந்த ஆர்டரில் பெறப்படும் புள்ளிகள்:' : 'Loyalty Points Earned:'}</span>
                </span>
                <span className="bg-green-100 text-[#1B5E20] px-2 py-0.5 rounded-full border border-green-300">
                  +{pointsEarned} PTS
                </span>
              </div>
            </div>

            {/* Formatted Text Preview & Copy Option */}
            <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  {lang === 'ta' ? 'வாட்ஸ்அப் செய்தி முன்னோட்டம்:' : 'Generated Order Message Preview:'}
                </span>
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="text-[11px] font-bold text-[#1B5E20] hover:underline flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
              <pre className="text-[10px] text-gray-700 bg-white p-2.5 rounded-xl border border-gray-200 whitespace-pre-wrap max-h-28 overflow-y-auto font-mono">
                {rawMessageText}
              </pre>
            </div>

            {/* Confirm & WhatsApp Trigger Button */}
            <button
              type="submit"
              className="w-full bg-[#FF6F00] hover:bg-amber-600 active:scale-95 text-white font-extrabold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 text-sm transition-all border border-amber-300/40"
            >
              <Send className="w-4 h-4" />
              <span>
                {lang === 'ta'
                  ? 'ஆர்டரை உறுதிசெய்து வாட்ஸ்அப்பில் அனுப்புக'
                  : 'Confirm Order & Send via WhatsApp'}
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
