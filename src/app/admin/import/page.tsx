"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileJson, Loader2, Upload } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const SAMPLE_BATCH = {
  questions: [
    {
      language: "mixed",
      sourceCategory: "previous_year",
      examPattern: "bcs_bpsc",
      stem: {
        markdown: "Which SQL command is used to remove a table and its entire structure permanently?",
        hasMath: false,
      },
      options: [
        { key: "A", markdown: "`DELETE TABLE`" },
        { key: "B", markdown: "`DROP TABLE`" },
        { key: "C", markdown: "`TRUNCATE TABLE`" },
        { key: "D", markdown: "`REMOVE TABLE`" },
      ],
      correctKey: "B",
      explanation: {
        markdown:
          "**DROP TABLE** (DDL) deletes both table rows and table schema permanently, whereas `TRUNCATE` clears rows while keeping the schema.",
      },
      subjectSlug: "dbms-sql",
      topicSlugs: ["sql-queries"],
      applicableTracks: ["technical-ict-8-10", "computer-ops-11-16"],
      difficulty: "easy",
      examTags: [{ org: "BPSC", post: "Assistant Programmer", year: 2024, raw: "BPSC AP 2024" }],
      bookSource: {
        bookTitle: "COMPACT IT Preliminary (2026)",
        chapter: "DBMS",
        section: "Previous Year Questions",
        page: 190,
      },
      reviewStatus: "verified",
      status: "published",
    },
  ],
};

export default function BulkImportPage() {
  const [rawJson, setRawJson] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    received: number;
    inserted: number;
    skippedDuplicates: number;
  } | null>(null);
  const [error, setError] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setRawJson(String(reader.result || ""));
    reader.readAsText(file);
  };

  const handleImport = async () => {
    setError("");
    setResult(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch {
      setError("Invalid JSON syntax. Please check commas, quotes, and brackets.");
      return;
    }

    const payload = Array.isArray(parsed)
      ? { questions: parsed, skipDuplicates: true }
      : parsed;

    setLoading(true);
    try {
      const res = await fetch("/api/questions/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(
          json.error +
            (json.details
              ? `: ${JSON.stringify(json.details[0])}`
              : "")
        );
        return;
      }
      setResult(json);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Question Studio
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">Bulk Book JSON Importer</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Import batches of up to 500 questions extracted from your book PDFs with automatic SHA-256 duplicate skipping.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer">
                <FileJson className="h-4 w-4" />
                Load .json File
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() => setRawJson(JSON.stringify(SAMPLE_BATCH, null, 2))}
                className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                Load Sample Format
              </button>
            </div>

            <button
              type="button"
              onClick={handleImport}
              disabled={loading || !rawJson.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              Validate &amp; Import to MongoDB
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 p-3.5 text-xs text-rose-700 dark:text-rose-300 font-mono-code">
              {error}
            </div>
          )}

          {result && (
            <div className="rounded-xl border border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-4 flex items-center gap-3 text-sm">
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
              <div>
                <strong>Import complete:</strong> {result.inserted} new question(s) inserted,{" "}
                {result.skippedDuplicates} duplicate(s) skipped (out of {result.received} received).
              </div>
            </div>
          )}

          <textarea
            rows={16}
            value={rawJson}
            onChange={(e) => setRawJson(e.target.value)}
            placeholder='Paste JSON array [...] or { "questions": [...] } here...'
            className="w-full p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
      </div>
    </AppShell>
  );
}
