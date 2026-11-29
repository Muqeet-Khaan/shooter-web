import fs from "fs/promises";
import path from "path";
import {
  BlogArticle,
  Category,
  Coupon,
  NewsletterSubscriber,
  Order,
  Product,
  Review,
  SavedAddress,
  SiteSettings,
  UserProfile,
} from "@/types";
import {
  createSeedUsers,
  SEED_ADDRESSES,
  SEED_BLOG_ARTICLES,
  SEED_CATEGORIES,
  SEED_COUPONS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_REVIEWS,
  SEED_SETTINGS,
} from "@/data/seed";

export interface DemoDatabase {
  categories: Category[];
  products: Product[];
  reviews: Review[];
  coupons: Coupon[];
  orders: Order[];
  users: UserProfile[];
  addresses: SavedAddress[];
  blogArticles: BlogArticle[];
  newsletter: NewsletterSubscriber[];
  settings: SiteSettings;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "demo-db.json");

let writeQueue: Promise<unknown> = Promise.resolve();

function createInitialDb(): DemoDatabase {
  return {
    categories: structuredClone(SEED_CATEGORIES),
    products: structuredClone(SEED_PRODUCTS),
    reviews: structuredClone(SEED_REVIEWS),
    coupons: structuredClone(SEED_COUPONS),
    orders: structuredClone(SEED_ORDERS),
    users: createSeedUsers(),
    addresses: structuredClone(SEED_ADDRESSES),
    blogArticles: structuredClone(SEED_BLOG_ARTICLES),
    newsletter: [],
    settings: structuredClone(SEED_SETTINGS),
  };
}

async function ensureDbFile(): Promise<DemoDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DemoDatabase>;
    const fallback = createInitialDb();
    return {
      categories: parsed.categories ?? fallback.categories,
      products: parsed.products ?? fallback.products,
      reviews: parsed.reviews ?? fallback.reviews,
      coupons: parsed.coupons ?? fallback.coupons,
      orders: parsed.orders ?? fallback.orders,
      users: parsed.users ?? fallback.users,
      addresses: parsed.addresses ?? fallback.addresses,
      blogArticles: parsed.blogArticles ?? fallback.blogArticles,
      newsletter: parsed.newsletter ?? fallback.newsletter,
      settings: parsed.settings
        ? {
            ...fallback.settings,
            ...parsed.settings,
            paymentAccounts: {
              ...fallback.settings.paymentAccounts,
              ...parsed.settings.paymentAccounts,
            },
            socialLinks: {
              ...fallback.settings.socialLinks,
              ...parsed.settings.socialLinks,
            },
          }
        : fallback.settings,
    };
  } catch {
    const initial = createInitialDb();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

export async function readDb(): Promise<DemoDatabase> {
  return ensureDbFile();
}

export async function mutateDb<T>(
  mutator: (db: DemoDatabase) => Promise<T> | T
): Promise<T> {
  const run = writeQueue.then(async () => {
    const db = await ensureDbFile();
    const result = await mutator(db);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
    return result;
  });
  writeQueue = run.catch(() => undefined);
  return run;
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export function generateOrderNumber(): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `FF-PK-${rand}`;
}
