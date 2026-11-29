"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { NewsletterForm } from "@/components/NewsletterForm";

export function Footer() {
  const { settings } = useStore();

  return (
    <footer className="border-t border-[#262B28] bg-[#0B0D0C] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B7F532] font-display text-base font-extrabold text-[#0B0D0C]">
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

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5AAA6]">
              Helping Pakistan reach fitness goals with trusted protein, creatine
              and nutrition products at affordable prices. Fuel Your Fitness Goals.
            </p>

            <div className="mt-5 space-y-2 text-xs text-[#A5AAA6]">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#B7F532]" />
                <span>{settings.supportEmail}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#B7F532]" />
                <span>{settings.supportPhone}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#B7F532]" />
                <span>{settings.warehouseCity}</span>
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: settings.socialLinks.instagram },
                { label: "Facebook", href: settings.socialLinks.facebook },
                { label: "TikTok", href: settings.socialLinks.tiktok },
                { label: "YouTube", href: settings.socialLinks.youtube },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#262B28] bg-[#171B19] px-3 py-1.5 text-xs font-medium text-[#A5AAA6] transition hover:border-[#B7F532]/50 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5AAA6]">
              <li>
                <Link href="/shop" className="hover:text-[#B7F532]">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="/goals" className="hover:text-[#B7F532]">
                  Shop by Fitness Goal
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#B7F532]">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B7F532]">
                  About FitFuel
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#B7F532]">
                  Fitness Guides & Blog
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#B7F532]">
                  FAQ & Supplement Help
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B7F532]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5AAA6]">
              <li>
                <Link
                  href="/shop?category=whey-protein"
                  className="hover:text-[#B7F532]"
                >
                  Whey Protein
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=creatine"
                  className="hover:text-[#B7F532]"
                >
                  Creatine
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=mass-gainers"
                  className="hover:text-[#B7F532]"
                >
                  Mass Gainers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=plant-based-protein"
                  className="hover:text-[#B7F532]"
                >
                  Plant-Based Protein
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=meal-replacements"
                  className="hover:text-[#B7F532]"
                >
                  Meal Replacements
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=other-supplements"
                  className="hover:text-[#B7F532]"
                >
                  Other Supplements
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Newsletter */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Policies & Updates
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5AAA6]">
              <li>
                <Link href="/policies/shipping" className="hover:text-[#B7F532]">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-[#B7F532]">
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-[#B7F532]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-[#B7F532]">
                  Terms & Conditions
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white">
                Stay Fueled
              </p>
              <NewsletterForm compact />
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Honest Demo Notice */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#262B28] pt-6 text-xs text-[#A5AAA6] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} FITFUEL PAKISTAN. All rights reserved.
            Prices displayed in PKR.
          </p>
          <p className="text-[11px] text-[#A5AAA6]/80">
            Future-ready architecture (Subscribe & Save, Loyalty, Bundles) staged
            for upcoming releases.
          </p>
        </div>
      </div>
    </footer>
  );
}
