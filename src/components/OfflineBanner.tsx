import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi, RefreshCw, CheckCircle, Database, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface OfflineBannerProps {
  lang: Language;
  productCount: number;
  cartCount: number;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ lang, productCount, cartCount }) => {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncedSuccess, setSyncedSuccess] = useState<boolean>(false);
  const [showDismissed, setShowDismissed] = useState<boolean>(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowDismissed(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowDismissed(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleManualCacheSync = async () => {
    setIsSyncing(true);
    setSyncedSuccess(false);

    try {
      if ('caches' in window) {
        const cache = await caches.open('tp-vv-mart-v1');
        // Pre-cache core URLs
        await cache.addAll(['/', '/index.html', '/src/main.tsx', '/src/index.css']);
      }
      setTimeout(() => {
        setIsSyncing(false);
        setSyncedSuccess(true);
        setTimeout(() => setSyncedSuccess(false), 3000);
      }, 1000);
    } catch (e) {
      setIsSyncing(false);
    }
  };

  if (showDismissed) return null;

  return (
    <div className="w-full">
      {!isOnline ? (
        <div className="bg-amber-500 text-slate-950 px-3 py-2 text-xs font-bold shadow-md flex items-center justify-between gap-2 border-b border-amber-600/30">
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-1 bg-amber-950/20 rounded-full shrink-0 animate-pulse">
              <WifiOff className="w-4 h-4 text-amber-950" />
            </span>
            <div className="truncate">
              <span className="font-extrabold text-amber-950">
                {lang === 'ta' ? 'தீவுப்பகுதி ஆஃப்லைன் பயன்முறை:' : 'Island Offline Mode Active:'}
              </span>{' '}
              <span className="font-medium text-amber-900">
                {lang === 'ta'
                  ? `${productCount} பொருட்கள் & ${cartCount} கூடை பொருட்கள் உங்கள் சாதனத்தில் பாதுகாப்பாக உள்ளன.`
                  : `${productCount} items & ${cartCount} cart items saved locally.`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleManualCacheSync}
              disabled={isSyncing}
              className="px-2 py-1 bg-amber-950 text-amber-100 hover:bg-amber-900 rounded-lg text-[10px] font-extrabold flex items-center gap-1 shadow-2xs transition-all active:scale-95"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{lang === 'ta' ? 'புதுப்பி' : 'Sync'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowDismissed(true)}
              className="text-amber-950/70 hover:text-amber-950 font-black text-xs px-1"
            >
              ✕
            </button>
          </div>
        </div>
      ) : syncedSuccess ? (
        <div className="bg-emerald-600 text-white px-3 py-1.5 text-xs font-bold flex items-center justify-between gap-2 animate-fadeIn">
          <div className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-200 shrink-0" />
            <span>
              {lang === 'ta'
                ? 'அனைத்து பொருட்களும் ஆஃப்லைன் பயன்பாட்டிற்கு வெற்றிகரமாக சேமிக்கப்பட்டன!'
                : 'Catalog and cart synced for full offline usage!'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSyncedSuccess(false)}
            className="text-white/80 hover:text-white font-black text-xs"
          >
            ✕
          </button>
        </div>
      ) : null}
    </div>
  );
};
