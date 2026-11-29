import { FitnessGoalSlug, OrderStatus } from "@/types";

export function formatPkr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `PKR ${safe.toLocaleString("en-PK")}`;
}

export function getDiscountPercent(
  pricePkr: number,
  discountPricePkr?: number | null
): number {
  if (!discountPricePkr || discountPricePkr >= pricePkr || pricePkr <= 0) {
    return 0;
  }
  return Math.round(((pricePkr - discountPricePkr) / pricePkr) * 100);
}

export function getEffectivePrice(
  pricePkr: number,
  discountPricePkr?: number | null
): number {
  if (discountPricePkr && discountPricePkr > 0 && discountPricePkr < pricePkr) {
    return discountPricePkr;
  }
  return pricePkr;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleaned = phoneDigits.replace(/[^\d]/g, "");
  const normalized = cleaned.startsWith("0")
    ? `92${cleaned.slice(1)}`
    : cleaned.startsWith("92")
      ? cleaned
      : `92${cleaned}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export const PAKISTAN_CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Hyderabad",
  "Abbottabad",
  "Bahawalpur",
  "Sargodha",
  "Sukkur",
  "Mardan",
  "Other City in Pakistan",
] as const;

export const FITNESS_GOALS: {
  slug: FitnessGoalSlug;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
}[] = [
  {
    slug: "muscle-gain",
    title: "Muscle Gain",
    subtitle: "Lean protein & recovery support",
    badge: "HYPERTROPHY",
    description:
      "Fast-absorbing whey protein and recovery essentials tailored for progressive strength training.",
  },
  {
    slug: "weight-gain",
    title: "Weight Gain",
    subtitle: "Calorie-dense clean nutrition",
    badge: "SURPLUS",
    description:
      "Balanced carbohydrates and quality protein blends for hardgainers aiming for steady weight gain.",
  },
  {
    slug: "weight-loss",
    title: "Weight Loss",
    subtitle: "High-satiety, lower-calorie fuel",
    badge: "LEAN CUT",
    description:
      "Clean isolate proteins and controlled-calorie meal replacements to help protect lean mass in a deficit.",
  },
  {
    slug: "strength-performance",
    title: "Strength & Performance",
    subtitle: "Power output & training focus",
    badge: "PERFORMANCE",
    description:
      "Pure creatine monohydrate and pre-training formulations designed for consistent gym performance.",
  },
  {
    slug: "daily-protein",
    title: "Daily Protein",
    subtitle: "Convenient everyday intake",
    badge: "EVERYDAY",
    description:
      "Easy-mixing whey and plant-based proteins to bridge daily nutrition gaps on busy schedules.",
  },
  {
    slug: "beginner-fitness",
    title: "Beginner Fitness",
    subtitle: "Simple, trusted essentials",
    badge: "START HERE",
    description:
      "Straightforward foundational supplements with clear serving guidance for your first 90 days.",
  },
];

export const ORDER_STATUS_SEQUENCE: OrderStatus[] = [
  "Order Placed",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

export const ORDER_STATUS_BADGE: Record<OrderStatus, string> = {
  "Order Placed": "bg-zinc-800 text-zinc-200 border-zinc-700",
  Confirmed: "bg-sky-950/70 text-sky-300 border-sky-800/60",
  Processing: "bg-amber-950/70 text-amber-300 border-amber-800/60",
  Shipped: "bg-indigo-950/70 text-indigo-300 border-indigo-800/60",
  "Out for Delivery": "bg-lime-950/70 text-[#B7F532] border-[#B7F532]/40",
  Delivered: "bg-emerald-950/80 text-emerald-300 border-emerald-700/60",
  Cancelled: "bg-red-950/80 text-red-300 border-red-800/60",
};
