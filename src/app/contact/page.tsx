"use client";

import React, { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/format";

export default function ContactPage() {
  const { settings, showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Product Recommendation");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast("Message recorded! For fastest reply, reach us on WhatsApp.");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#262B28] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B7F532]">
          We Are Here To Help
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Contact FitFuel Pakistan
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#A5AAA6]">
          Questions about supplements, beginner stacks, or an existing order?
          Connect with our Pakistan support team via WhatsApp, email, or the form below.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Direct Support Channels
            </h2>
            <div className="mt-5 space-y-4 text-sm text-[#A5AAA6]">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#B7F532]" />
                <div>
                  <p className="font-semibold text-white">Email Support</p>
                  <p>{settings.supportEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#B7F532]" />
                <div>
                  <p className="font-semibold text-white">Phone / WhatsApp</p>
                  <p>{settings.supportPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#B7F532]" />
                <div>
                  <p className="font-semibold text-white">Dispatch Location</p>
                  <p>{settings.warehouseCity}</p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                settings.whatsappNumber,
                "Assalam-o-Alaikum FitFuel Pakistan! I have a customer support inquiry."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B7F532] py-3.5 text-sm font-extrabold text-[#0B0D0C] transition hover:bg-[#c8f95b]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp Now
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#262B28] bg-[#171B19] p-6 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-white">
              Send Us a Message
            </h2>

            {sent && (
              <div className="mt-4 rounded-xl border border-[#B7F532]/40 bg-[#B7F532]/10 p-3.5 text-xs text-[#B7F532]">
                Thank you! Your inquiry has been noted. You can also tap Chat on
                WhatsApp for instant assistance.
              </div>
            )}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                >
                  <option>Product Recommendation</option>
                  <option>Order Status & Tracking</option>
                  <option>Bank / Easypaisa / JazzCash Verification</option>
                  <option>Wholesale or Gym Partnership</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#A5AAA6]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-[#262B28] bg-[#0B0D0C] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B7F532] px-6 py-3 text-sm font-extrabold text-[#0B0D0C]"
            >
              <Send className="h-4 w-4" /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
