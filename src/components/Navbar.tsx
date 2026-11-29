"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/goals", label: "Shop by Goal" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cartCount,
    setIsCartOpen,
    wishlistIds,
    user,
    settings,
    isDemoMode,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#262B28] bg-[#0B0D0C]/95 backdrop-blur-md">
      {/* Announcement Bar */}
      <div className="border-b border-[#262B28] bg-[#171B19] px-4 py-2 text-center text-xs font-medium text-[#A5AAA6]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B7F532]" />
          <span className="text-white">{settings.announcementText}</span>
          {isDemoMode && (
            <span className="rounded-full border border-[#B7F532]/30 bg-[#B7F532]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B7F532]">
              Demo Storefront Mode
            </span>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Button + Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#262B28] bg-[#171B19] text-white transition hover:border-[#B7F532]/50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B7F532] font-display text-base font-extrabold tracking-tighter text-[#0B0D0C] transition group-hover:scale-105">
              FF
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                FITFUEL
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B7F532]">
                PAKISTAN
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  active
                    ? "text-[#B7F532]"
                    : "text-[#A5AAA6] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/track-order"
            className={`text-sm font-medium transition ${
              pathname.startsWith("/track-order")
                ? "text-[#B7F532]"
                : "text-[#A5AAA6] hover:text-white"
            }`}
          >
            Track Order
          </Link>
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-full border border-[#B7F532]/40 bg-[#B7F532]/10 px-3 py-1 text-xs font-semibold text-[#B7F532] transition hover:bg-[#B7F532]/20"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#262B28] bg-[#171B19] text-[#A5AAA6] transition hover:border-[#B7F532]/50 hover:text-white"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/account"
            aria-label="Customer account"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#262B28] bg-[#171B19] text-[#A5AAA6] transition hover:border-[#B7F532]/50 hover:text-white"
          >
            <User className="h-4 w-4" />
            {user && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#B7F532]" />
            )}
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#262B28] bg-[#171B19] text-[#A5AAA6] transition hover:border-[#B7F532]/50 hover:text-white"
          >
            <Heart className="h-4 w-4" />
            {wishlistIds.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B7F532] px-1 text-[10px] font-bold text-[#0B0D0C]">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-xl bg-[#B7F532] px-3 text-sm font-bold text-[#0B0D0C] transition hover:bg-[#c8f95b]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B0D0C] px-1.5 text-xs font-bold text-[#B7F532]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#262B28] bg-[#131614] px-4 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-3xl items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A5AAA6]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search whey protein, creatine, mass gainer, plant protein..."
                className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#B7F532] px-4 py-2.5 text-sm font-bold text-[#0B0D0C] transition hover:bg-[#c8f95b]"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="rounded-xl border border-[#262B28] px-3 py-2.5 text-sm text-[#A5AAA6] hover:text-white"
            >
              Close
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#262B28] bg-[#111412] px-4 py-5 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search supplements..."
              className="flex-1 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#B7F532] px-4 py-2.5 text-sm font-bold text-[#0B0D0C]"
            >
              Go
            </button>
          </form>

          <div className="grid grid-cols-1 gap-1.5">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#B7F532]/15 text-[#B7F532]"
                      : "text-white hover:bg-[#171B19]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/track-order"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-white hover:bg-[#171B19]"
            >
              Track Order
            </Link>
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-white hover:bg-[#171B19]"
            >
              FAQ
            </Link>
            <Link
              href="/cart"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-white hover:bg-[#171B19]"
            >
              Shopping Cart ({cartCount})
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-xl border border-[#262B28] bg-[#171B19] px-3.5 py-2.5 text-sm font-semibold text-[#B7F532]"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
