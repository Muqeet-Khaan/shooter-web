"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  User,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPkr, ORDER_STATUS_BADGE, PAKISTAN_CITIES } from "@/lib/format";
import { Order, Product, SavedAddress } from "@/types";

export default function AccountPage() {
  const { user, refreshUser, wishlistIds, showToast } = useStore();

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<
    "orders" | "addresses" | "wishlist" | "settings"
  >("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Profile edit state
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // New address state
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrFullName, setAddrFullName] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrCity, setAddrCity] = useState("Lahore");
  const [addrLine, setAddrLine] = useState("");
  const [addrPostal, setAddrPostal] = useState("");

  const loadAccountData = useCallback(async () => {
    try {
      const [meRes, prodRes] = await Promise.all([
        fetch("/api/auth/me", { cache: "no-store" }),
        fetch("/api/products", { cache: "no-store" }),
      ]);
      const meData = await meRes.json();
      const prodData = await prodRes.json();

      setOrders(meData.orders || []);
      setAddresses(meData.addresses || []);
      if (meData.user) {
        setEditName(meData.user.fullName || "");
        setEditPhone(meData.user.phone || "");
        setAddrFullName(meData.user.fullName || "");
        setAddrPhone(meData.user.phone || "");
      }
      if (prodData.products) {
        setWishlistProducts(
          prodData.products.filter((p: Product) => wishlistIds.includes(p.id))
        );
      }
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (user) {
      loadAccountData();
    }
  }, [user, loadAccountData]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    try {
      const endpoint =
        authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        authMode === "login"
          ? { email, password }
          : { fullName, email, phone, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Authentication failed", "error");
        return;
      }
      await refreshUser();
      showToast(
        authMode === "login"
          ? `Welcome back, ${data.user.fullName}`
          : "Account created successfully!"
      );
    } catch {
      showToast("Unable to authenticate.", "error");
    } finally {
      setAuthLoading(false);
    }
  };

  const quickDemoLogin = async (demoEmail: string, demoPass: string) => {
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, password: demoPass }),
      });
      if (res.ok) {
        await refreshUser();
        showToast("Signed into demo account.");
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshUser();
    setOrders([]);
    setAddresses([]);
    showToast("Signed out.", "info");
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_profile",
        fullName: editName,
        phone: editPhone,
      }),
    });
    if (res.ok) {
      await refreshUser();
      showToast("Profile updated.");
    } else {
      showToast("Could not update profile.", "error");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "change_password",
        newPassword,
      }),
    });
    if (res.ok) {
      setNewPassword("");
      showToast("Password updated securely.");
    } else {
      const d = await res.json();
      showToast(d.error || "Failed to update password.", "error");
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add_address",
        label: addrLabel,
        fullName: addrFullName,
        phone: addrPhone,
        city: addrCity,
        address: addrLine,
        postalCode: addrPostal,
      }),
    });
    if (res.ok) {
      const d = await res.json();
      setAddresses(d.addresses || []);
      setAddrLine("");
      setAddrPostal("");
      showToast("Address saved.");
    } else {
      showToast("Please fill in complete address details.", "error");
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_address", addressId }),
    });
    if (res.ok) {
      const d = await res.json();
      setAddresses(d.addresses || []);
      showToast("Address removed.", "info");
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-[#262B28] bg-[#171B19] p-7 sm:p-9">
          <div className="mb-6 flex rounded-xl border border-[#262B28] bg-[#0B0D0C] p-1">
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
                authMode === "login"
                  ? "bg-[#B7F532] text-[#0B0D0C]"
                  : "text-[#A5AAA6] hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("register")}
              className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${
                authMode === "register"
                  ? "bg-[#B7F532] text-[#0B0D0C]"
                  : "text-[#A5AAA6] hover:text-white"
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="font-display text-2xl font-extrabold text-white">
            {authMode === "login"
              ? "Welcome Back to FitFuel"
              : "Join FitFuel Pakistan"}
          </h1>
          <p className="mt-1 text-sm text-[#A5AAA6]">
            Access your orders, saved Pakistan delivery addresses, and wishlist.
          </p>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            {authMode === "register" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#A5AAA6]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ali Hassan"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#A5AAA6]">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A5AAA6]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#A5AAA6]">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-[#B7F532] py-3.5 font-display text-sm font-extrabold uppercase text-[#0B0D0C] transition hover:bg-[#c8f95b] disabled:opacity-60"
            >
              {authLoading
                ? "Please wait..."
                : authMode === "login"
                  ? "Sign In"
                  : "Create Account"}
            </button>
          </form>

          {/* Demo Accounts Helper */}
          <div className="mt-7 rounded-2xl border border-[#262B28] bg-[#0B0D0C] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B7F532]">
              Demo Testing Accounts
            </p>
            <p className="mt-1 text-xs text-[#A5AAA6]">
              Quickly test Customer Dashboard or Admin Dashboard features:
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  quickDemoLogin("ali.hassan@example.pk", "Customer@FitFuel2026")
                }
                className="rounded-xl border border-[#262B28] bg-[#171B19] px-3 py-2 text-left text-xs text-white hover:border-[#B7F532]"
              >
                <span className="block font-bold">Demo Customer</span>
                <span className="text-[11px] text-[#A5AAA6]">
                  ali.hassan@example.pk
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  quickDemoLogin("admin@fitfuel.pk", "Admin@FitFuel2026")
                }
                className="rounded-xl border border-[#262B28] bg-[#171B19] px-3 py-2 text-left text-xs text-white hover:border-[#B7F532]"
              >
                <span className="block font-bold text-[#B7F532]">
                  Demo Store Admin
                </span>
                <span className="text-[11px] text-[#A5AAA6]">
                  admin@fitfuel.pk
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#262B28] pb-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B7F532] font-display text-xl font-extrabold text-[#0B0D0C]">
            {user.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
              Customer Dashboard
            </p>
            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {user.fullName}
            </h1>
            <p className="text-xs text-[#A5AAA6]">
              {user.email} • {user.phone || "No phone added"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-4 py-2.5 text-xs font-extrabold text-[#0B0D0C]"
            >
              <ShieldCheck className="h-4 w-4" /> Open Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-[#262B28] bg-[#171B19] px-4 py-2.5 text-xs font-bold text-white hover:border-red-500/50"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "orders" as const, label: `Order History (${orders.length})`, icon: Package },
          { id: "addresses" as const, label: `Saved Addresses (${addresses.length})`, icon: MapPin },
          { id: "wishlist" as const, label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
          { id: "settings" as const, label: "Profile & Settings", icon: Settings },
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

      {/* ORDERS TAB */}
      {tab === "orders" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-8 text-center">
                <p className="font-display text-lg font-bold text-white">
                  No orders yet
                </p>
                <Link
                  href="/shop"
                  className="mt-4 inline-block rounded-xl bg-[#B7F532] px-5 py-2.5 text-xs font-extrabold text-[#0B0D0C]"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  onClick={() => setSelectedOrder(ord)}
                  className={`cursor-pointer rounded-2xl border p-5 transition ${
                    selectedOrder?.id === ord.id
                      ? "border-[#B7F532] bg-[#171B19]"
                      : "border-[#262B28] bg-[#171B19] hover:border-[#A5AAA6]/50"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-extrabold text-white">
                        {ord.orderNumber}
                      </p>
                      <p className="text-xs text-[#A5AAA6]">
                        {new Date(ord.createdAt).toLocaleDateString("en-PK")} •{" "}
                        {ord.items.length} item(s) •{" "}
                        {ord.paymentMethod.toUpperCase()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-[11px] font-bold ${ORDER_STATUS_BADGE[ord.status]}`}
                      >
                        {ord.status}
                      </span>
                      <p className="mt-1 font-display text-sm font-extrabold text-[#B7F532]">
                        {formatPkr(ord.totalPkr)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-5">
            {selectedOrder ? (
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
                <div className="flex items-center justify-between border-b border-[#262B28] pb-3">
                  <h2 className="font-display text-lg font-bold text-white">
                    Order Details
                  </h2>
                  <Link
                    href={`/track-order?orderNumber=${encodeURIComponent(selectedOrder.orderNumber)}`}
                    className="text-xs font-bold text-[#B7F532] hover:underline"
                  >
                    Live Tracker →
                  </Link>
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  {selectedOrder.items.map((i) => (
                    <div key={i.id} className="flex justify-between">
                      <span className="text-[#A5AAA6]">
                        {i.quantity}x {i.productName} ({i.size})
                      </span>
                      <span className="font-bold text-white">
                        {formatPkr(i.lineTotalPkr)}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-[#262B28] pt-3 text-[#A5AAA6]">
                    <p>
                      Ship to:{" "}
                      <strong className="text-white">
                        {selectedOrder.address}, {selectedOrder.city}
                      </strong>
                    </p>
                    <p className="mt-1">
                      Total:{" "}
                      <strong className="text-[#B7F532]">
                        {formatPkr(selectedOrder.totalPkr)}
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 text-sm text-[#A5AAA6]">
                Select an order on the left to view item breakdown and shipping
                details.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADDRESSES TAB */}
      {tab === "addresses" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {addresses.length === 0 ? (
              <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 text-sm text-[#A5AAA6]">
                No saved addresses yet. Add one using the form.
              </div>
            ) : (
              addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="flex items-start justify-between rounded-2xl border border-[#262B28] bg-[#171B19] p-5"
                >
                  <div>
                    <span className="rounded-md bg-[#B7F532]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#B7F532]">
                      {addr.label}
                    </span>
                    <p className="mt-2 font-bold text-white">{addr.fullName}</p>
                    <p className="text-sm text-[#A5AAA6]">
                      {addr.address}, {addr.city}{" "}
                      {addr.postalCode ? `(${addr.postalCode})` : ""}
                    </p>
                    <p className="mt-1 text-xs text-[#A5AAA6]">{addr.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="rounded-lg p-2 text-[#A5AAA6] hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleAddAddress}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Plus className="h-5 w-5 text-[#B7F532]" />
              Add Delivery Address
            </h2>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                placeholder="Label (Home, Gym, Office)"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                required
                value={addrFullName}
                onChange={(e) => setAddrFullName(e.target.value)}
                placeholder="Recipient Name"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              />
              <input
                type="tel"
                required
                value={addrPhone}
                onChange={(e) => setAddrPhone(e.target.value)}
                placeholder="03XX-XXXXXXX"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              />
              <select
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              >
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={addrLine}
                onChange={(e) => setAddrLine(e.target.value)}
                placeholder="Street / House / Sector"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                value={addrPostal}
                onChange={(e) => setAddrPostal(e.target.value)}
                placeholder="Postal Code (Optional)"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#B7F532] py-3 text-sm font-extrabold text-[#0B0D0C]"
              >
                Save Address
              </button>
            </div>
          </form>
        </div>
      )}

      {/* WISHLIST TAB */}
      {tab === "wishlist" && (
        <div>
          {wishlistProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-8 text-center">
              <p className="text-sm text-[#A5AAA6]">Your wishlist is empty.</p>
              <Link
                href="/shop"
                className="mt-4 inline-block rounded-xl bg-[#B7F532] px-5 py-2.5 text-xs font-extrabold text-[#0B0D0C]"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {wishlistProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#262B28] bg-[#171B19] p-4 hover:border-[#B7F532]/50"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      {p.name}
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#B7F532]">
                      {formatPkr(p.discountPricePkr || p.pricePkr)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PROFILE & SETTINGS TAB */}
      {tab === "settings" && (
        <div className="grid gap-6 md:grid-cols-2">
          <form
            onSubmit={handleUpdateProfile}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6"
          >
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <User className="h-5 w-5 text-[#B7F532]" />
              Profile Information
            </h2>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-[#A5AAA6]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#A5AAA6]">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#B7F532] px-5 py-2.5 text-xs font-extrabold text-[#0B0D0C]"
              >
                Save Profile
              </button>
            </div>
          </form>

          <form
            onSubmit={handleChangePassword}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Security Settings
            </h2>
            <p className="mt-1 text-xs text-[#A5AAA6]">
              Update your account password (minimum 6 characters).
            </p>
            <div className="mt-4 space-y-3">
              <input
                type="password"
                minLength={6}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
              />
              <button
                type="submit"
                className="rounded-xl border border-[#B7F532]/50 bg-[#0B0D0C] px-5 py-2.5 text-xs font-bold text-[#B7F532] hover:bg-[#B7F532]/10"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
