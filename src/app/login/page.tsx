"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  KeyIcon,
  LockIcon,
  PhoneIcon,
  SyncIcon,
} from "@/components/Icons";

export default function LoginPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showReset, setShowReset] = useState(false);
  const [recoveryPin, setRecoveryPin] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resetMsg, setResetMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResetMsg("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, recoveryPin, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Reset failed");
        return;
      }
      setResetMsg(data.message || "Password updated! Please sign in.");
      setShowReset(false);
      setPassword("");
      setRecoveryPin("");
      setNewPassword("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[var(--bg-page)]">
      <div className="w-full max-w-md rounded-xl border border-[#B2DFDB] dark:border-slate-700 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <img
            src="/logo.jpg"
            alt="GovByte BD Logo"
            className="h-11 w-11 rounded-lg object-cover border border-[#80CBC4] dark:border-teal-700 shrink-0"
          />
          <div>
            <h1 className="text-xl font-bold leading-tight">
              {showReset ? "Reset Password" : "Sign In"}
            </h1>
            <p className="text-xs text-[var(--text-muted)]">
              GovByte BD — Mobile Number Login
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}
        {resetMsg && (
          <div className="mb-4 rounded-lg border border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950/40 px-3.5 py-2.5 text-xs text-green-700 dark:text-green-300">
            {resetMsg}
          </div>
        )}

        {!showReset ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Mobile Number (Bangladesh)
              </label>
              <div className="relative">
                <span className="text-[var(--text-muted)] absolute left-3 top-2.5">
                  <PhoneIcon sx={{ fontSize: 18 }} />
                </span>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code focus:outline-none focus:ring-2 focus:ring-[#00796B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Password</label>
              <div className="relative">
                <span className="text-[var(--text-muted)] absolute left-3 top-2.5">
                  <LockIcon sx={{ fontSize: 18 }} />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm focus:outline-none focus:ring-2 focus:ring-[#00796B]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-[#00796B] text-white text-sm font-semibold hover:bg-[#00695C] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />}
              Sign In
            </button>

            <div className="flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setShowReset(true);
                }}
                className="text-[var(--text-muted)] hover:text-[#00796B] dark:hover:text-teal-300 cursor-pointer"
              >
                Forgot password? Use PIN
              </button>
              <Link
                href="/register"
                className="font-semibold text-[#00796B] dark:text-teal-300 hover:underline"
              >
                Create account
              </Link>
            </div>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Registered Mobile Number
              </label>
              <input
                type="tel"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code focus:outline-none focus:ring-2 focus:ring-[#00796B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                6-Digit Recovery PIN
              </label>
              <div className="relative">
                <span className="text-[var(--text-muted)] absolute left-3 top-2.5">
                  <KeyIcon sx={{ fontSize: 18 }} />
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={recoveryPin}
                  onChange={(e) => setRecoveryPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code focus:outline-none focus:ring-2 focus:ring-[#00796B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">New Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm focus:outline-none focus:ring-2 focus:ring-[#00796B]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-[#00796B] text-white text-sm font-semibold hover:bg-[#00695C] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading && <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />}
              Update Password
            </button>

            <button
              type="button"
              onClick={() => {
                setError("");
                setShowReset(false);
              }}
              className="w-full text-xs text-[var(--text-muted)] hover:underline cursor-pointer"
            >
              Back to Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
