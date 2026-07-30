export type Language = 'ta' | 'en';

export type CategoryId = 
  | 'rice'
  | 'grocery'
  | 'spices'
  | 'dry_fish'
  | 'grains'
  | 'cooking_essentials'
  | 'snacks'
  | 'beverages'
  | 'household'
  | 'personal_care';

export interface Category {
  id: CategoryId;
  nameTa: string;
  nameEn: string;
  icon: string;
  colorBg: string;
  borderColor: string;
}

export type WeightOption = '250g' | '500g' | '1kg' | '5kg';

export interface ProductWeightPrice {
  weight: WeightOption;
  price: number;
  originalPrice?: number;
}

export interface Product {
  id: string;
  nameTa: string;
  nameEn: string;
  descriptionTa: string;
  descriptionEn: string;
  category: CategoryId;
  images: string[];
  weightPrices: ProductWeightPrice[];
  inStock: boolean;
  stockQty: number;
  discountPercent?: number;
  isBestSeller?: boolean;
  isTodayOffer?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  rating?: number;
  reviewsCount?: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase?: boolean;
}

export interface CartItem {
  product: Product;
  selectedWeight: WeightOption;
  unitPrice: number;
  quantity: number;
}

export type DeliveryArea = 
  | 'Jaffna'
  | 'Velanai'
  | 'Kayts'
  | 'Pungudutivu'
  | 'Mankumban'
  | 'Saravanai'
  | 'Puliyankoodal';

export interface DeliveryAreaInfo {
  name: DeliveryArea;
  fee: number;
  estimatedTime: string;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  area: DeliveryArea;
  notes?: string;
}

export interface DeliveryFeedback {
  speedRating: number;
  serviceRating: number;
  conditionRating: number;
  overallRating: number;
  comments?: string;
  submittedAt: string;
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  date: string;
  customer: OrderCustomer;
  items: {
    productId: string;
    productNameTa: string;
    productNameEn: string;
    weight: WeightOption;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }[];
  subtotal: number;
  deliveryFee: number;
  discountAmount?: number;
  pointsRedeemed?: number;
  pointsEarned?: number;
  grandTotal: number;
  paymentMethod: 'Cash on Delivery' | 'WhatsApp Direct' | 'Bank Transfer';
  status: OrderStatus;
  deliveryFeedback?: DeliveryFeedback;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  address: string;
  area: DeliveryArea;
  email?: string;
  isLoggedIn: boolean;
  loyaltyPoints?: number;
  weeklyBudget?: number;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productNameTa: string;
  productNameEn: string;
  weight: WeightOption;
  targetPrice: number;
  initialPrice: number;
  createdAt: string;
  triggered?: boolean;
}

export interface NotificationItem {
  id: string;
  titleTa: string;
  titleEn: string;
  messageTa: string;
  messageEn: string;
  time: string;
  read: boolean;
  type: 'offer' | 'order' | 'system';
}

export interface LoyaltyTransaction {
  id: string;
  type: 'earned' | 'redeemed' | 'bonus';
  points: number;
  descriptionTa: string;
  descriptionEn: string;
  date: string;
  orderId?: string;
}
