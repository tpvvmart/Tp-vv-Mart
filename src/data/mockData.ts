import { Category, DeliveryAreaInfo, Product, NotificationItem, Order, Review, LoyaltyTransaction } from '../types';

export const WHATSAPP_NUMBER = '+94774316842';
export const WHATSAPP_CLEAN_NUMBER = '94774316842';

export const DELIVERY_AREAS: DeliveryAreaInfo[] = [
  { name: 'Jaffna', fee: 150, estimatedTime: '1 - 2 Hours' },
  { name: 'Velanai', fee: 200, estimatedTime: '2 - 3 Hours' },
  { name: 'Kayts', fee: 250, estimatedTime: '2 - 4 Hours' },
  { name: 'Pungudutivu', fee: 300, estimatedTime: '3 - 5 Hours' },
  { name: 'Mankumban', fee: 200, estimatedTime: '2 - 3 Hours' },
  { name: 'Saravanai', fee: 220, estimatedTime: '2 - 3 Hours' },
  { name: 'Puliyankoodal', fee: 250, estimatedTime: '2 - 4 Hours' },
];

export const CATEGORIES: Category[] = [
  { id: 'rice', nameTa: 'அரிசி', nameEn: 'Rice', icon: '🌾', colorBg: 'bg-emerald-100', borderColor: 'border-emerald-300' },
  { id: 'grocery', nameTa: 'மளிகை பொருட்கள்', nameEn: 'Grocery', icon: '🛒', colorBg: 'bg-green-100', borderColor: 'border-green-300' },
  { id: 'spices', nameTa: 'மசாலா & நறுமணப் பொருட்கள்', nameEn: 'Spices', icon: '🌶️', colorBg: 'bg-amber-100', borderColor: 'border-amber-300' },
  { id: 'dry_fish', nameTa: 'கருவாடு', nameEn: 'Dry Fish', icon: '🐟', colorBg: 'bg-cyan-100', borderColor: 'border-cyan-300' },
  { id: 'grains', nameTa: 'தானியங்கள் & பயறுகள்', nameEn: 'Grains', icon: '🫘', colorBg: 'bg-orange-100', borderColor: 'border-orange-300' },
  { id: 'cooking_essentials', nameTa: 'சமையல் எண்ணெய் & நெய்', nameEn: 'Cooking Essentials', icon: '🏺', colorBg: 'bg-yellow-100', borderColor: 'border-yellow-300' },
  { id: 'snacks', nameTa: 'சிற்றுண்டிகள்', nameEn: 'Snacks', icon: '🥨', colorBg: 'bg-purple-100', borderColor: 'border-purple-300' },
  { id: 'beverages', nameTa: 'பானங்கள் & டீ/காபி', nameEn: 'Beverages', icon: '🧃', colorBg: 'bg-blue-100', borderColor: 'border-blue-300' },
  { id: 'household', nameTa: 'வீட்டுப் உபயோகப் பொருட்கள்', nameEn: 'Household Items', icon: '🧹', colorBg: 'bg-indigo-100', borderColor: 'border-indigo-300' },
  { id: 'personal_care', nameTa: 'சுய பராமரிப்பு', nameEn: 'Personal Care', icon: '🧼', colorBg: 'bg-rose-100', borderColor: 'border-rose-300' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    nameTa: 'சிவப்பு குத்தல் அரிசி (Samba / Red Rice)',
    nameEn: 'Red Raw Samba Rice',
    descriptionTa: 'பாரம்பரியமான முறையில் விளைவிக்கப்பட்ட ஊட்டச்சத்து நிறைந்த இலங்கை சிவப்பு சம்பா அரிசி. சர்க்கரை நோயாளிகளுக்கும் உடல் ஆரோக்கியத்திற்கும் உகந்தது.',
    descriptionEn: 'Naturally cultivated nutrient-rich Sri Lankan Red Raw Samba Rice. Rich in fiber and mineral nutrition for healthy daily meals.',
    category: 'rice',
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 65, originalPrice: 75 },
      { weight: '500g', price: 125, originalPrice: 140 },
      { weight: '1kg', price: 235, originalPrice: 260 },
      { weight: '5kg', price: 1120, originalPrice: 1250 },
    ],
    inStock: true,
    stockQty: 85,
    discountPercent: 10,
    isBestSeller: true,
    isTodayOffer: true,
    isFeatured: true,
    rating: 4.8,
  },
  {
    id: 'p2',
    nameTa: 'சுத்தமான பொன்னி அரிசி (White Ponni Rice)',
    nameEn: 'Premium White Ponni Rice',
    descriptionTa: 'மென்மையான சுவையான பிரீமியம் வெள்ளை பொன்னி அரிசி. தினமும் மதிய உணவுக்கு மிகச்சிறந்தது.',
    descriptionEn: 'Superior quality soft grain white Ponni rice, cleaned and sorted for smooth texture and delicious flavor.',
    category: 'rice',
    images: [
      'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 70 },
      { weight: '500g', price: 135 },
      { weight: '1kg', price: 260, originalPrice: 290 },
      { weight: '5kg', price: 1250, originalPrice: 1380 },
    ],
    inStock: true,
    stockQty: 120,
    discountPercent: 10,
    isBestSeller: true,
    isFeatured: true,
    rating: 4.9,
  },
  {
    id: 'p3',
    nameTa: 'யாழ்ப்பாணத்து தனி மிளகாய்த்தூள் (Jaffna Chili Powder)',
    nameEn: 'Jaffna Special Roasted Chili Powder',
    descriptionTa: 'யாழ்ப்பாண பாரம்பரிய முறைப்படி வறுத்து அரைக்கப்பட்ட காரசாரமான மிளகாய்த்தூள். குழம்பு மற்றும் பொரியலுக்கு அருமையான மணமும் சுவையும் தரும்.',
    descriptionEn: 'Authentic traditional Jaffna style dark roasted curry powder with rich aroma and rich spicy taste.',
    category: 'spices',
    images: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 380, originalPrice: 420 },
      { weight: '500g', price: 740, originalPrice: 820 },
      { weight: '1kg', price: 1450, originalPrice: 1600 },
    ],
    inStock: true,
    stockQty: 3,
    discountPercent: 12,
    isBestSeller: true,
    isTodayOffer: true,
    isNewArrival: true,
    rating: 5.0,
  },
  {
    id: 'p4',
    nameTa: 'தூய மஞ்சள் தூள் (Pure Turmeric Powder)',
    nameEn: 'Pure Organic Turmeric Powder',
    descriptionTa: 'இயற்கையான முறையில் பதப்படுத்தப்பட்ட தூய்மையான மஞ்சள் தூள். கிருமிநாசினி பண்புகளும் இயற்கை நிறமும் உடையது.',
    descriptionEn: 'High curcumin content natural pure ground turmeric powder. Free from any artificial colorings or additives.',
    category: 'spices',
    images: [
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 280, originalPrice: 320 },
      { weight: '500g', price: 540, originalPrice: 600 },
      { weight: '1kg', price: 1050 },
    ],
    inStock: true,
    stockQty: 60,
    discountPercent: 12,
    isFeatured: true,
    rating: 4.7,
  },
  {
    id: 'p5',
    nameTa: 'நெத்திலி கருவாடு (Dried Anchovies / Nettili)',
    nameEn: 'Premium Dried Anchovies (Nettili Fish)',
    descriptionTa: 'கடல் நீரில் கழுவி தூய்மையாக உலர்த்தப்பட்ட நல்ல சுவையான நெத்திலி கருவாடு. உப்பு குறைவாக சேர்க்கப்பட்டது.',
    descriptionEn: 'Clean, crisp and hygienic sea-dried anchovies. Perfect for quick frying or curry preparation.',
    category: 'dry_fish',
    images: [
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 490, originalPrice: 550 },
      { weight: '500g', price: 950, originalPrice: 1050 },
      { weight: '1kg', price: 1850, originalPrice: 2050 },
    ],
    inStock: true,
    stockQty: 4,
    discountPercent: 11,
    isBestSeller: true,
    isTodayOffer: true,
    rating: 4.9,
  },
  {
    id: 'p6',
    nameTa: 'கட்டாக் கருவாடு (Katta Dry Fish Slices)',
    nameEn: 'Dry Katta Fish Slices',
    descriptionTa: 'தரமான கட்டா மீன் துண்டுகள். கெட்டியான சதைப்பற்றுடன் மிக அருமையான ருசி தரக்கூடியது.',
    descriptionEn: 'Thick cut premium quality Katta dry fish slices. Dried naturally under hygienic island sun.',
    category: 'dry_fish',
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 650, originalPrice: 720 },
      { weight: '500g', price: 1280, originalPrice: 1400 },
      { weight: '1kg', price: 2450 },
    ],
    inStock: true,
    stockQty: 25,
    discountPercent: 10,
    isNewArrival: true,
    rating: 4.8,
  },
  {
    id: 'p7',
    nameTa: 'சுத்தமான மரச்செக்கு நல்லெண்ணெய் (Gingelly / Sesame Oil)',
    nameEn: 'Cold Pressed Sesame / Gingelly Oil',
    descriptionTa: 'பாரம்பரிய மரச்செக்கில் பிழியப்பட்ட கலப்படமற்ற தூய எள் நல்லெண்ணெய். சமையலுக்கும் ஆரோக்கியத்திற்கும் ஏற்றது.',
    descriptionEn: 'Authentic traditional cold-pressed virgin sesame oil. Aromatic, pure and healthy for traditional Sri Lankan dishes.',
    category: 'cooking_essentials',
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 390 },
      { weight: '500g', price: 760, originalPrice: 820 },
      { weight: '1kg', price: 1480, originalPrice: 1600 },
    ],
    inStock: true,
    stockQty: 50,
    discountPercent: 8,
    isFeatured: true,
    rating: 4.9,
  },
  {
    id: 'p8',
    nameTa: 'சுத்தமான தேங்காய் எண்ணெய் (Pure Coconut Oil)',
    nameEn: 'Pure Refined Coconut Oil',
    descriptionTa: 'முழுமையாக காயவைத்த கொப்பரையில் இருந்து தயாரிக்கப்பட்ட தூய்மையான தேங்காய் எண்ணெய்.',
    descriptionEn: '100% natural pure coconut oil made from Sun-dried island copra. Fresh flavor and rich aroma.',
    category: 'cooking_essentials',
    images: [
      'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 290 },
      { weight: '500g', price: 560, originalPrice: 620 },
      { weight: '1kg', price: 1080, originalPrice: 1200 },
    ],
    inStock: true,
    stockQty: 2,
    discountPercent: 10,
    isBestSeller: true,
    rating: 4.8,
  },
  {
    id: 'p9',
    nameTa: 'பயறு (Green Gram / Mung Bean)',
    nameEn: 'Organic Green Gram (Whole)',
    descriptionTa: 'சத்துக்கள் நிறைந்த பசுமையான சிறுபயறு. முளைகட்டவும், சுண்டல் செய்யவும், கஞ்சி செய்யவும் சிறந்தது.',
    descriptionEn: 'Premium quality green gram mung beans. Rich in protein, dietary fiber and essential minerals.',
    category: 'grains',
    images: [
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e3?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 160 },
      { weight: '500g', price: 310, originalPrice: 350 },
      { weight: '1kg', price: 590, originalPrice: 660 },
    ],
    inStock: true,
    stockQty: 90,
    discountPercent: 11,
    isTodayOffer: true,
    rating: 4.6,
  },
  {
    id: 'p10',
    nameTa: 'கடலைப்பருப்பு (Chana Dal / Bengal Gram)',
    nameEn: 'Chana Dal (Yellow Split Peas)',
    descriptionTa: 'சுத்தமான முறையில் தரம் பிரிக்கப்பட்ட கடலைப்பருப்பு. வடை, சட்னி மற்றும் குழம்புகளுக்கு ஏற்றது.',
    descriptionEn: 'Double-cleaned bright yellow chana dal. Superior taste and quick cooking softness.',
    category: 'grains',
    images: [
      'https://images.unsplash.com/photo-1585992629288-821102927952?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 140 },
      { weight: '500g', price: 270, originalPrice: 300 },
      { weight: '1kg', price: 520, originalPrice: 580 },
    ],
    inStock: true,
    stockQty: 100,
    discountPercent: 10,
    rating: 4.7,
  },
  {
    id: 'p11',
    nameTa: 'பாரம்பரிய முறுக்கு (Jaffna Homemade Murukku)',
    nameEn: 'Crispy Jaffna Homemade Murukku',
    descriptionTa: 'சுவையான மொறுமொறுப்பான பாரம்பரிய முறையிலான கை முறுக்கு. சுத்தமான எண்ணெயில் பொரிக்கப்பட்டது.',
    descriptionEn: 'Traditional crispy Jaffna snack made with rice flour and authentic spices in fresh coconut oil.',
    category: 'snacks',
    images: [
      'https://images.unsplash.com/photo-1621996346565-e3d5d6283188?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 240, originalPrice: 280 },
      { weight: '500g', price: 460, originalPrice: 520 },
      { weight: '1kg', price: 880 },
    ],
    inStock: true,
    stockQty: 40,
    discountPercent: 14,
    isNewArrival: true,
    isTodayOffer: true,
    rating: 4.9,
  },
  {
    id: 'p12',
    nameTa: 'இலங்கை சீலோன் பிளாக் டீ (Ceylon Premium Tea)',
    nameEn: 'Ceylon Broken Orange Pekoe Tea',
    descriptionTa: 'மலைநாட்டின் உயர்தர தோட்டத்தில் இருந்து பெறப்பட்ட நறுமணமிக்க சீலோன் தேயிலை தூள்.',
    descriptionEn: 'Rich, strong aromatic Sri Lankan Ceylon BOP tea leaves for refreshing daily tea.',
    category: 'beverages',
    images: [
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    ],
    weightPrices: [
      { weight: '250g', price: 320, originalPrice: 360 },
      { weight: '500g', price: 620, originalPrice: 700 },
      { weight: '1kg', price: 1200 },
    ],
    inStock: true,
    stockQty: 65,
    discountPercent: 11,
    isFeatured: true,
    rating: 4.8,
  },
];

export const PROMO_BANNERS = [
  {
    id: 'b1',
    titleTa: '20% தள்ளுபடி - அரிசி & மளிகை!',
    titleEn: '20% OFF - Rice & Grocery Items!',
    subtitleTa: 'யாழ்ப்பாணம் & தீவுப்பகுதிகளுக்கு விரைவான விநியோகம்',
    subtitleEn: 'Express delivery across Jaffna & Island regions',
    code: 'TPVV20',
    colorFrom: 'from-[#1B5E20]',
    colorTo: 'to-green-700',
    badge: 'Limited Time',
    image: '🌾',
  },
  {
    id: 'b2',
    titleTa: 'புதிய நெத்திலி & கட்டாக் கருவாடு',
    titleEn: 'Fresh Salted Island Dry Fish Arrivals',
    subtitleTa: 'இயற்கையாக உலர்த்தப்பட்ட உயர்தர கடல் உணவுகள்',
    subtitleEn: 'Clean, hygienic dried fish directly from ocean shores',
    code: 'FISH10',
    colorFrom: 'from-[#FF6F00]',
    colorTo: 'to-amber-600',
    badge: 'New Arrival',
    image: '🐟',
  },
  {
    id: 'b3',
    titleTa: 'வாட்ஸ்அப் மூலம் உடனடியாக ஆர்டர் செய்யுங்கள்',
    titleEn: 'Order directly via WhatsApp in 1-Click!',
    subtitleTa: '+94 77 431 6842 எண்ணிற்கு நேரடி குறுஞ்செய்தி',
    subtitleEn: 'Instant confirmation and live area delivery updates',
    code: 'WASHOP',
    colorFrom: 'from-emerald-700',
    colorTo: 'to-teal-800',
    badge: 'Easy Order',
    image: '📱',
  },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    titleTa: 'சிறப்பு ஆஃபர் அறிவிப்பு!',
    titleEn: 'Special Discount Offer!',
    messageTa: 'சிவப்பு சம்பா அரிசி 5 கிலோ வாங்கும் போது Rs. 130 வரை மிச்சப்படுத்துங்கள்.',
    messageEn: 'Save up to Rs. 130 when purchasing 5kg Red Samba Rice today.',
    time: '10 mins ago',
    read: false,
    type: 'offer',
  },
  {
    id: 'n2',
    titleTa: 'தீவுப்பகுதி விநியோகம் தயார்',
    titleEn: 'Island Area Delivery Active',
    messageTa: 'வேலனை, ஊர்காவற்துறை, புங்குடுதீவு பகுதி வாடிக்கையாளர்களுக்கு விநியோக சேவைகள் ஆரம்பம்.',
    messageEn: 'Direct fast delivery active for Velanai, Kayts, and Pungudutivu customers.',
    time: '1 hour ago',
    read: false,
    type: 'system',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-8492',
    date: '2026-07-29 14:30',
    customer: {
      name: 'Thusanthan K.',
      phone: '+94774316842',
      address: 'Main Street, Velanai Center',
      area: 'Velanai',
    },
    items: [
      {
        productId: 'p1',
        productNameTa: 'சிவப்பு குத்தல் அரிசி (Red Rice)',
        productNameEn: 'Red Raw Samba Rice',
        weight: '5kg',
        quantity: 1,
        unitPrice: 1120,
        totalPrice: 1120,
      },
      {
        productId: 'p3',
        productNameTa: 'யாழ்ப்பாணத்து மிளகாய்த்தூள்',
        productNameEn: 'Jaffna Roasted Chili Powder',
        weight: '500g',
        quantity: 1,
        unitPrice: 740,
        totalPrice: 740,
      },
      {
        productId: 'p4',
        productNameTa: 'தூய மஞ்சள் தூள்',
        productNameEn: 'Pure Organic Turmeric Powder',
        weight: '250g',
        quantity: 1,
        unitPrice: 280,
        totalPrice: 280,
      },
    ],
    subtotal: 2140,
    deliveryFee: 200,
    grandTotal: 2340,
    paymentMethod: 'WhatsApp Direct',
    status: 'Out for Delivery',
  },
  {
    id: 'ORD-8491',
    date: '2026-07-28 09:15',
    customer: {
      name: 'Kamalanathan S.',
      phone: '+94771234567',
      address: 'Hospital Road, Jaffna',
      area: 'Jaffna',
    },
    items: [
      {
        productId: 'p5',
        productNameTa: 'நெத்திலி கருவாடு',
        productNameEn: 'Dried Anchovies',
        weight: '1kg',
        quantity: 1,
        unitPrice: 1850,
        totalPrice: 1850,
      },
      {
        productId: 'p3',
        productNameTa: 'யாழ்ப்பாணத்து மிளகாய்த்தூள்',
        productNameEn: 'Jaffna Roasted Chili Powder',
        weight: '500g',
        quantity: 1,
        unitPrice: 740,
        totalPrice: 740,
      },
      {
        productId: 'p8',
        productNameTa: 'சுத்தமான தேங்காய் எண்ணெய்',
        productNameEn: 'Pure Refined Coconut Oil',
        weight: '500g',
        quantity: 1,
        unitPrice: 560,
        totalPrice: 560,
      },
    ],
    subtotal: 3150,
    deliveryFee: 150,
    grandTotal: 3300,
    paymentMethod: 'Cash on Delivery',
    status: 'Delivered',
  },
  {
    id: 'ORD-8490',
    date: '2026-07-27 18:20',
    customer: {
      name: 'Ananthi K.',
      phone: '+94778889900',
      address: 'Kayts Ferry Road',
      area: 'Kayts',
    },
    items: [
      {
        productId: 'p2',
        productNameTa: 'வெள்ளை பொன்னி அரிசி',
        productNameEn: 'Premium White Ponni Rice',
        weight: '5kg',
        quantity: 1,
        unitPrice: 1250,
        totalPrice: 1250,
      },
      {
        productId: 'p10',
        productNameTa: 'கடலைப்பருப்பு',
        productNameEn: 'Chana Dal',
        weight: '500g',
        quantity: 1,
        unitPrice: 270,
        totalPrice: 270,
      },
      {
        productId: 'p7',
        productNameTa: 'மரச்செக்கு நல்லெண்ணெய்',
        productNameEn: 'Cold Pressed Sesame Oil',
        weight: '500g',
        quantity: 1,
        unitPrice: 760,
        totalPrice: 760,
      },
    ],
    subtotal: 2280,
    deliveryFee: 250,
    grandTotal: 2530,
    paymentMethod: 'Cash on Delivery',
    status: 'Delivered',
  },
  {
    id: 'ORD-8489',
    date: '2026-07-26 11:10',
    customer: {
      name: 'Suthanan M.',
      phone: '+94773334455',
      address: 'Pungudutivu Jetty Road',
      area: 'Pungudutivu',
    },
    items: [
      {
        productId: 'p11',
        productNameTa: 'பாரம்பரிய முறுக்கு',
        productNameEn: 'Crispy Jaffna Homemade Murukku',
        weight: '500g',
        quantity: 2,
        unitPrice: 460,
        totalPrice: 920,
      },
      {
        productId: 'p12',
        productNameTa: 'சீலோன் பிளாக் டீ',
        productNameEn: 'Ceylon Premium Tea',
        weight: '250g',
        quantity: 1,
        unitPrice: 320,
        totalPrice: 320,
      },
    ],
    subtotal: 1240,
    deliveryFee: 300,
    grandTotal: 1540,
    paymentMethod: 'WhatsApp Direct',
    status: 'Delivered',
  },
  {
    id: 'ORD-8488',
    date: '2026-07-25 16:40',
    customer: {
      name: 'Thusanthan K.',
      phone: '+94774316842',
      address: 'Main Street, Velanai Center',
      area: 'Velanai',
    },
    items: [
      {
        productId: 'p1',
        productNameTa: 'சிவப்பு குத்தல் அரிசி (Red Rice)',
        productNameEn: 'Red Raw Samba Rice',
        weight: '5kg',
        quantity: 1,
        unitPrice: 1120,
        totalPrice: 1120,
      },
      {
        productId: 'p3',
        productNameTa: 'யாழ்ப்பாணத்து மிளகாய்த்தூள்',
        productNameEn: 'Jaffna Roasted Chili Powder',
        weight: '500g',
        quantity: 1,
        unitPrice: 740,
        totalPrice: 740,
      },
      {
        productId: 'p7',
        productNameTa: 'மரச்செக்கு நல்லெண்ணெய்',
        productNameEn: 'Cold Pressed Sesame Oil',
        weight: '500g',
        quantity: 1,
        unitPrice: 760,
        totalPrice: 760,
      },
    ],
    subtotal: 2620,
    deliveryFee: 200,
    grandTotal: 2820,
    paymentMethod: 'Bank Transfer',
    status: 'Delivered',
    deliveryFeedback: {
      speedRating: 5,
      serviceRating: 5,
      conditionRating: 5,
      overallRating: 5,
      comments: 'மிக விரைவான விநியோகம்! வேலனைக்கு பாதுகாப்பாக பேக் செய்து கொண்டு வந்தார்கள்.',
      submittedAt: '2026-07-25',
    },
  }
];

/**
 * Format and encode cart/checkout details into shareable WhatsApp link
 */
export function formatWhatsAppMessageText(
  customer: { name: string; phone: string; address: string; area: string; notes?: string },
  cartItems: { name: string; weight: string; qty: number; unitPrice: number; total: number }[],
  subtotal: number,
  deliveryFee: number,
  grandTotal: number,
  paymentMethod: string,
  discountAmount: number = 0,
  earnedPoints: number = 0
): string {
  const lineItems = cartItems
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.weight}) x ${item.qty} = Rs. ${item.total}`
    )
    .join('\n');

  return `🛍️ *TP VV MART - NEW ORDER* 🛍️
__________________________________

👤 *Customer Information:*
- Name: ${customer.name || 'Valued Customer'}
- Phone: ${customer.phone || 'N/A'}
- Area: *${customer.area}*
- Address: ${customer.address || 'Standard Delivery Location'}
${customer.notes ? `- Notes: ${customer.notes}\n` : ''}
🛒 *Ordered Items:*
${lineItems}

__________________________________
💰 *Payment Details:*
- Subtotal: Rs. ${subtotal.toLocaleString()}
${discountAmount > 0 ? `- Loyalty Discount: - Rs. ${discountAmount.toLocaleString()}\n` : ''}- Delivery Fee (${customer.area}): Rs. ${deliveryFee.toLocaleString()}
- *GRAND TOTAL: Rs. ${grandTotal.toLocaleString()}*
${earnedPoints > 0 ? `⭐ *Loyalty Points Earned:* +${earnedPoints} PTS\n` : ''}- Payment Mode: ${paymentMethod}

📍 *Store:* TP VV PRODUCTS
📱 *WhatsApp Helpline:* +94 77 431 6842

Please confirm my order delivery time! Thank you!`;
}

export function generateWhatsAppOrderUrl(
  customer: { name: string; phone: string; address: string; area: string; notes?: string },
  cartItems: { name: string; weight: string; qty: number; unitPrice: number; total: number }[],
  subtotal: number,
  deliveryFee: number,
  grandTotal: number,
  paymentMethod: string,
  discountAmount: number = 0,
  earnedPoints: number = 0
): string {
  const text = formatWhatsAppMessageText(
    customer,
    cartItems,
    subtotal,
    deliveryFee,
    grandTotal,
    paymentMethod,
    discountAmount,
    earnedPoints
  );
  return `https://wa.me/${WHATSAPP_CLEAN_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'p1',
    userName: 'Suthanan M.',
    rating: 5,
    comment: 'அரிசியின் தரம் மிக அருமை! யாழ்ப்பாணத்தில் விரைவாக வீடுக்கே விநியோகம் செய்தார்கள்.',
    date: '2026-07-28',
    verifiedPurchase: true,
  },
  {
    id: 'rev-2',
    productId: 'p1',
    userName: 'Kavitha R.',
    rating: 5,
    comment: 'Clean red rice, excellent quality and fast delivery to Velanai.',
    date: '2026-07-25',
    verifiedPurchase: true,
  },
  {
    id: 'rev-3',
    productId: 'p3',
    userName: 'Thirunavukkarasu S.',
    rating: 5,
    comment: 'நல்ல காரசாரமான யாழ்ப்பாண மிளகாய்த்தூள். மணமும் சுவையும் அருமை!',
    date: '2026-07-27',
    verifiedPurchase: true,
  },
  {
    id: 'rev-4',
    productId: 'p5',
    userName: 'Senthooran P.',
    rating: 5,
    comment: 'Super fresh dry fish! Cleaned and salty enough. Will order again.',
    date: '2026-07-20',
    verifiedPurchase: true,
  },
  {
    id: 'rev-5',
    productId: 'p7',
    userName: 'Ananthi K.',
    rating: 4,
    comment: 'தூய்மையான மரச்செக்கு நல்லெண்ணெய். வாசம் சிறப்பாக உள்ளது.',
    date: '2026-07-18',
    verifiedPurchase: true,
  }
];

export const INITIAL_LOYALTY_TRANSACTIONS: LoyaltyTransaction[] = [
  {
    id: 'tx-101',
    type: 'earned',
    points: 15,
    descriptionTa: 'ஆர்டர் #ORD-8821 இலிருந்து ஈட்டப்பட்ட புள்ளிகள்',
    descriptionEn: 'Points earned from Order #ORD-8821',
    date: '2026-07-28 14:30',
    orderId: 'ORD-8821',
  },
  {
    id: 'tx-102',
    type: 'redeemed',
    points: 10,
    descriptionTa: 'ஆர்டர் #ORD-8821 இல் ரூ.10,000 தள்ளுபடிக்காக பயன்படுத்தப்பட்டது',
    descriptionEn: 'Redeemed for Rs. 10,000 discount on Order #ORD-8821',
    date: '2026-07-28 14:30',
    orderId: 'ORD-8821',
  },
  {
    id: 'tx-103',
    type: 'earned',
    points: 10,
    descriptionTa: 'ஆர்டர் #ORD-8804 இலிருந்து ஈட்டப்பட்ட புள்ளிகள்',
    descriptionEn: 'Points earned from Order #ORD-8804',
    date: '2026-07-20 10:15',
    orderId: 'ORD-8804',
  },
  {
    id: 'tx-104',
    type: 'bonus',
    points: 20,
    descriptionTa: 'புதிய தீவுப் பயன்பாட்டாளர் வரவேற்பு போனஸ்',
    descriptionEn: 'New Island Member Welcome Bonus Points',
    date: '2026-07-01 09:00',
  },
];
