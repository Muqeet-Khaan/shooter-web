"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus({ type: "loading" });

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", message: data.error || "Failed to subscribe" });
        return;
      }
      setEmail("");
      setStatus({ type: "success", message: data.message });
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again." });
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className={`flex gap-2 ${compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row"}`}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="flex-1 rounded-xl border border-[#262B28] bg-[#0B0D0C] px-4 py-3 text-sm text-white placeholder-[#A5AAA6] focus:border-[#B7F532] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B7F532] px-5 py-3 text-sm font-extrabold text-[#0B0D0C] transition hover:bg-[#c8f95b] disabled:opacity-60"
        >
          <span>{status.type === "loading" ? "Joining..." : "Subscribe"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
      {status.message && (
        <p
          className={`mt-2 text-xs font-medium ${
            status.type === "error" ? "text-red-400" : "text-[#B7F532]"
          }`}
        >
          {status.message}
        </p>
      )}
    </div>
  );
}
