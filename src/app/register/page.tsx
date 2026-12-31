"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckIcon, SyncIcon } from "@/components/Icons";
import { EXAM_TRACKS, type TrackSlug } from "@/lib/tracks";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryPin, setRecoveryPin] = useState("");
  const [targetTracks, setTargetTracks] = useState<TrackSlug[]>([
    "technical-ict-8-10",
    "computer-ops-11-16",
    "general-9-11",
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleTrack = (slug: TrackSlug) => {
    setTargetTracks((prev) =>
      prev.includes(slug)
        ? prev.length > 1
          ? prev.filter((s) => s !== slug)
          : prev
        : [...prev, slug]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mobile,
          password,
          recoveryPin,
          targetTracks,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed");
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

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[var(--bg-page)]">
      <div className="w-full max-w-lg rounded-xl border border-[#B2DFDB] dark:border-slate-700 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <img
            src="/logo.jpg"
            alt="GovByte BD Logo"
            className="h-11 w-11 rounded-lg object-cover border border-[#80CBC4] dark:border-teal-700 shrink-0"
          />
          <div>
            <h1 className="text-xl font-bold leading-tight">Create Account</h1>
            <p className="text-xs text-[var(--text-muted)]">
              GovByte BD — Register with your BD mobile number &amp; password
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">Full Name</label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Sazedur Rahman"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm focus:outline-none focus:ring-2 focus:ring-[#00796B]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Mobile Number (BD)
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
                6-Digit Recovery PIN{" "}
                <span className="font-normal text-[var(--text-muted)]">(optional)</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={recoveryPin}
                onChange={(e) => setRecoveryPin(e.target.value.replace(/\D/g, ""))}
                placeholder="e.g., 246810"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code focus:outline-none focus:ring-2 focus:ring-[#00796B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm focus:outline-none focus:ring-2 focus:ring-[#00796B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-2">
              Target Job Tracks
            </label>
            <div className="space-y-2">
              {EXAM_TRACKS.map((track) => {
                const selected = targetTracks.includes(track.slug);
                return (
                  <button
                    key={track.slug}
                    type="button"
                    onClick={() => toggleTrack(track.slug)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      selected
                        ? "border-[#00796B] bg-[#E0F2F1] dark:bg-teal-950/40"
                        : "border-[var(--border-subtle)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold">
                        {track.titleEn}{" "}
                        <span className="text-xs font-normal text-[var(--text-muted)]">
                          ({track.gradeRange})
                        </span>
                      </div>
                      <div className="text-xs text-[var(--text-muted)] font-bangla">
                        {track.titleBn}
                      </div>
                    </div>
                    <div
                      className={`h-5 w-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                        selected
                          ? "bg-[#00796B] text-white"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-card)]"
                      }`}
                    >
                      {selected && <CheckIcon sx={{ fontSize: 14 }} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-[#00796B] text-white text-sm font-semibold hover:bg-[#00695C] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading && <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />}
            Create Account
          </button>

          <p className="text-center text-xs text-[var(--text-muted)] pt-1">
            Already registered?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#00796B] dark:text-teal-300 hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
