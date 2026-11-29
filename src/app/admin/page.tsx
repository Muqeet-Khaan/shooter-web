"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  Check,
  DollarSign,
  FolderKanban,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPkr, ORDER_STATUS_BADGE } from "@/lib/format";
import {
  Category,
  Coupon,
  Order,
  OrderStatus,
  Product,
  PublicUser,
  Review,
  SiteSettings,
} from "@/types";

interface AdminOverview {
  kpis: {
    totalSalesPkr: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
    pendingOrders: number;
    lowStockCount: number;
  };
  lowStockProducts: Product[];
  customers: PublicUser[];
  ordersByStatus: { status: string; count: number }[];
  revenueByCity: { city: string; totalPkr: number }[];
  newsletterCount: number;
}

const ALL_STATUSES: OrderStatus[] = [
  "Order Placed",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

export default function AdminDashboardPage() {
  const { user, refreshUser, refreshSettings, showToast } = useStore();

  // Admin Login Gate State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<
    "overview" | "products" | "orders" | "customers" | "settings"
  >("overview");

  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(false);

  // Add Product Form State
  const [pName, setPName] = useState("");
  const [pBrand, setPBrand] = useState("FitFuel Pakistan");
  const [pCategory, setPCategory] = useState("whey-protein");
  const [pPrice, setPPrice] = useState("9500");
  const [pDiscount, setPDiscount] = useState("");
  const [pStock, setPStock] = useState("20");
  const [pSize, setPSize] = useState("1 kg");
  const [pFlavour, setPFlavour] = useState("Rich Chocolate");
  const [pShortDesc, setPShortDesc] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pImage, setPImage] = useState("/images/prod-whey.jpg");
  const [uploadingImg, setUploadingImg] = useState(false);

  // Add Category State
  const [cName, setCName] = useState("");
  const [cSlug, setCSlug] = useState("");
  const [cDesc, setCDesc] = useState("");

  // Add Coupon State
  const [cpCode, setCpCode] = useState("");
  const [cpType, setCpType] = useState<"percent" | "fixed">("percent");
  const [cpValue, setCpValue] = useState("10");
  const [cpMin, setCpMin] = useState("3000");

  const loadAllAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [ovRes, prodRes, ordRes, coupRes, revRes, setRes] =
        await Promise.all([
          fetch("/api/admin/overview", { cache: "no-store" }),
          fetch("/api/products", { cache: "no-store" }),
          fetch("/api/orders", { cache: "no-store" }),
          fetch("/api/coupons", { cache: "no-store" }),
          fetch("/api/reviews?all=1", { cache: "no-store" }),
          fetch("/api/settings", { cache: "no-store" }),
        ]);

      if (ovRes.ok) setOverview(await ovRes.json());
      if (prodRes.ok) {
        const pd = await prodRes.json();
        setProducts(pd.products || []);
        setCategories(pd.categories || []);
      }
      if (ordRes.ok) {
        const od = await ordRes.json();
        setOrders(od.orders || []);
      }
      if (coupRes.ok) {
        const cd = await coupRes.json();
        setCoupons(cd.coupons || []);
      }
      if (revRes.ok) {
        const rd = await revRes.json();
        setReviews(rd.reviews || []);
      }
      if (setRes.ok) {
        const sd = await setRes.json();
        setSiteSettings(sd.settings || null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "admin") {
      loadAllAdminData();
    }
  }, [user, loadAllAdminData]);

  const handleAdminLogin = async (
    e: React.FormEvent,
    overrideEmail?: string,
    overridePass?: string
  ) => {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: overrideEmail || loginEmail,
          password: overridePass || loginPass,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Login failed", "error");
        return;
      }
      if (data.user?.role !== "admin") {
        showToast("This account does not have administrator privileges.", "error");
        return;
      }
      await refreshUser();
      showToast("Signed into Admin Dashboard.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Upload failed", "error");
        return;
      }
      setPImage(data.url);
      showToast("Product image uploaded.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: pName,
        brand: pBrand,
        categorySlug: pCategory,
        pricePkr: Number(pPrice),
        discountPricePkr: pDiscount ? Number(pDiscount) : null,
        stock: Number(pStock),
        sizeLabel: pSize,
        flavourLabel: pFlavour,
        shortDescription: pShortDesc,
        description: pDesc || pShortDesc,
        images: [pImage],
        isFeatured: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Failed to add product", "error");
      return;
    }
    setPName("");
    setPShortDesc("");
    setPDesc("");
    showToast("Product created!");
    loadAllAdminData();
  };

  const handleQuickPatchProduct = async (
    id: string,
    patch: Record<string, unknown>
  ) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      showToast("Product updated.");
      loadAllAdminData();
    } else {
      showToast("Update failed.", "error");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Product deleted.", "info");
      loadAllAdminData();
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: cName,
        slug: cSlug || cName,
        description: cDesc,
      }),
    });
    if (res.ok) {
      setCName("");
      setCSlug("");
      setCDesc("");
      showToast("Category added.");
      loadAllAdminData();
    }
  };

  const handleDeleteCategory = async (id: string) => {
    const res = await fetch(`/api/categories?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast("Category removed.", "info");
      loadAllAdminData();
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast(`Order marked as ${status}`);
      loadAllAdminData();
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: cpCode,
        type: cpType,
        value: Number(cpValue),
        minOrderPkr: Number(cpMin),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Could not create coupon", "error");
      return;
    }
    setCpCode("");
    showToast("Discount code created.");
    loadAllAdminData();
  };

  const handleToggleCoupon = async (id: string, active: boolean) => {
    await fetch("/api/coupons", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active }),
    });
    loadAllAdminData();
  };

  const handleDeleteCoupon = async (id: string) => {
    await fetch(`/api/coupons?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    loadAllAdminData();
  };

  const handleModerateReview = async (
    id: string,
    status: "approved" | "hidden"
  ) => {
    await fetch("/api/reviews", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    showToast(`Review ${status}.`);
    loadAllAdminData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteSettings) return;
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(siteSettings),
    });
    if (res.ok) {
      await refreshSettings();
      showToast("Store settings & banners saved.");
    } else {
      showToast("Failed to save settings.", "error");
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border border-[#262B28] bg-[#171B19] p-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B7F532]/15 text-[#B7F532]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-white">
            Admin Access Required
          </h1>
          <p className="mt-1 text-sm text-[#A5AAA6]">
            Only authorized FitFuel Pakistan administrators can access store
            operations, inventory, and order controls.
          </p>

          <form onSubmit={(e) => handleAdminLogin(e)} className="mt-6 space-y-4">
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Admin email"
              className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              type="password"
              required
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-[#B7F532] py-3 text-sm font-extrabold text-[#0B0D0C]"
            >
              {loggingIn ? "Signing In..." : "Sign In to Admin"}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-[#262B28] bg-[#0B0D0C] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#B7F532]">
              Demo Admin Credentials
            </p>
            <p className="mt-1 text-xs text-[#A5AAA6]">
              Email: <code className="text-white">admin@fitfuel.pk</code>
              <br />
              Password: <code className="text-white">Admin@FitFuel2026</code>
            </p>
            <button
              type="button"
              onClick={(e) =>
                handleAdminLogin(e, "admin@fitfuel.pk", "Admin@FitFuel2026")
              }
              className="mt-3 w-full rounded-lg border border-[#B7F532]/40 py-2 text-xs font-bold text-[#B7F532] hover:bg-[#B7F532]/10"
            >
              1-Click Demo Admin Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  const maxCityRevenue = Math.max(
    1,
    ...(overview?.revenueByCity.map((c) => c.totalPkr) || [1])
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#262B28] pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
            FitFuel Pakistan Control Center
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-white">
            Admin Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={loadAllAdminData}
          className="rounded-xl border border-[#262B28] bg-[#171B19] px-4 py-2 text-xs font-bold text-white hover:border-[#B7F532]"
        >
          {loading ? "Refreshing..." : "Refresh Data"}
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "overview" as const, label: "Overview & Analytics", icon: BarChart3 },
          { id: "products" as const, label: "Products & Categories", icon: Package },
          { id: "orders" as const, label: `Orders (${orders.length})`, icon: ShoppingCart },
          { id: "customers" as const, label: "Customers & Reviews", icon: Users },
          { id: "settings" as const, label: "Coupons, Shipping & Banners", icon: Settings },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                active
                  ? "border-[#B7F532] bg-[#B7F532] text-[#0B0D0C]"
                  : "border-[#262B28] bg-[#171B19] text-[#A5AAA6] hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {tab === "overview" && overview && (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[
              {
                label: "Total Sales",
                value: formatPkr(overview.kpis.totalSalesPkr),
                icon: DollarSign,
              },
              {
                label: "Total Orders",
                value: String(overview.kpis.totalOrders),
                icon: ShoppingCart,
              },
              {
                label: "Customers",
                value: String(overview.kpis.totalCustomers),
                icon: Users,
              },
              {
                label: "Products",
                value: String(overview.kpis.totalProducts),
                icon: Package,
              },
              {
                label: "Pending Orders",
                value: String(overview.kpis.pendingOrders),
                icon: FolderKanban,
              },
              {
                label: "Low Stock",
                value: String(overview.kpis.lowStockCount),
                icon: AlertTriangle,
                alert: overview.kpis.lowStockCount > 0,
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className={`rounded-2xl border p-5 ${
                    kpi.alert
                      ? "border-amber-500/40 bg-amber-950/20"
                      : "border-[#262B28] bg-[#171B19]"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      kpi.alert ? "text-amber-300" : "text-[#B7F532]"
                    }`}
                  />
                  <p className="mt-3 text-xs text-[#A5AAA6]">{kpi.label}</p>
                  <p className="mt-1 font-display text-xl font-extrabold text-white">
                    {kpi.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Revenue by City Chart */}
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-6">
              <h2 className="font-display text-lg font-bold text-white">
                Sales by City (PKR)
              </h2>
              <div className="mt-5 space-y-3.5">
                {overview.revenueByCity.map((row) => (
                  <div key={row.city}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-white">
                        {row.city}
                      </span>
                      <span className="font-bold text-[#B7F532]">
                        {formatPkr(row.totalPkr)}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0B0D0C]">
                      <div
                        className="h-full rounded-full bg-[#B7F532]"
                        style={{
                          width: `${Math.max(
                            8,
                            Math.round((row.totalPkr / maxCityRevenue) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Orders by Status + Low Stock Alert */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Orders by Status
                </h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {overview.ordersByStatus.map((s) => (
                    <div
                      key={s.status}
                      className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-4 py-2.5 text-xs"
                    >
                      <span className="text-[#A5AAA6]">{s.status}: </span>
                      <strong className="text-white">{s.count}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-500/30 bg-[#171B19] p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <AlertTriangle className="h-5 w-5 text-amber-300" />
                  Low Stock Alerts
                </h2>
                {overview.lowStockProducts.length === 0 ? (
                  <p className="mt-2 text-xs text-[#A5AAA6]">
                    All products are above low-stock threshold.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2.5">
                    {overview.lowStockProducts.map((lp) => (
                      <div
                        key={lp.id}
                        className="flex items-center justify-between rounded-xl border border-[#262B28] bg-[#0B0D0C] px-4 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-bold text-white">{lp.name}</p>
                          <p className="text-amber-300">
                            Only {lp.stock} unit(s) left
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickPatchProduct(lp.id, { stock: lp.stock + 20 })
                          }
                          className="rounded-lg bg-[#B7F532] px-3 py-1.5 font-extrabold text-[#0B0D0C]"
                        >
                          +20 Stock
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS & CATEGORIES TAB */}
      {tab === "products" && (
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Add Product Form */}
            <form
              onSubmit={handleCreateProduct}
              className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-5"
            >
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Plus className="h-5 w-5 text-[#B7F532]" /> Add New Product
              </h2>

              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  placeholder="Product Name"
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={pBrand}
                    onChange={(e) => setPBrand(e.target.value)}
                    placeholder="Brand"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                  />
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    placeholder="Price PKR"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-sm text-white"
                  />
                  <input
                    type="number"
                    value={pDiscount}
                    onChange={(e) => setPDiscount(e.target.value)}
                    placeholder="Sale PKR"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-sm text-white"
                  />
                  <input
                    type="number"
                    required
                    value={pStock}
                    onChange={(e) => setPStock(e.target.value)}
                    placeholder="Stock"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-sm text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={pSize}
                    onChange={(e) => setPSize(e.target.value)}
                    placeholder="Size (e.g. 2 kg)"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2 text-sm text-white"
                  />
                  <input
                    type="text"
                    value={pFlavour}
                    onChange={(e) => setPFlavour(e.target.value)}
                    placeholder="Flavour"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2 text-sm text-white"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={pShortDesc}
                  onChange={(e) => setPShortDesc(e.target.value)}
                  placeholder="Short description"
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2 text-sm text-white"
                />

                <textarea
                  rows={2}
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  placeholder="Detailed description"
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2 text-sm text-white"
                />

                <div className="rounded-xl border border-[#262B28] bg-[#0B0D0C] p-3">
                  <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                    Product Image (Upload or Select Preset)
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      value={pImage}
                      onChange={(e) => setPImage(e.target.value)}
                      className="flex-1 rounded-lg border border-[#262B28] bg-[#171B19] px-2.5 py-1.5 text-xs text-white"
                    >
                      <option value="/images/prod-whey.jpg">Whey Studio</option>
                      <option value="/images/prod-creatine.jpg">Creatine Studio</option>
                      <option value="/images/prod-mass-gainer.jpg">Mass Gainer Studio</option>
                      <option value="/images/prod-plant-protein.jpg">Plant Protein Studio</option>
                      <option value="/images/prod-meal-replacement.jpg">Meal Replacement Studio</option>
                      <option value="/images/prod-preworkout.jpg">Pre-Workout Studio</option>
                    </select>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#B7F532]/40 px-3 py-1.5 text-xs font-bold text-[#B7F532]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingImg ? "..." : "Upload"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadImage}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#B7F532] py-3 text-sm font-extrabold text-[#0B0D0C]"
                >
                  Create Product
                </button>
              </div>
            </form>

            {/* Product Catalog Table + Categories */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Inventory & Pricing ({products.length})
                </h2>
                <div className="mt-4 space-y-3">
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] p-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-sm font-bold text-white">
                            {p.name}
                          </p>
                          <p className="text-xs text-[#A5AAA6]">
                            {formatPkr(p.discountPricePkr || p.pricePkr)} •
                            Stock:{" "}
                            <strong
                              className={
                                p.stock <= 8 ? "text-amber-300" : "text-white"
                              }
                            >
                              {p.stock}
                            </strong>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickPatchProduct(p.id, {
                              stock: p.stock + 10,
                            })
                          }
                          className="rounded-lg border border-[#262B28] bg-[#171B19] px-2.5 py-1 text-xs font-semibold text-white hover:border-[#B7F532]"
                        >
                          +10 Stock
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickPatchProduct(p.id, {
                              isBestSeller: !p.isBestSeller,
                            })
                          }
                          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                            p.isBestSeller
                              ? "border-[#B7F532] bg-[#B7F532]/15 text-[#B7F532]"
                              : "border-[#262B28] text-[#A5AAA6]"
                          }`}
                        >
                          Best Seller
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="rounded-lg p-1.5 text-[#A5AAA6] hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories Manager */}
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Categories ({categories.length})
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-1.5 text-xs text-white"
                    >
                      <span>{cat.name}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="text-[#A5AAA6] hover:text-red-400"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleCreateCategory}
                  className="mt-4 grid gap-2 sm:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    placeholder="Category Name"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={cSlug}
                    onChange={(e) => setCSlug(e.target.value)}
                    placeholder="slug (optional)"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    required
                    value={cDesc}
                    onChange={(e) => setCDesc(e.target.value)}
                    placeholder="Short description"
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#B7F532] px-3 py-2 text-xs font-extrabold text-[#0B0D0C]"
                  >
                    Add Category
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {tab === "orders" && (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="rounded-2xl border border-[#262B28] bg-[#171B19] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-extrabold text-white">
                      {ord.orderNumber}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${ORDER_STATUS_BADGE[ord.status]}`}
                    >
                      {ord.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#A5AAA6]">
                    {ord.fullName} • {ord.phone} • {ord.city} ({ord.address})
                  </p>
                  <p className="mt-1 text-xs text-white">
                    Payment:{" "}
                    <strong className="uppercase text-[#B7F532]">
                      {ord.paymentMethod.replace("_", " ")}
                    </strong>{" "}
                    {ord.paymentReference ? `(Ref: ${ord.paymentReference})` : ""}{" "}
                    • Total:{" "}
                    <strong className="text-[#B7F532]">
                      {formatPkr(ord.totalPkr)}
                    </strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-xs text-[#A5AAA6]">Update Status:</label>
                  <select
                    value={ord.status}
                    onChange={(e) =>
                      handleUpdateOrderStatus(
                        ord.id,
                        e.target.value as OrderStatus
                      )
                    }
                    className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs font-bold text-white focus:border-[#B7F532] focus:outline-none"
                  >
                    {ALL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-[#262B28] pt-3 text-xs text-[#A5AAA6]">
                {ord.items.map((it) => (
                  <span
                    key={it.id}
                    className="rounded-lg border border-[#262B28] bg-[#0B0D0C] px-2.5 py-1"
                  >
                    {it.quantity}x {it.productName} ({it.size})
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CUSTOMERS & REVIEWS TAB */}
      {tab === "customers" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-white">
              Registered Customers ({overview?.customers.length || 0})
            </h2>
            <div className="mt-4 space-y-3">
              {overview?.customers.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-[#262B28] bg-[#0B0D0C] p-3.5 text-xs"
                >
                  <p className="font-bold text-white">{c.fullName}</p>
                  <p className="text-[#A5AAA6]">{c.email}</p>
                  <p className="mt-1 text-[#B7F532]">{c.phone}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-white">
              Review Moderation ({reviews.length})
            </h2>
            <div className="mt-4 space-y-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[#262B28] bg-[#0B0D0C] p-4 text-xs"
                >
                  <div className="max-w-md">
                    <p className="font-bold text-white">
                      {rev.title} ({rev.rating}★)
                    </p>
                    <p className="mt-1 text-[#A5AAA6]">{rev.comment}</p>
                    <p className="mt-1 text-[#A5AAA6]/70">
                      {rev.authorName} • {rev.productName || rev.productId} •{" "}
                      Status: <strong className="text-white">{rev.status}</strong>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleModerateReview(rev.id, "approved")}
                      className="rounded-lg border border-emerald-700/50 bg-emerald-950/40 px-2.5 py-1 text-emerald-300"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleModerateReview(rev.id, "hidden")}
                      className="rounded-lg border border-red-800/50 bg-red-950/40 px-2.5 py-1 text-red-300"
                    >
                      Hide
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COUPONS, SHIPPING, PAYMENT ACCOUNTS & BANNERS TAB */}
      {tab === "settings" && siteSettings && (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Coupons */}
          <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Tag className="h-5 w-5 text-[#B7F532]" />
              Discount Codes
            </h2>
            <form onSubmit={handleCreateCoupon} className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={cpCode}
                onChange={(e) => setCpCode(e.target.value)}
                placeholder="Code (e.g. RAMADAN15)"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2 text-sm uppercase text-white"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={cpType}
                  onChange={(e) =>
                    setCpType(e.target.value as "percent" | "fixed")
                  }
                  className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-2.5 py-2 text-xs text-white"
                >
                  <option value="percent">% Off</option>
                  <option value="fixed">PKR Off</option>
                </select>
                <input
                  type="number"
                  required
                  value={cpValue}
                  onChange={(e) => setCpValue(e.target.value)}
                  placeholder="Value"
                  className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-2.5 py-2 text-xs text-white"
                />
                <input
                  type="number"
                  required
                  value={cpMin}
                  onChange={(e) => setCpMin(e.target.value)}
                  placeholder="Min PKR"
                  className="rounded-xl border border-[#262B28] bg-[#0B0D0C] px-2.5 py-2 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#B7F532] py-2.5 text-xs font-extrabold text-[#0B0D0C]"
              >
                Create Discount Code
              </button>
            </form>

            <div className="mt-5 space-y-2.5">
              {coupons.map((cp) => (
                <div
                  key={cp.id}
                  className="flex items-center justify-between rounded-xl border border-[#262B28] bg-[#0B0D0C] p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-white">{cp.code}</p>
                    <p className="text-[#A5AAA6]">{cp.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleCoupon(cp.id, !cp.active)}
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        cp.active
                          ? "bg-[#B7F532]/15 text-[#B7F532]"
                          : "bg-zinc-800 text-zinc-400"
                      }`}
                    >
                      {cp.active ? "Active" : "Paused"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCoupon(cp.id)}
                      className="text-[#A5AAA6] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Store Configuration Form */}
          <form
            onSubmit={handleSaveSettings}
            className="space-y-5 rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-7"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Shipping, Payment Accounts, Banners & Contact
            </h2>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  Flat Shipping (PKR)
                </label>
                <input
                  type="number"
                  value={siteSettings.shippingFlatPkr}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      shippingFlatPkr: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  Free Shipping Above (PKR)
                </label>
                <input
                  type="number"
                  value={siteSettings.freeShippingThresholdPkr}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      freeShippingThresholdPkr: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  value={siteSettings.whatsappNumber}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      whatsappNumber: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  Announcement Bar Text
                </label>
                <input
                  type="text"
                  value={siteSettings.announcementText}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      announcementText: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  Support Email
                </label>
                <input
                  type="email"
                  value={siteSettings.supportEmail}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      supportEmail: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={siteSettings.heroHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      heroHeadline: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[#A5AAA6]">
                  Promo Banner Headline
                </label>
                <input
                  type="text"
                  value={siteSettings.promoHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      promoHeadline: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            {/* Payment Account Details */}
            <div className="rounded-xl border border-[#262B28] bg-[#0B0D0C] p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#B7F532]">
                Payment Account Configuration
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={siteSettings.paymentAccounts.bankName}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      paymentAccounts: {
                        ...siteSettings.paymentAccounts,
                        bankName: e.target.value,
                      },
                    })
                  }
                  placeholder="Bank Name"
                  className="rounded-lg border border-[#262B28] bg-[#171B19] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={siteSettings.paymentAccounts.bankIban}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      paymentAccounts: {
                        ...siteSettings.paymentAccounts,
                        bankIban: e.target.value,
                      },
                    })
                  }
                  placeholder="Bank IBAN"
                  className="rounded-lg border border-[#262B28] bg-[#171B19] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={siteSettings.paymentAccounts.easypaisaNumber}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      paymentAccounts: {
                        ...siteSettings.paymentAccounts,
                        easypaisaNumber: e.target.value,
                      },
                    })
                  }
                  placeholder="Easypaisa Number"
                  className="rounded-lg border border-[#262B28] bg-[#171B19] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={siteSettings.paymentAccounts.jazzcashNumber}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      paymentAccounts: {
                        ...siteSettings.paymentAccounts,
                        jazzcashNumber: e.target.value,
                      },
                    })
                  }
                  placeholder="JazzCash Number"
                  className="rounded-lg border border-[#262B28] bg-[#171B19] px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-xs font-extrabold uppercase text-[#0B0D0C]"
            >
              <Check className="h-4 w-4" /> Save Configuration
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
