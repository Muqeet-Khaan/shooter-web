export type FitnessGoalSlug =
  | "muscle-gain"
  | "weight-gain"
  | "weight-loss"
  | "strength-performance"
  | "daily-protein"
  | "beginner-fitness";

export type CategorySlug =
  | "whey-protein"
  | "creatine"
  | "mass-gainers"
  | "plant-based-protein"
  | "meal-replacements"
  | "other-supplements";

export type PaymentMethod = "cod" | "bank_transfer" | "easypaisa" | "jazzcash";

export type OrderStatus =
  | "Order Placed"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  size: string;
  flavour: string;
  sku: string;
  pricePkr: number;
  discountPricePkr?: number | null;
  stock: number;
}

export interface NutritionFactRow {
  label: string;
  amount: string;
  dailyValueNote?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  categorySlug: CategorySlug;
  pricePkr: number;
  discountPricePkr?: number | null;
  stock: number;
  rating: number;
  reviewCount: number;
  popularityScore: number;
  isBestSeller: boolean;
  isFeatured: boolean;
  goals: FitnessGoalSlug[];
  images: string[];
  shortDescription: string;
  description: string;
  keyBenefits: string[];
  ingredients: string;
  nutritionSampleNote: string;
  nutritionFacts: NutritionFactRow[];
  servingSize: string;
  servingsCount: string;
  recommendedUsage: string;
  targetAudience: string[];
  variants: ProductVariant[];
  isDemoData: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  productName?: string;
  userId?: string | null;
  authorName: string;
  city?: string;
  rating: number;
  title: string;
  comment: string;
  isDemoReview: boolean;
  verifiedPurchase: boolean;
  status: "approved" | "pending" | "hidden";
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  variantId?: string | null;
  size?: string;
  flavour?: string;
  unitPricePkr: number;
  quantity: number;
  lineTotalPkr: number;
}

export interface OrderStatusEvent {
  status: OrderStatus;
  note: string;
  timestamp: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string | null;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  postalCode?: string;
  deliveryInstructions?: string;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  paymentStatus: "pending" | "awaiting_verification" | "cod_due";
  status: OrderStatus;
  subtotalPkr: number;
  shippingPkr: number;
  discountPkr: number;
  couponCode?: string | null;
  totalPkr: number;
  items: OrderItem[];
  statusHistory: OrderStatusEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface SavedAddress {
  id: string;
  userId: string;
  label: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  postalCode?: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: "customer" | "admin";
  passwordHash: string;
  wishlistProductIds: string[];
  createdAt: string;
}

export type PublicUser = Omit<UserProfile, "passwordHash">;

export interface Coupon {
  id: string;
  code: string;
  type: "percent" | "fixed";
  value: number;
  minOrderPkr: number;
  active: boolean;
  description: string;
  usageCount: number;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  image: string;
  tags: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
  disclaimer: string;
}

export interface PaymentAccountConfig {
  bankName: string;
  bankAccountTitle: string;
  bankAccountNumber: string;
  bankIban: string;
  easypaisaTitle: string;
  easypaisaNumber: string;
  jazzcashTitle: string;
  jazzcashNumber: string;
}

export interface SiteSettings {
  announcementText: string;
  heroHeadline: string;
  heroSubheadline: string;
  promoHeadline: string;
  promoSubheadline: string;
  whatsappNumber: string;
  supportEmail: string;
  supportPhone: string;
  warehouseCity: string;
  shippingFlatPkr: number;
  freeShippingThresholdPkr: number;
  lowStockThreshold: number;
  authenticityPlaceholderNote: string;
  paymentAccounts: PaymentAccountConfig;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
    youtube: string;
  };
}

export interface CartItem {
  key: string; // productId + variantId
  productId: string;
  slug: string;
  name: string;
  brand: string;
  image: string;
  variantId?: string;
  size: string;
  flavour: string;
  unitPricePkr: number;
  originalPricePkr?: number | null;
  quantity: number;
  maxStock: number;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}
