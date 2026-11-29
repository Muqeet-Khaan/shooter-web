"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, Product, ProductVariant, PublicUser, SiteSettings } from "@/types";
import { SEED_SETTINGS } from "@/data/seed";
import { getEffectivePrice } from "@/lib/format";

interface ToastMessage {
  id: string;
  text: string;
  type?: "success" | "error" | "info";
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  removeFromCart: (key: string) => void;
  updateCartQty: (key: string, quantity: number) => void;
  clearCart: () => void;
  appliedCoupon: { code: string; discountPkr: number; description: string } | null;
  setAppliedCoupon: (
    c: { code: string; discountPkr: number; description: string } | null
  ) => void;
  wishlistIds: string[];
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  user: PublicUser | null;
  refreshUser: () => Promise<void>;
  settings: SiteSettings;
  refreshSettings: () => Promise<void>;
  isDemoMode: boolean;
  showToast: (text: string, type?: "success" | "error" | "info") => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "fitfuel_pk_cart_v1";
const WISHLIST_STORAGE_KEY = "fitfuel_pk_wishlist_v1";
const COUPON_STORAGE_KEY = "fitfuel_pk_coupon_v1";

export function StoreProvider({
  children,
  initialSettings,
  isDemoMode,
}: {
  children: React.ReactNode;
  initialSettings?: SiteSettings;
  isDemoMode: boolean;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [appliedCoupon, setAppliedCouponState] = useState<{
    code: string;
    discountPkr: number;
    description: string;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [settings, setSettings] = useState<SiteSettings>(
    initialSettings || SEED_SETTINGS
  );
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (text: string, type: "success" | "error" | "info" = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, text, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  // Hydrate persisted cart, wishlist, coupon from localStorage
  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(CART_STORAGE_KEY);
      if (rawCart) setCart(JSON.parse(rawCart));
      const rawWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (rawWishlist) setWishlistIds(JSON.parse(rawWishlist));
      const rawCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (rawCoupon) setAppliedCouponState(JSON.parse(rawCoupon));
    } catch {
      // ignore storage parse error
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds, hydrated]);

  const setAppliedCoupon = useCallback(
    (c: { code: string; discountPkr: number; description: string } | null) => {
      setAppliedCouponState(c);
      try {
        if (c) localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(c));
        else localStorage.removeItem(COUPON_STORAGE_KEY);
      } catch {
        // ignore
      }
    },
    []
  );

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setUser(data.user || null);
      if (data.user?.wishlistProductIds?.length) {
        setWishlistIds((prev) =>
          Array.from(new Set([...prev, ...data.user.wishlistProductIds]))
        );
      }
    } catch {
      // ignore
    }
  }, []);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const addToCart = useCallback(
    (
      product: Product,
      variant?: ProductVariant,
      quantity = 1,
      openDrawer = true
    ) => {
      const chosenVariant = variant || product.variants[0];
      const maxStock = chosenVariant ? chosenVariant.stock : product.stock;
      if (maxStock <= 0) {
        showToast("This item is currently out of stock.", "error");
        return;
      }

      const key = `${product.id}__${chosenVariant?.id || "default"}`;
      const unitPrice = chosenVariant
        ? getEffectivePrice(chosenVariant.pricePkr, chosenVariant.discountPricePkr)
        : getEffectivePrice(product.pricePkr, product.discountPricePkr);
      const originalPrice = chosenVariant
        ? chosenVariant.pricePkr
        : product.pricePkr;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          const nextQty = Math.min(maxStock, existing.quantity + quantity);
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: nextQty, unitPricePkr: unitPrice } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            brand: product.brand,
            image: product.images[0] || "/images/prod-whey.jpg",
            variantId: chosenVariant?.id,
            size: chosenVariant?.size || "Standard",
            flavour: chosenVariant?.flavour || "Classic",
            unitPricePkr: unitPrice,
            originalPricePkr: originalPrice > unitPrice ? originalPrice : null,
            quantity: Math.min(maxStock, Math.max(1, quantity)),
            maxStock,
          },
        ];
      });

      showToast(`Added ${product.name} to cart`);
      if (openDrawer) setIsCartOpen(true);
    },
    [showToast]
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateCartQty = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(item.maxStock, quantity) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, [setAppliedCoupon]);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];

        if (user) {
          fetch("/api/auth/me", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "sync_wishlist", productIds: next }),
          }).catch(() => undefined);
        }

        showToast(
          exists
            ? `Removed ${productName || "item"} from wishlist`
            : `Saved ${productName || "item"} to wishlist`,
          "info"
        );
        return next;
      });
    },
    [showToast, user]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPricePkr * item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateCartQty,
    clearCart,
    appliedCoupon,
    setAppliedCoupon,
    wishlistIds,
    toggleWishlist,
    isWishlisted,
    user,
    refreshUser,
    settings,
    refreshSettings,
    isDemoMode,
    showToast,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-24 right-4 z-50 flex flex-col gap-2 sm:bottom-6 sm:right-20"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl border px-4 py-2.5 text-sm font-medium shadow-2xl backdrop-blur-md transition-all ${
              t.type === "error"
                ? "border-red-500/40 bg-red-950/90 text-red-100"
                : t.type === "info"
                  ? "border-[#2F3632] bg-[#171B19]/95 text-white"
                  : "border-[#B7F532]/50 bg-[#171B19]/95 text-[#B7F532]"
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
