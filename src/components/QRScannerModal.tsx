import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  QrCode,
  Camera,
  Check,
  ShoppingBag,
  ExternalLink,
  Sparkles,
  RefreshCw,
  Flame,
  Volume2,
  AlertCircle,
  Search,
} from 'lucide-react';
import { Product, WeightOption, Language } from '../types';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, weight: WeightOption, quantity: number) => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({
  isOpen,
  onClose,
  lang,
  products,
  onSelectProduct,
  onAddToCart,
}) => {
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedProduct, setScannedProduct] = useState<Product | null>(null);
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('500g');
  const [addedToCartSuccess, setAddedToCartSuccess] = useState<boolean>(false);
  const [manualCode, setManualCode] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Play audio feedback on scan success
  const playScanBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // ignore browser audio policy restrictions
    }
  };

  // Start Camera Stream
  const startCamera = async () => {
    setCameraError(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCameraActive(true);
      } else {
        setCameraError(
          lang === 'ta'
            ? 'உங்கள் உலாவியில் கேமரா அணுகல் ஆதரிக்கப்படவில்லை.'
            : 'Camera access is not supported by your browser.'
        );
      }
    } catch (err: any) {
      console.warn('Camera stream error:', err);
      setCameraError(
        lang === 'ta'
          ? 'கேமரா அணுகல் மறுக்கப்பட்டது. மாதிரிக் குறியீட்டைத் பயன்படுத்தலாம்.'
          : 'Camera permission was not granted. You can test using sample label codes below.'
      );
      setCameraActive(false);
    }
  };

  // Stop Camera Stream
  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (isOpen) {
      setScannedProduct(null);
      setAddedToCartSuccess(false);
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProductRecognized = (product: Product) => {
    playScanBeep();
    setScannedProduct(product);
    if (product.weightPrices && product.weightPrices.length > 0) {
      setSelectedWeight(product.weightPrices[0].weight);
    }
    setAddedToCartSuccess(false);
  };

  const handleManualSearch = (code: string) => {
    const query = code.trim().toLowerCase();
    if (!query) return;

    // Match by ID, name or index
    const found = products.find(
      (p) =>
        p.id.toLowerCase() === query ||
        p.nameTa.toLowerCase().includes(query) ||
        p.nameEn.toLowerCase().includes(query) ||
        `qr-${p.id}` === query
    );

    if (found) {
      handleProductRecognized(found);
    } else {
      alert(
        lang === 'ta'
          ? 'பொருள் ஏதும் கண்டறியப்படவில்லை. தயவுசெய்து மாதிரி லேபிள்களை கிளிக் செய்யவும்.'
          : 'Product label code not found. Please try clicking one of the sample product labels below!'
      );
    }
  };

  const currentVariant = scannedProduct
    ? scannedProduct.weightPrices.find((wp) => wp.weight === selectedWeight) ||
      scannedProduct.weightPrices[0]
    : null;

  const handleAddToCartFromScan = () => {
    if (!scannedProduct) return;
    onAddToCart(scannedProduct, selectedWeight, 1);
    setAddedToCartSuccess(true);
    playScanBeep();
    setTimeout(() => {
      setAddedToCartSuccess(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200/50 my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1B5E20] via-[#2E7D32] to-emerald-800 text-white p-4.5 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center text-amber-300 font-black shadow-inner">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base leading-tight flex items-center gap-1.5">
                <span>{lang === 'ta' ? 'QR & லேபிள் ஸ்கேனர்' : 'Product QR & Label Scanner'}</span>
                <span className="text-[9px] bg-amber-400 text-black px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                  Live
                </span>
              </h3>
              <p className="text-[11px] text-green-100 font-medium">
                {lang === 'ta'
                  ? 'பொருளின் QR குறியீட்டை ஸ்கேன் செய்து விவரங்கள் மற்றும் விலையை அறியவும்'
                  : 'Scan product barcode/label to instantly view price and add to cart'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {!scannedProduct ? (
            /* SCANNER VIEWPORT & CAMERA FEED */
            <div className="space-y-4">
              {/* Camera View / Simulated Viewport */}
              <div className="relative w-full aspect-square max-h-[280px] bg-gray-950 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-inner flex flex-col items-center justify-center">
                {cameraActive ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-6 text-center text-gray-300 space-y-2">
                    <Camera className="w-12 h-12 text-amber-400 mx-auto animate-pulse" />
                    <p className="text-xs font-bold text-gray-200">
                      {cameraError ||
                        (lang === 'ta'
                          ? 'கேமரா லேபிள் ஸ்கேனிங் தயார் நிலையில் உள்ளது'
                          : 'Camera scanner ready')}
                    </p>
                  </div>
                )}

                {/* Animated Target Reticle Overlays */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-48 h-48 border-2 border-amber-400 rounded-2xl relative shadow-[0_0_20px_rgba(255,183,0,0.5)]">
                    {/* Corners */}
                    <div className="absolute -top-1 -left-1 w-5 h-5 border-t-4 border-l-4 border-amber-400 rounded-tl-md"></div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 border-t-4 border-r-4 border-amber-400 rounded-tr-md"></div>
                    <div className="absolute -bottom-1 -left-1 w-5 h-5 border-b-4 border-l-4 border-amber-400 rounded-bl-md"></div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-4 border-r-4 border-amber-400 rounded-br-md"></div>

                    {/* Animated Scanning Beam Line */}
                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_12px_#F59E0B] absolute top-1/2 -translate-y-1/2 animate-pulse"></div>
                  </div>
                </div>

                <div className="absolute bottom-3 left-0 right-0 text-center pointer-events-none">
                  <span className="bg-black/70 text-amber-300 text-[10px] font-black px-3 py-1 rounded-full border border-amber-400/40 backdrop-blur-xs">
                    {lang === 'ta'
                      ? 'QR குறியீட்டை சட்டத்திற்குள் வைக்கவும்'
                      : 'Position QR code label inside frame'}
                  </span>
                </div>
              </div>

              {/* Manual Code Input Search */}
              <div className="bg-amber-50/70 p-3 rounded-2xl border border-amber-200">
                <label className="text-[11px] font-extrabold text-amber-950 uppercase tracking-wider block mb-1.5">
                  {lang === 'ta' ? 'அல்லது மாதிரி குறியீட்டைத் தேடவும்:' : 'Or Enter Barcode / Code:'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value)}
                    placeholder={lang === 'ta' ? 'எ.கா: p1, p2, Sambal' : 'e.g. p1, p2, Sambal'}
                    className="flex-1 bg-white text-xs font-bold px-3 py-2 rounded-xl border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-gray-900"
                  />
                  <button
                    onClick={() => handleManualSearch(manualCode)}
                    className="bg-[#1B5E20] hover:bg-green-800 text-white font-black text-xs px-3.5 py-2 rounded-xl flex items-center gap-1 shadow-xs transition-colors"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>{lang === 'ta' ? 'தேடு' : 'Search'}</span>
                  </button>
                </div>
              </div>

              {/* Instant Sample Product Labels for Easy Testing */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-gray-800 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      {lang === 'ta'
                        ? 'மாதிரி QR லேபிள்கள் (ஒரே கிளிக் பரிசோதனை):'
                        : 'Quick Sample Product Labels (Click to Test):'}
                    </span>
                  </span>
                  <span className="text-[10px] text-gray-500 font-bold">
                    {products.length} {lang === 'ta' ? 'பொருட்கள்' : 'items'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {products.slice(0, 6).map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleProductRecognized(prod)}
                      className="flex items-center gap-2 p-2 bg-white hover:bg-green-50 rounded-xl border border-gray-200 hover:border-green-400 text-left transition-all shadow-2xs group"
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.nameEn}
                        className="w-10 h-10 object-cover rounded-lg shrink-0 group-hover:scale-105 transition-transform"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-black text-gray-900 truncate">
                          {lang === 'ta' ? prod.nameTa : prod.nameEn}
                        </div>
                        <div className="text-[10px] font-black text-[#FF6F00]">
                          Rs. {prod.weightPrices[0]?.price}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* SCANNED PRODUCT RESULT DISPLAY */
            <div className="space-y-4 animate-fadeIn">
              {/* Success Badge Banner */}
              <div className="bg-emerald-600 text-white p-3 rounded-2xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-black">
                    <Check className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black">
                      {lang === 'ta' ? 'பொருள் கண்டறியப்பட்டது!' : 'Product Scanned Successfully!'}
                    </h4>
                    <p className="text-[10px] text-emerald-100">
                      {lang === 'ta'
                        ? 'விவரங்கள் மற்றும் விலை கீழே பட்டியலிடப்பட்டுள்ளது'
                        : 'Current price and inventory details loaded'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setScannedProduct(null)}
                  className="bg-white/20 hover:bg-white/30 text-white font-bold text-[10px] px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{lang === 'ta' ? 'மீண்டும் ஸ்கேன்' : 'Rescan'}</span>
                </button>
              </div>

              {/* Product Card Details */}
              <div className="bg-white p-4 rounded-2xl border-2 border-green-200 shadow-sm space-y-3">
                <div className="flex gap-3">
                  <img
                    src={scannedProduct.images[0]}
                    alt={scannedProduct.nameEn}
                    className="w-24 h-24 object-cover rounded-xl border border-gray-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-[10px] font-black bg-green-100 text-[#1B5E20] px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {scannedProduct.category}
                      </span>
                      {scannedProduct.inStock && scannedProduct.stockQty <= 5 && (
                        <span className="text-[10px] font-black bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full flex items-center gap-1 border border-rose-200 animate-pulse">
                          <Flame className="w-3 h-3 fill-rose-600 text-rose-600" />
                          <span>{scannedProduct.stockQty} left</span>
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-black text-gray-900 leading-snug line-clamp-2">
                      {lang === 'ta' ? scannedProduct.nameTa : scannedProduct.nameEn}
                    </h4>

                    <p className="text-[11px] text-gray-500 line-clamp-2 mt-1">
                      {lang === 'ta'
                        ? scannedProduct.descriptionTa
                        : scannedProduct.descriptionEn}
                    </p>
                  </div>
                </div>

                {/* Weight Options Picker */}
                <div>
                  <label className="text-[10px] font-black text-gray-600 uppercase tracking-wider block mb-1.5">
                    {lang === 'ta' ? 'எடை அளவு தெரிவுசெய்க:' : 'Choose Weight Option:'}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {scannedProduct.weightPrices.map((wp) => (
                      <button
                        key={wp.weight}
                        onClick={() => setSelectedWeight(wp.weight)}
                        className={`py-1.5 px-2 rounded-xl font-black text-xs border transition-all text-center ${
                          selectedWeight === wp.weight
                            ? 'bg-[#1B5E20] text-white border-[#1B5E20] shadow-2xs scale-102'
                            : 'bg-gray-50 text-gray-800 border-gray-300 hover:border-green-400'
                        }`}
                      >
                        <div>{wp.weight}</div>
                        <div className="text-[10px] opacity-90">Rs. {wp.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Display */}
                {currentVariant && (
                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-amber-900 font-bold block uppercase">
                        {lang === 'ta' ? 'தற்போதைய விலை' : 'Current Market Price'}
                      </span>
                      <span className="text-xl font-black text-[#FF6F00]">
                        Rs. {currentVariant.price}
                      </span>
                      {currentVariant.originalPrice && (
                        <span className="text-xs text-gray-400 line-through ml-2">
                          Rs. {currentVariant.originalPrice}
                        </span>
                      )}
                    </div>

                    {addedToCartSuccess ? (
                      <span className="bg-emerald-600 text-white text-xs font-black px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-xs animate-fadeIn">
                        <Check className="w-4 h-4 text-amber-300" />
                        <span>{lang === 'ta' ? 'கார்ட்டில் சேர்க்கப்பட்டது!' : 'Added to Cart!'}</span>
                      </span>
                    ) : (
                      <button
                        onClick={handleAddToCartFromScan}
                        className="bg-gradient-to-r from-[#FF6F00] to-orange-600 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>{lang === 'ta' ? 'கார்ட்டில் சேர்' : 'Add to Cart'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => {
                    onSelectProduct(scannedProduct);
                    onClose();
                  }}
                  className="flex-1 bg-white hover:bg-gray-100 text-[#1B5E20] font-black text-xs py-2.5 rounded-xl border-2 border-[#1B5E20] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{lang === 'ta' ? 'முழு விபரம் பார்க்க' : 'View Full Details'}</span>
                </button>

                <button
                  onClick={() => setScannedProduct(null)}
                  className="bg-amber-500 hover:bg-amber-600 text-white font-black text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-1 shadow-xs transition-colors shrink-0"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{lang === 'ta' ? 'அடுத்தது' : 'Scan Next'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
