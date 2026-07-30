import React, { useState, useEffect } from 'react';
import {
  Category,
  CategoryId,
  Product,
  CartItem,
  Order,
  OrderCustomer,
  UserProfile,
  Language,
  WeightOption,
  DeliveryArea,
  Review,
  NotificationItem,
  DeliveryFeedback,
  PriceAlert,
} from './types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  MOCK_NOTIFICATIONS,
  DELIVERY_AREAS,
  WHATSAPP_NUMBER,
  CATEGORIES,
} from './data/mockData';

import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { BannerSlider } from './components/BannerSlider';
import { CategoryList } from './components/CategoryList';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersView } from './components/OrdersView';
import { ProfileView } from './components/ProfileView';
import { WishlistView } from './components/WishlistView';
import { AdminPanel } from './components/AdminPanel';
import { RecommendedSection } from './components/RecommendedSection';
import { DailySpecialDealWidget } from './components/DailySpecialDealWidget';
import { BottomNav } from './components/BottomNav';
import { OfflineBanner } from './components/OfflineBanner';

import {
  Sparkles,
  ShoppingBag,
  MessageSquare,
  Truck,
  Heart,
  X,
  Bell,
  MapPin,
  CheckCircle,
  Flame,
  Award,
  Zap,
  ArrowUpDown,
} from 'lucide-react';

export default function App() {
  // Splash Screen State
  const [showSplash, setShowSplash] = useState(true);

  // Language State (auto-detected via navigator.language if no saved preference)
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('tp_vv_lang');
    if (saved === 'ta' || saved === 'en') {
      return saved;
    }

    if (typeof navigator !== 'undefined') {
      const browserLang = (
        navigator.language ||
        (navigator.languages && navigator.languages[0]) ||
        ''
      ).toLowerCase();

      if (browserLang.startsWith('ta')) {
        return 'ta';
      }
      if (browserLang.startsWith('en')) {
        return 'en';
      }
    }
    return 'ta';
  });

  // Navigation / View State
  const [activeNavTab, setActiveNavTab] = useState<
    'home' | 'categories' | 'cart' | 'orders' | 'profile' | 'admin' | 'wishlist'
  >('home');

  // Catalog & Product States
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('tp_vv_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-low-high' | 'price-high-low' | 'rating'>('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('tp_vv_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist State
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('tp_vv_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedDeliveryArea, setSelectedDeliveryArea] = useState<DeliveryArea>('Jaffna');

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('tp_vv_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  // Reviews State
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('tp_vv_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('tp_vv_notifications');
    return saved ? JSON.parse(saved) : MOCK_NOTIFICATIONS;
  });
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Active Silent Local Toast Notification
  const [activeSilentToast, setActiveSilentToast] = useState<{
    titleTa: string;
    titleEn: string;
    messageTa: string;
    messageEn: string;
    productId?: string;
  } | null>(null);

  // Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('tp_vv_profile');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        loyaltyPoints: parsed.loyaltyPoints ?? 35,
        weeklyBudget: parsed.weeklyBudget ?? 5000,
      };
    }
    return {
      id: 'usr-1',
      name: 'Thusanthan K.',
      phone: '+94 77 431 6842',
      address: 'Main Street, Velanai',
      area: 'Velanai',
      isLoggedIn: true,
      loyaltyPoints: 35,
      weeklyBudget: 5000,
    };
  });

  // Price Alerts State
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>(() => {
    const saved = localStorage.getItem('tp_vv_price_alerts');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to local storage effects
  useEffect(() => {
    localStorage.setItem('tp_vv_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('tp_vv_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('tp_vv_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('tp_vv_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('tp_vv_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('tp_vv_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('tp_vv_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('tp_vv_price_alerts', JSON.stringify(priceAlerts));
  }, [priceAlerts]);

  useEffect(() => {
    localStorage.setItem('tp_vv_lang', lang);
  }, [lang]);

  // Monitor Price Drops against User-Defined Price Alerts
  useEffect(() => {
    if (priceAlerts.length === 0) return;

    let hasTriggered = false;
    const updatedAlerts = [...priceAlerts];
    const newNotifs: NotificationItem[] = [];

    updatedAlerts.forEach((alert) => {
      if (alert.triggered) return;

      const prod = products.find((p) => p.id === alert.productId);
      if (!prod) return;

      const variant = prod.weightPrices.find((wp) => wp.weight === alert.weight);
      if (!variant) return;

      if (variant.price <= alert.targetPrice) {
        alert.triggered = true;
        hasTriggered = true;

        const notif: NotificationItem = {
          id: `notif-pricealert-${alert.productId}-${Date.now()}`,
          titleTa: `🔔 விலை குறைப்பு எச்சரிக்கை!`,
          titleEn: `🔔 Price Drop Alert!`,
          messageTa: `உங்கள் இலக்கு விலை Rs. ${alert.targetPrice} எட்டப்பட்டது! "${prod.nameTa}" [${alert.weight}] இப்போது Rs. ${variant.price} இல் கிடைக்கிறது.`,
          messageEn: `Target price Rs. ${alert.targetPrice} reached! "${prod.nameEn}" [${alert.weight}] is now Rs. ${variant.price}.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false,
          type: 'offer',
        };

        newNotifs.push(notif);
      }
    });

    if (hasTriggered) {
      setPriceAlerts(updatedAlerts);
      setNotifications((prev) => [...newNotifs, ...prev]);

      if (newNotifs.length > 0) {
        const lastNotif = newNotifs[0];
        setActiveSilentToast({
          titleTa: lastNotif.titleTa,
          titleEn: lastNotif.titleEn,
          messageTa: lastNotif.messageTa,
          messageEn: lastNotif.messageEn,
          productId: lastNotif.id,
        });
        setTimeout(() => setActiveSilentToast(null), 7000);
      }
    }
  }, [products, priceAlerts]);

  // Silent Local Notification Tracker for Wishlist Price Drops / Today's Offers
  useEffect(() => {
    if (wishlist.length === 0) return;

    const savedNotifiedKeys = localStorage.getItem('tp_vv_notified_wishlist_offers');
    const notifiedKeys: string[] = savedNotifiedKeys ? JSON.parse(savedNotifiedKeys) : [];
    const updatedNotifiedKeys = [...notifiedKeys];
    const newNotifs: NotificationItem[] = [];
    let latestToast: {
      titleTa: string;
      titleEn: string;
      messageTa: string;
      messageEn: string;
      productId?: string;
    } | null = null;

    wishlist.forEach((wItem) => {
      const liveProd = products.find((p) => p.id === wItem.id);
      if (!liveProd) return;

      const isTodayOffer = !!liveProd.isTodayOffer;
      const discount = liveProd.discountPercent || 0;

      // Unique tracking key for this product state
      const trackingKey = `prod-${liveProd.id}-offer:${isTodayOffer}-disc:${discount}`;

      if ((isTodayOffer || discount > 0) && !notifiedKeys.includes(trackingKey)) {
        updatedNotifiedKeys.push(trackingKey);

        const notif: NotificationItem = {
          id: `notif-wishlist-${liveProd.id}-${Date.now()}`,
          titleTa: `🔥 சலுகை அறிவிப்பு: ${liveProd.nameTa}`,
          titleEn: `🔥 Wishlist Offer: ${liveProd.nameEn}`,
          messageTa: isTodayOffer
            ? `உங்கள் விருப்பப்பட்டியலில் உள்ள "${liveProd.nameTa}" இன்று 'இன்றைய சிறப்புச் சலுகை' ஆகப் பதிவிடப்பட்டுள்ளது!`
            : `உங்கள் விருப்பப்பட்டியலில் உள்ள "${liveProd.nameTa}" ${discount}% தள்ளுபடி விலையில் கிடைக்கிறது!`,
          messageEn: isTodayOffer
            ? `"${liveProd.nameEn}" from your wishlist is now featured in Today's Special Offers!`
            : `"${liveProd.nameEn}" from your wishlist now has a ${discount}% price drop!`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false,
          type: 'offer',
        };

        newNotifs.push(notif);
        if (!latestToast) {
          latestToast = {
            titleTa: notif.titleTa,
            titleEn: notif.titleEn,
            messageTa: notif.messageTa,
            messageEn: notif.messageEn,
            productId: liveProd.id,
          };
        }
      }
    });

    if (newNotifs.length > 0) {
      setNotifications((prev) => [...newNotifs, ...prev]);
      localStorage.setItem('tp_vv_notified_wishlist_offers', JSON.stringify(updatedNotifiedKeys));
    }

    if (latestToast) {
      setActiveSilentToast(latestToast);
      const timer = setTimeout(() => {
        setActiveSilentToast(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [wishlist, products]);

  // Handlers
  const handleAddReview = (newReviewData: {
    productId: string;
    userName: string;
    rating: number;
    comment: string;
    verifiedPurchase: boolean;
  }) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: newReviewData.productId,
      userName: newReviewData.userName,
      rating: newReviewData.rating,
      comment: newReviewData.comment,
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: newReviewData.verifiedPurchase,
    };

    setReviews((prev) => [newReview, ...prev]);

    // Update product average rating
    setProducts((prevProducts) =>
      prevProducts.map((prod) => {
        if (prod.id === newReviewData.productId) {
          const prodReviews = reviews.filter((r) => r.productId === prod.id);
          const totalStars =
            prodReviews.reduce((sum, r) => sum + r.rating, 0) + newReviewData.rating;
          const newCount = prodReviews.length + 1;
          const newAvg = Number((totalStars / newCount).toFixed(1));

          return {
            ...prod,
            rating: newAvg,
            reviewsCount: newCount,
          };
        }
        return prod;
      })
    );
  };

  const handleDeliveryFeedbackSubmit = (orderId: string, feedback: DeliveryFeedback) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, deliveryFeedback: feedback } : order
      )
    );
  };

  const handleSetPriceAlert = (productId: string, weight: WeightOption, targetPrice: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const variant =
      product.weightPrices.find((wp) => wp.weight === weight) || product.weightPrices[0];
    const initialPrice = variant.price;

    setPriceAlerts((prev) => {
      const filtered = prev.filter((a) => !(a.productId === productId && a.weight === weight));
      const newAlert: PriceAlert = {
        id: `alert-${productId}-${weight}-${Date.now()}`,
        productId,
        productNameTa: product.nameTa,
        productNameEn: product.nameEn,
        weight,
        targetPrice,
        initialPrice,
        createdAt: new Date().toLocaleDateString(),
        triggered: false,
      };
      return [newAlert, ...filtered];
    });
  };

  const handleRemovePriceAlert = (alertId: string) => {
    setPriceAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const handleTriggerSimulatedPriceDrop = (
    productId: string,
    weight: WeightOption,
    targetPrice: number
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const notif: NotificationItem = {
      id: `notif-pricealert-${productId}-${Date.now()}`,
      titleTa: `🔔 விலை குறைப்பு எச்சரிக்கை!`,
      titleEn: `🔔 Price Drop Alert!`,
      messageTa: `உங்கள் இலக்கு விலை Rs. ${targetPrice} எட்டப்பட்டது! "${product.nameTa}" [${weight}] இப்போது குறைந்த விலையில் கிடைக்கிறது.`,
      messageEn: `Target price Rs. ${targetPrice} reached! "${product.nameEn}" [${weight}] is now available at target price.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'offer',
    };

    setNotifications((prev) => [notif, ...prev]);
    setActiveSilentToast({
      titleTa: notif.titleTa,
      titleEn: notif.titleEn,
      messageTa: notif.messageTa,
      messageEn: notif.messageEn,
      productId: product.id,
    });

    setTimeout(() => setActiveSilentToast(null), 7000);
  };

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'ta' ? 'en' : 'ta'));
  };

  const handleAddToCart = (product: Product, selectedWeight: WeightOption, quantity: number = 1) => {
    setCartItems((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (ci) => ci.product.id === product.id && ci.selectedWeight === selectedWeight
      );

      const variant =
        product.weightPrices.find((wp) => wp.weight === selectedWeight) ||
        product.weightPrices[0];

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            product,
            selectedWeight,
            unitPrice: variant.price,
            quantity,
          },
        ];
      }
    });
  };

  const handleUpdateCartQty = (productId: string, weight: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId, weight);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedWeight === weight
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, weight: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedWeight === weight))
    );
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleTriggerNotification = (
    newNotif: NotificationItem,
    toastMsg?: { titleTa: string; titleEn: string; messageTa: string; messageEn: string; productId?: string }
  ) => {
    setNotifications((prev) => [newNotif, ...prev]);
    if (toastMsg) {
      setActiveSilentToast(toastMsg);
      setTimeout(() => setActiveSilentToast(null), 6000);
    }
  };

  const handleOrderCreated = (
    customer: OrderCustomer,
    paymentMethod: string,
    newOrderId: string,
    pointsRedeemed: number = 0,
    pointsEarned: number = 0,
    discountAmount: number = 0
  ) => {
    const subtotal = cartItems.reduce((acc, ci) => acc + ci.unitPrice * ci.quantity, 0);
    const areaInfo =
      DELIVERY_AREAS.find((a) => a.name === customer.area) || DELIVERY_AREAS[0];
    const deliveryFee = areaInfo.fee;
    const grandTotal = Math.max(0, subtotal - discountAmount) + deliveryFee;

    const newOrder: Order = {
      id: newOrderId,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      customer,
      items: cartItems.map((ci) => ({
        productId: ci.product.id,
        productNameTa: ci.product.nameTa,
        productNameEn: ci.product.nameEn,
        weight: ci.selectedWeight,
        quantity: ci.quantity,
        unitPrice: ci.unitPrice,
        totalPrice: ci.unitPrice * ci.quantity,
      })),
      subtotal,
      deliveryFee,
      discountAmount,
      pointsRedeemed,
      pointsEarned,
      grandTotal,
      paymentMethod: paymentMethod as any,
      status: 'Pending',
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update Loyalty Points in User Profile
    setUserProfile((prevProfile) => {
      const currentPoints = prevProfile.loyaltyPoints ?? 35;
      const updatedPoints = Math.max(0, currentPoints - pointsRedeemed + pointsEarned);
      return {
        ...prevProfile,
        loyaltyPoints: updatedPoints,
      };
    });

    setCartItems([]);

    // Send loyalty notification
    const newBal = (userProfile.loyaltyPoints ?? 35) - pointsRedeemed + pointsEarned;
    const notif: NotificationItem = {
      id: `notif-loyalty-${Date.now()}`,
      titleTa: `⭐ ஆர்டர் #${newOrderId} வெற்றி!`,
      titleEn: `⭐ Order #${newOrderId} Confirmed!`,
      messageTa: `நீங்கள் +${pointsEarned} வெகுமதி புள்ளிகளை ஈட்டியுள்ளீர்கள்! புதிய கையிருப்பு: ${newBal} புள்ளிகள்.`,
      messageEn: `You earned +${pointsEarned} Loyalty Points on this order! Your active balance is now ${newBal} PTS.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'order',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  // Product Filter Logic
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'all' || p.category === selectedCategory;

    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      p.nameTa.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.descriptionTa.toLowerCase().includes(q) ||
      p.descriptionEn.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);

    return matchesCategory && matchesQuery;
  });

  // Sorting Logic for Filtered & All Products List
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low-high') {
      const priceA = a.weightPrices[0]?.price ?? 0;
      const priceB = b.weightPrices[0]?.price ?? 0;
      return priceA - priceB;
    }
    if (sortBy === 'price-high-low') {
      const priceA = a.weightPrices[0]?.price ?? 0;
      const priceB = b.weightPrices[0]?.price ?? 0;
      return priceB - priceA;
    }
    if (sortBy === 'rating') {
      const ratingA = a.rating ?? 0;
      const ratingB = b.rating ?? 0;
      return ratingB - ratingA;
    }
    return 0;
  });

  // Categorized product subsets for Home page sections
  const todayOffers = products.filter((p) => p.isTodayOffer);
  const bestSellers = products.filter((p) => p.isBestSeller);
  const newArrivals = products.filter((p) => p.isNewArrival);
  const featuredProducts = products.filter((p) => p.isFeatured);

  const cartTotalItemsCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#F1F8E9] text-gray-900 font-sans flex flex-col pb-20 md:pb-6">
      {/* Splash Screen Overlay */}
      {showSplash && (
        <SplashScreen onDismiss={() => setShowSplash(false)} lang={lang} />
      )}

      {/* Main App Header */}
      <Header
        lang={lang}
        onLanguageToggle={handleToggleLanguage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartTotalItemsCount}
        wishlistCount={wishlist.length}
        unreadNotificationsCount={unreadNotificationsCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setActiveNavTab('wishlist')}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAdmin={() =>
          setActiveNavTab((prev) => (prev === 'admin' ? 'home' : 'admin'))
        }
        isAdmin={activeNavTab === 'admin'}
      />

      {/* Island Offline Capability Status Banner */}
      <OfflineBanner
        lang={lang}
        productCount={products.length}
        cartCount={cartTotalItemsCount}
      />

      {/* Fast Delivery Area Announcement Strip */}
      <div className="bg-[#FF6F00] text-white py-2 px-4 shadow-sm text-xs border-b border-amber-600">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold">
            <Truck className="w-4 h-4 shrink-0 animate-pulse" />
            <span>
              {lang === 'ta'
                ? 'வேகமான விநியோகப் பகுதிகள்: யாழ்ப்பாணம், வேலனை, ஊர்காவற்துறை, புங்குடுதீவு, மாங்கும்பான், சரவணை, புளியன்கூடல்'
                : 'Fast Delivery Areas: Jaffna, Velanai, Kayts, Pungudutivu, Mankumban, Saravanai, Puliyankoodal'}
            </span>
          </div>
          <a
            href={`https://wa.me/94774316842`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-[#FF6F00] font-black px-3 py-0.5 rounded-full hover:bg-amber-100 transition-colors shadow-xs"
          >
            Direct Call / WhatsApp: +94 77 431 6842
          </a>
        </div>
      </div>

      {/* BODY CONTENT DEPENDING ON ACTIVE TAB */}
      <main className="flex-1 max-w-7xl w-full mx-auto">
        {activeNavTab === 'admin' ? (
          /* ADMIN PANEL */
          <AdminPanel
            products={products}
            orders={orders}
            lang={lang}
            onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
            onUpdateProduct={(updated) =>
              setProducts((prev) =>
                prev.map((p) => (p.id === updated.id ? updated : p))
              )
            }
            onDeleteProduct={(id) =>
              setProducts((prev) => prev.filter((p) => p.id !== id))
            }
            onUpdateOrderStatus={(id, status) =>
              setOrders((prev) =>
                prev.map((o) => (o.id === id ? { ...o, status } : o))
              )
            }
            onCloseAdmin={() => setActiveNavTab('home')}
          />
        ) : activeNavTab === 'orders' ? (
          /* ORDERS VIEW */
          <OrdersView
            orders={orders}
            products={products}
            lang={lang}
            onExploreProducts={() => setActiveNavTab('home')}
            onSelectProductForReview={(productId) => {
              const found = products.find((p) => p.id === productId);
              if (found) {
                setSelectedProduct(found);
              }
            }}
            onSubmitDeliveryFeedback={handleDeliveryFeedbackSubmit}
            onUpdateOrderStatus={(id, status) =>
              setOrders((prev) =>
                prev.map((o) => (o.id === id ? { ...o, status } : o))
              )
            }
            onAddToCart={handleAddToCart}
            onOpenCart={() => setIsCartOpen(true)}
          />
        ) : activeNavTab === 'profile' ? (
          /* PROFILE VIEW */
          <ProfileView
            profile={userProfile}
            lang={lang}
            products={products}
            cartItems={cartItems}
            onLanguageToggle={handleToggleLanguage}
            onUpdateProfile={setUserProfile}
            onOpenAdmin={() => setActiveNavTab('admin')}
            isAdmin={false}
            onAddToCart={handleAddToCart}
          />
        ) : activeNavTab === 'wishlist' ? (
          /* WISHLIST VIEW */
          <WishlistView
            wishlist={wishlist}
            lang={lang}
            onRemoveFromWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onExploreProducts={() => setActiveNavTab('home')}
          />
        ) : activeNavTab === 'categories' ? (
          /* CATEGORIES VIEW */
          <div className="px-4 py-6">
            <h2 className="text-2xl font-black text-[#1B5E20] mb-4">
              {lang === 'ta' ? 'அனைத்து பிரிவுகள்' : 'Explore Categories'}
            </h2>
            <CategoryList
              lang={lang}
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setActiveNavTab('home');
              }}
              products={products}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onAddToCart={handleAddToCart}
            />
          </div>
        ) : (
          /* HOME VIEW */
          <div className="space-y-6 pb-8">
            {/* Promotional Banner Carousel */}
            <BannerSlider
              lang={lang}
              onExploreOffers={() => setSelectedCategory('all')}
            />

            {/* Daily Special Flash Deal Countdown Widget */}
            <DailySpecialDealWidget
              products={products}
              lang={lang}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onAddToCart={handleAddToCart}
              onTriggerNotification={handleTriggerNotification}
            />

            {/* Categories Section */}
            <CategoryList
              lang={lang}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              products={products}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onAddToCart={handleAddToCart}
            />

            {/* SEARCH / CATEGORY FILTER / SORT ACTIVE NOTICE */}
            {(selectedCategory !== 'all' || searchQuery || sortBy !== 'default') && (
              <div className="px-4">
                <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-black text-[#1B5E20]">
                      {selectedCategory !== 'all' && CATEGORIES.find((c) => c.id === selectedCategory) ? (
                        <span className="flex items-center gap-2">
                          <span>{CATEGORIES.find((c) => c.id === selectedCategory)?.icon}</span>
                          <span>
                            {lang === 'ta'
                              ? CATEGORIES.find((c) => c.id === selectedCategory)?.nameTa
                              : CATEGORIES.find((c) => c.id === selectedCategory)?.nameEn}
                          </span>
                        </span>
                      ) : searchQuery ? (
                        <span>
                          {lang === 'ta' ? `தேடல் முடிவுகள்: "${searchQuery}"` : `Search Results: "${searchQuery}"`}
                        </span>
                      ) : (
                        <span>{lang === 'ta' ? 'அனைத்து பொருட்கள்' : 'All Products'}</span>
                      )}
                    </span>
                    <span className="text-xs bg-emerald-100 text-[#1B5E20] font-black px-2.5 py-0.5 rounded-full">
                      {sortedProducts.length} {lang === 'ta' ? 'பொருட்கள்' : 'items'}
                    </span>
                  </div>

                  {/* Sorting Dropdown & Reset */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 bg-amber-50/90 border border-amber-300 rounded-xl px-3 py-1.5 text-xs shadow-2xs">
                      <ArrowUpDown className="w-4 h-4 text-amber-700 shrink-0" />
                      <span className="font-extrabold text-amber-950 shrink-0">
                        {lang === 'ta' ? 'வரிசைப்படுத்து:' : 'Sort:'}
                      </span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-transparent font-bold text-gray-900 focus:outline-none cursor-pointer pr-1"
                      >
                        <option value="default">
                          {lang === 'ta' ? 'இயல்புநிலை (Default)' : 'Featured / Default'}
                        </option>
                        <option value="price-low-high">
                          {lang === 'ta' ? 'விலை: குறைந்ததிலிருந்து அதிகம்' : 'Price: Low to High'}
                        </option>
                        <option value="price-high-low">
                          {lang === 'ta' ? 'விலை: அதிகத்திலிருந்து குறைவு' : 'Price: High to Low'}
                        </option>
                        <option value="rating">
                          {lang === 'ta' ? 'மதிப்பீடு: உயர் மதிப்பீடு' : 'Rating'}
                        </option>
                      </select>
                    </div>

                    {(selectedCategory !== 'all' || searchQuery || sortBy !== 'default') && (
                      <button
                        onClick={() => {
                          setSelectedCategory('all');
                          setSearchQuery('');
                          setSortBy('default');
                        }}
                        className="text-xs font-extrabold text-[#FF6F00] hover:bg-amber-100 px-3 py-1.5 rounded-xl border border-amber-300 transition-colors"
                      >
                        {lang === 'ta' ? 'மீட்டமைக்க' : 'Reset All'}
                      </button>
                    )}
                  </div>
                </div>

                {sortedProducts.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 mt-4 p-6 space-y-2">
                    <p className="text-base font-bold text-gray-600">
                      {lang === 'ta' ? 'பொருட்கள் எதுவும் கிடைக்கவில்லை' : 'No products found matching your filter'}
                    </p>
                    <button
                      onClick={() => {
                        setSelectedCategory('all');
                        setSearchQuery('');
                        setSortBy('default');
                      }}
                      className="text-xs font-bold text-[#FF6F00] hover:underline"
                    >
                      {lang === 'ta' ? 'அனைத்து பொருட்களையும் பார்க்க இங்கே கிளிக் செய்யவும்' : 'Clear filters to view all products'}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
                    {sortedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        lang={lang}
                        isWishlisted={wishlist.some((w) => w.id === product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onAddToCart={handleAddToCart}
                        onSelectProduct={(p) => setSelectedProduct(p)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* DEFAULT HOME SECTIONS (Shown when no filter/search/sorting active) */}
            {selectedCategory === 'all' && !searchQuery && sortBy === 'default' && (
              <>
                {/* Re-order & Consumption Cycle Recommendations */}
                <RecommendedSection
                  orders={orders}
                  products={products}
                  lang={lang}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                  onExploreCategory={() => setSelectedCategory('all')}
                />

                {/* 1. Today's Offers Section */}
                {todayOffers.length > 0 && (
                  <section className="px-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-[#FF6F00] text-white rounded-lg">
                          <Flame className="w-5 h-5 fill-current" />
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-gray-900 leading-none">
                            {lang === 'ta' ? 'இன்றைய சிறப்பு ஆஃபர்கள்' : "Today's Special Offers"}
                          </h3>
                          <p className="text-[11px] text-gray-500 font-medium">
                            {lang === 'ta' ? 'குறைந்த விலையில் சிறந்த பொருட்கள்' : 'Grab special discount deals'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {todayOffers.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          lang={lang}
                          isWishlisted={wishlist.some((w) => w.id === product.id)}
                          onToggleWishlist={handleToggleWishlist}
                          onAddToCart={handleAddToCart}
                          onSelectProduct={(p) => setSelectedProduct(p)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* 2. Best Selling Products Section */}
                {bestSellers.length > 0 && (
                  <section className="px-4 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-1.5 bg-[#1B5E20] text-white rounded-lg">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-gray-900 leading-none">
                          {lang === 'ta' ? 'அதிகம் விற்பனையாகும் பொருட்கள்' : 'Best Selling Products'}
                        </h3>
                        <p className="text-[11px] text-gray-500 font-medium">
                          {lang === 'ta' ? 'வாடிக்கையாளர்களால் அதிகம் விரும்ப்பப்படுபவை' : 'Customer favorite everyday essentials'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {bestSellers.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          lang={lang}
                          isWishlisted={wishlist.some((w) => w.id === product.id)}
                          onToggleWishlist={handleToggleWishlist}
                          onAddToCart={handleAddToCart}
                          onSelectProduct={(p) => setSelectedProduct(p)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* 3. New Arrivals */}
                {newArrivals.length > 0 && (
                  <section className="px-4 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-1.5 bg-amber-500 text-white rounded-lg">
                        <Zap className="w-5 h-5 fill-current" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-gray-900 leading-none">
                          {lang === 'ta' ? 'புதிய வரவுகள்' : 'New Arrivals'}
                        </h3>
                        <p className="text-[11px] text-gray-500 font-medium">
                          {lang === 'ta' ? 'புதிய மளிகை & கருவாடு வரவுகள்' : 'Fresh arrivals from farms & shores'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {newArrivals.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          lang={lang}
                          isWishlisted={wishlist.some((w) => w.id === product.id)}
                          onToggleWishlist={handleToggleWishlist}
                          onAddToCart={handleAddToCart}
                          onSelectProduct={(p) => setSelectedProduct(p)}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* 4. Featured All Products Grid */}
                <section className="px-4 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-gray-200 pb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-black text-[#1B5E20]">
                        {lang === 'ta' ? 'அனைத்து பொருட்கள்' : 'All Featured Products'}
                      </h3>
                      <span className="text-xs bg-green-100 text-[#1B5E20] font-black px-2 py-0.5 rounded-full">
                        {products.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-amber-50/90 border border-amber-300 rounded-xl px-3 py-1.5 text-xs shadow-2xs">
                      <ArrowUpDown className="w-4 h-4 text-amber-700 shrink-0" />
                      <span className="font-extrabold text-amber-950 shrink-0">
                        {lang === 'ta' ? 'வரிசைப்படுத்து:' : 'Sort:'}
                      </span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-transparent font-bold text-gray-900 focus:outline-none cursor-pointer pr-1"
                      >
                        <option value="default">
                          {lang === 'ta' ? 'இயல்புநிலை (Default)' : 'Featured / Default'}
                        </option>
                        <option value="price-low-high">
                          {lang === 'ta' ? 'விலை: குறைந்ததிலிருந்து அதிகம்' : 'Price: Low to High'}
                        </option>
                        <option value="price-high-low">
                          {lang === 'ta' ? 'விலை: அதிகத்திலிருந்து குறைவு' : 'Price: High to Low'}
                        </option>
                        <option value="rating">
                          {lang === 'ta' ? 'மதிப்பீடு: உயர் மதிப்பீடு' : 'Rating'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {featuredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        lang={lang}
                        isWishlisted={wishlist.some((w) => w.id === product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onAddToCart={handleAddToCart}
                        onSelectProduct={(p) => setSelectedProduct(p)}
                      />
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#144718] text-white pt-8 pb-16 md:pb-8 border-t border-green-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white rounded-lg p-0.5 border-2 border-[#FF6F00] flex flex-col items-center justify-center font-black text-[10px] text-[#1B5E20]">
                TP
              </div>
              <h4 className="text-lg font-black text-amber-400">TP VV MART</h4>
            </div>
            <p className="text-xs text-green-200 leading-relaxed mb-3">
              "தரமான மளிகை • நியாயமான விலை • விரைவான விநியோகம்"
            </p>
            <p className="text-[11px] text-green-300">
              TP VV PRODUCTS • Jaffna & Islands Primary Grocery Mart
            </p>
          </div>

          <div>
            <h5 className="font-bold text-sm text-amber-300 mb-3 uppercase tracking-wider">
              {lang === 'ta' ? 'விநியோகப் பகுதிகள்' : 'Delivery Regions'}
            </h5>
            <div className="grid grid-cols-2 gap-1 text-xs text-green-100">
              {DELIVERY_AREAS.map((a) => (
                <div key={a.name} className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#FF6F00]" />
                  <span>{a.name} (Rs.{a.fee})</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-bold text-sm text-amber-300 mb-3 uppercase tracking-wider">
              {lang === 'ta' ? 'தொடர்புகளுக்கு' : 'Contact Helpline'}
            </h5>
            <p className="text-xs text-green-100 mb-2">
              WhatsApp Ordering Hotline:
            </p>
            <a
              href={`https://wa.me/94774316842`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FF6F00] text-white px-4 py-2 rounded-xl text-xs font-black shadow-md hover:bg-amber-600 transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>{WHATSAPP_NUMBER}</span>
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-6 mt-6 border-t border-green-800/80 text-center text-[10px] text-green-300">
          © 2026 TP VV PRODUCTS • TP VV MART. Powered by Modern React, Tailwind CSS & Firebase Cloud Sync.
        </div>
      </footer>

      {/* MODALS & OVERLAYS */}
      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        allProducts={products}
        lang={lang}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isWishlisted={wishlist.some((w) => w.id === selectedProduct?.id)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        reviews={reviews}
        onAddReview={handleAddReview}
        userProfile={userProfile}
        orders={orders}
        priceAlerts={priceAlerts}
        onSetPriceAlert={handleSetPriceAlert}
        onRemovePriceAlert={handleRemovePriceAlert}
        onTriggerSimulatedPriceDrop={handleTriggerSimulatedPriceDrop}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        weeklyBudget={userProfile.weeklyBudget}
        lang={lang}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
        onProceedToCheckout={(area) => {
          setSelectedDeliveryArea(area);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        defaultArea={selectedDeliveryArea}
        lang={lang}
        userProfile={userProfile}
        onOrderSuccess={handleOrderCreated}
      />

      {/* Silent Local Notification Toast Popup */}
      {activeSilentToast && (
        <div
          onClick={() => {
            setActiveNavTab('wishlist');
            setActiveSilentToast(null);
          }}
          className="fixed top-16 right-4 z-50 max-w-sm bg-gradient-to-r from-amber-500 to-amber-600 text-black p-4 rounded-2xl shadow-2xl border-2 border-amber-300 animate-bounce cursor-pointer flex items-start gap-3 transition-all hover:scale-102"
        >
          <div className="w-8 h-8 bg-black text-amber-400 rounded-xl flex items-center justify-center font-black shrink-0 text-lg shadow-sm">
            🔥
          </div>
          <div className="flex-1">
            <div className="font-extrabold text-[11px] uppercase tracking-wider text-black">
              {lang === 'ta' ? activeSilentToast.titleTa : activeSilentToast.titleEn}
            </div>
            <p className="text-xs font-bold text-gray-950 mt-0.5 leading-snug">
              {lang === 'ta' ? activeSilentToast.messageTa : activeSilentToast.messageEn}
            </p>
            <span className="text-[10px] font-black underline mt-1.5 inline-block text-black/90">
              {lang === 'ta' ? 'விருப்பப்பட்டியலைப் பார்க்கவும் →' : 'View Wishlist →'}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveSilentToast(null);
            }}
            className="text-black/60 hover:text-black p-0.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Notifications Drawer */}
      {isNotificationsOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
          <div className="bg-white w-full max-w-sm h-full flex flex-col p-4 relative border-l border-gray-100 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3 mb-3">
              <h3 className="font-black text-base text-[#1B5E20] flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#FF6F00]" />
                <span>{lang === 'ta' ? 'அறிவிப்புகள்' : 'Notifications'}</span>
              </h3>
              <button
                onClick={() => setIsNotificationsOpen(false)}
                className="p-1 text-gray-500 hover:text-gray-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto">
              {notifications.map((n) => (
                <div key={n.id} className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs">
                  <div className="font-bold text-gray-900 mb-1">
                    {lang === 'ta' ? n.titleTa : n.titleEn}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-1">
                    {lang === 'ta' ? n.messageTa : n.messageEn}
                  </p>
                  <span className="text-[10px] text-gray-400">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeNavTab}
        onChangeTab={(tab) => {
          if (tab === 'cart') {
            setIsCartOpen(true);
          } else {
            setActiveNavTab(tab);
          }
        }}
        cartCount={cartTotalItemsCount}
        ordersCount={orders.length}
        lang={lang}
      />
    </div>
  );
}
