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

/* ------------------------------------------------------------------ */
/*  Environment detection                                              */
/* ------------------------------------------------------------------ */

/**
 * Returns true when running in a serverless / read-only filesystem
 * environment (Netlify Functions, Vercel Lambdas, etc.).
 */
function isServerless(): boolean {
  return !!(
    process.env.NETLIFY === "true" ||
    process.env.VERCEL === "1" ||
    process.env.AWS_LAMBDA_FUNCTION_NAME
  );
}

/* ------------------------------------------------------------------ */
/*  In-memory store (used in serverless)                               */
/* ------------------------------------------------------------------ */

let inMemoryDb: DemoDatabase | null = null;

/* ------------------------------------------------------------------ */
/*  File-system store (used locally)                                   */
/* ------------------------------------------------------------------ */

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

/**
 * Read from / initialise the in-memory database.
 * Used when the filesystem is read-only (serverless).
 */
function getInMemoryDb(): DemoDatabase {
  if (!inMemoryDb) {
    inMemoryDb = createInitialDb();
  }
  return inMemoryDb;
}

/**
 * Read from / initialise the file-system database.
 * Used in local development where we can persist to disk.
 */
async function ensureDbFile(): Promise<DemoDatabase> {
  // Dynamic import so the module can still be loaded in edge/serverless
  // runtimes that don't provide Node's `fs` module at the top-level.
  const fs = await import("fs/promises");
  const path = await import("path");

  const DATA_DIR = path.join(process.cwd(), "data");
  const DB_FILE = path.join(DATA_DIR, "demo-db.json");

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
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    } catch {
      // Filesystem write failed — that's fine, we just return initial data
    }
    return initial;
  }
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */

export async function readDb(): Promise<DemoDatabase> {
  if (isServerless()) {
    return getInMemoryDb();
  }
  return ensureDbFile();
}

export async function mutateDb<T>(
  mutator: (db: DemoDatabase) => Promise<T> | T
): Promise<T> {
  if (isServerless()) {
    // In serverless, mutations happen in-memory only.
    // Data resets on cold start — acceptable for demo mode.
    const db = getInMemoryDb();
    return mutator(db);
  }

  // Local dev — persist to disk with a serialised write queue.
  const run = writeQueue.then(async () => {
    const fs = await import("fs/promises");
    const path = await import("path");

    const DATA_DIR = path.join(process.cwd(), "data");
    const DB_FILE = path.join(DATA_DIR, "demo-db.json");

    const db = await ensureDbFile();
    const result = await mutator(db);
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
    } catch {
      // Silently skip if write fails
    }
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
