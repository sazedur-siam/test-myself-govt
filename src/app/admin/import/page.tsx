"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import {
  ArrowBackIcon,
  CheckCircleIcon,
  DataObjectIcon,
  SyncIcon,
  UploadFileIcon,
} from "@/components/Icons";

const SAMPLE_BATCH = {
  questions: [
    {
      language: "mixed",
      sourceCategory: "previous_year",
      examPattern: "bcs_bpsc",
      stem: {
        markdown:
          "Which SQL command is used to remove a table and its entire structure permanently?",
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
      examTags: [
        { org: "BPSC", post: "Assistant Programmer", year: 2024, raw: "BPSC AP 2024" },
      ],
      bookSource: {
        bookTitle: "",
        chapter: "DBMS",
        section: "Previous Year Questions",
        page: null,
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
          json.error + (json.details ? `: ${JSON.stringify(json.details[0])}` : "")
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
        <div className="rounded-xl bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border border-[#CFD8DC] dark:border-slate-700 border-t-2 border-t-[#455A64] p-5 sm:p-6 shadow-xs space-y-2">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#455A64] dark:text-slate-300 hover:underline"
          >
            <ArrowBackIcon sx={{ fontSize: 15 }} /> Back to Question Studio
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">Bulk JSON Question Importer</h1>
          <p className="text-xs sm:text-sm text-[#455A64] dark:text-slate-300">
            Import batches of up to 500 structured MCQs with automatic duplicate skipping.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#B2DFDB] dark:border-teal-800 border-t-2 border-t-[#00796B] bg-[var(--bg-card)] shadow-xs">
          <div className="px-6 py-3 bg-[#E0F2F1] dark:bg-teal-950/50 text-[#004D40] dark:text-teal-100 border-b border-[#B2DFDB] dark:border-teal-900 text-xs font-bold">
            JSON Batch Payload (max 500 questions)
          </div>
          <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer">
                <DataObjectIcon sx={{ fontSize: 16 }} />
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
                className="px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                Load Sample Format
              </button>
            </div>

            <button
              type="button"
              onClick={handleImport}
              disabled={loading || !rawJson.trim()}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <SyncIcon sx={{ fontSize: 16 }} className="animate-spin" />
              ) : (
                <UploadFileIcon sx={{ fontSize: 16 }} />
              )}
              Validate &amp; Import
            </button>
          </div>

          {error && (
            <div className="rounded-lg border border-red-300 bg-red-50 dark:bg-red-950/40 p-3.5 text-xs text-red-700 dark:text-red-300 font-mono-code">
              {error}
            </div>
          )}

          {result && (
            <div className="rounded-lg border border-green-400 bg-green-50 dark:bg-green-950/40 p-4 flex items-center gap-3 text-sm">
              <CheckCircleIcon className="text-green-600 shrink-0" />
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
            className="w-full p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code focus:outline-none focus:ring-2 focus:ring-[#00796B]"
          />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
