"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import {
  AssignmentIcon,
  BugReportIcon,
  CheckCircleIcon,
  DeleteIcon,
  EditIcon,
  KeyIcon,
  LockOpenIcon,
  ManageAccountsIcon,
  PersonAddIcon,
  SaveIcon,
  SearchIcon,
  SupervisorAccountIcon,
  SyncIcon,
} from "@/components/Icons";

interface ManagedUser {
  id: string;
  name: string;
  mobileLocal: string;
  role: "super_admin" | "admin" | "student";
  isActive: boolean;
  locked: boolean;
  attemptsCount: number;
  createdAt: string;
}

interface ReportItem {
  id: string;
  questionId: string;
  issueType: string;
  description: string;
  suggestedCorrectKey: "A" | "B" | "C" | "D" | null;
  status: "open" | "resolved" | "dismissed";
  resolutionNote: string;
  createdAt: string;
  reporter: { name: string; mobileLocal: string };
  question: {
    id: string;
    stem: { markdown: string };
    options: { key: "A" | "B" | "C" | "D"; markdown: string }[];
    correctKey: "A" | "B" | "C" | "D";
    explanation?: { markdown: string };
    subjectSlug: string;
  } | null;
}

interface ModelTestRow {
  id: string;
  title: string;
  titleBn: string;
  trackSlug: string;
  durationMinutes: number;
  negativeMarkPerWrong: number;
  passPercentage: number;
  questionCount: number;
  isPublished?: boolean;
}

export default function SuperAdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"users" | "reports" | "tests">("users");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Users tab state
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [userSearch, setUserSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [newName, setNewName] = useState("");
  const [newMobile, setNewMobile] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<"student" | "admin" | "super_admin">("student");
  const [resetTarget, setResetTarget] = useState<ManagedUser | null>(null);
  const [resetPwd, setResetPwd] = useState("");

  // Reports / Wrong Question Fixation state
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [reportFilter, setReportFilter] = useState<"open" | "resolved" | "all">("open");
  const [fixingReport, setFixingReport] = useState<ReportItem | null>(null);
  const [fixStem, setFixStem] = useState("");
  const [fixOpts, setFixOpts] = useState<Record<"A" | "B" | "C" | "D", string>>({
    A: "",
    B: "",
    C: "",
    D: "",
  });
  const [fixCorrect, setFixCorrect] = useState<"A" | "B" | "C" | "D">("A");
  const [fixExplanation, setFixExplanation] = useState("");
  const [fixNote, setFixNote] = useState("");

  // Model tests tab state
  const [tests, setTests] = useState<ModelTestRow[]>([]);
  const [editingTest, setEditingTest] = useState<ModelTestRow | null>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  };

  const loadUsers = useCallback(async () => {
    const qs = new URLSearchParams({ role: roleFilter });
    if (userSearch.trim()) qs.set("q", userSearch.trim());
    const res = await fetch(`/api/super-admin/users?${qs.toString()}`);
    if (res.status === 403) {
      router.replace("/dashboard");
      return;
    }
    if (res.ok) {
      const j = await res.json();
      setUsers(j.users || []);
    }
  }, [roleFilter, router, userSearch]);

  const loadReports = useCallback(async () => {
    const res = await fetch(`/api/reports?status=${reportFilter}`);
    if (res.ok) {
      const j = await res.json();
      setReports(j.reports || []);
    }
  }, [reportFilter]);

  const loadTests = useCallback(async () => {
    const res = await fetch("/api/model-tests?includeUnpublished=1");
    if (res.ok) {
      const j = await res.json();
      setTests(j.modelTests || []);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([loadUsers(), loadReports(), loadTests()]).finally(() => setLoading(false));
  }, [loadReports, loadTests, loadUsers]);

  // --- User Management Actions ---
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/super-admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        mobile: newMobile,
        password: newPassword,
        role: newRole,
      }),
    });
    const j = await res.json();
    if (!res.ok) {
      setError(j.error || "Could not create user");
      return;
    }
    setNewName("");
    setNewMobile("");
    setNewPassword("");
    flash(`Created ${j.user.role} account for ${j.user.mobileLocal}`);
    void loadUsers();
  };

  const patchUser = async (id: string, payload: Record<string, unknown>, successMsg: string) => {
    setError("");
    const res = await fetch(`/api/super-admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const j = await res.json();
    if (!res.ok) {
      setError(j.error || "Update failed");
      return;
    }
    flash(successMsg);
    void loadUsers();
  };

  const deleteUser = async (u: ManagedUser) => {
    if (!window.confirm(`Delete user ${u.name} (${u.mobileLocal}) permanently?`)) return;
    setError("");
    const res = await fetch(`/api/super-admin/users/${u.id}`, { method: "DELETE" });
    const j = await res.json();
    if (!res.ok) {
      setError(j.error || "Delete failed");
      return;
    }
    flash("User deleted");
    void loadUsers();
  };

  // --- Wrong Question Fixation Actions ---
  const openFixEditor = (r: ReportItem) => {
    if (!r.question) return;
    setFixingReport(r);
    setFixStem(r.question.stem.markdown);
    const map: Record<"A" | "B" | "C" | "D", string> = { A: "", B: "", C: "", D: "" };
    for (const o of r.question.options) map[o.key] = o.markdown;
    setFixOpts(map);
    setFixCorrect(r.suggestedCorrectKey || r.question.correctKey);
    setFixExplanation(r.question.explanation?.markdown || "");
    setFixNote("Fixed and verified by Super Admin.");
  };

  const applyQuestionFix = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fixingReport) return;
    setError("");
    const res = await fetch(`/api/reports/${fixingReport.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status: "resolved",
        resolutionNote: fixNote,
        questionFix: {
          stemMarkdown: fixStem,
          options: [
            { key: "A", markdown: fixOpts.A },
            { key: "B", markdown: fixOpts.B },
            { key: "C", markdown: fixOpts.C },
            { key: "D", markdown: fixOpts.D },
          ],
          correctKey: fixCorrect,
          explanationMarkdown: fixExplanation,
        },
      }),
    });
    const j = await res.json();
    if (!res.ok) {
      setError(j.error || "Failed to apply fix");
      return;
    }
    setFixingReport(null);
    flash("Question fixed and report marked Resolved!");
    void loadReports();
  };

  const dismissReport = async (id: string) => {
    await fetch(`/api/reports/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "dismissed", resolutionNote: "Reviewed — original answer verified." }),
    });
    flash("Report dismissed.");
    void loadReports();
  };

  // --- Model Test Modification Actions ---
  const saveModelTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTest) return;
    setError("");
    const res = await fetch(`/api/model-tests/${editingTest.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editingTest.title,
        durationMinutes: Number(editingTest.durationMinutes),
        negativeMarkPerWrong: Number(editingTest.negativeMarkPerWrong),
        passPercentage: Number(editingTest.passPercentage),
      }),
    });
    const j = await res.json();
    if (!res.ok) {
      setError(j.error || "Could not update test");
      return;
    }
    setEditingTest(null);
    flash("Model test settings updated!");
    void loadTests();
  };

  const deleteModelTest = async (t: ModelTestRow) => {
    if (!window.confirm(`Delete model test "${t.title}"?`)) return;
    const res = await fetch(`/api/model-tests/${t.id}`, { method: "DELETE" });
    if (res.ok) {
      flash("Model test deleted");
      void loadTests();
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Demo D Soft Blue Grey Super Admin Hero Banner */}
        <div className="rounded-xl bg-[#ECEFF1] dark:bg-slate-800/70 text-[#263238] dark:text-slate-100 border border-[#CFD8DC] dark:border-slate-700 border-t-4 border-t-[#455A64] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#455A64] dark:text-slate-300">
              Platform Governance &amp; QA Control
            </div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2 mt-0.5">
              <SupervisorAccountIcon />
              Super Admin Console
            </h1>
            <p className="text-xs sm:text-sm text-[#455A64] dark:text-slate-300 mt-0.5">
              Manage users &amp; admin roles, fix wrong questions/reports, and configure model tests.
            </p>
          </div>
        </div>

        {/* Material Tab Bar */}
        <div className="inline-flex flex-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 gap-1">
          <button
            type="button"
            onClick={() => setTab("users")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "users"
                ? "bg-[#455A64] text-white"
                : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            <ManageAccountsIcon sx={{ fontSize: 17 }} /> Users &amp; Admins ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("reports")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "reports"
                ? "bg-[#00838F] text-white"
                : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            <BugReportIcon sx={{ fontSize: 17 }} /> Question Fixes &amp; Reports ({reports.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("tests")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
              tab === "tests"
                ? "bg-[#00796B] text-white"
                : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
            }`}
          >
            <AssignmentIcon sx={{ fontSize: 17 }} /> Model Tests ({tests.length})
          </button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}
        {notice && (
          <div className="rounded-lg border border-green-300 bg-green-50 dark:bg-green-950/40 px-4 py-3 text-xs text-green-700 dark:text-green-300">
            {notice}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-16 gap-2 text-sm text-[var(--text-muted)]">
            <SyncIcon fontSize="small" className="animate-spin" /> Loading Super Admin data...
          </div>
        ) : tab === "users" ? (
          <div className="space-y-6">
            {/* Create User/Admin Card */}
            <form
              onSubmit={handleCreateUser}
              className="m-card rounded-xl border-t-4 border-t-[#455A64] p-5 space-y-4"
            >
              <div className="font-bold text-sm flex items-center gap-1.5">
                <PersonAddIcon sx={{ fontSize: 18 }} className="text-[#455A64]" />
                Add User or Admin Account
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Full Name"
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                />
                <input
                  required
                  value={newMobile}
                  onChange={(e) => setNewMobile(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-mono-code"
                />
                <input
                  required
                  minLength={8}
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Password (min 8)"
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                />
                <select
                  value={newRole}
                  onChange={(e) =>
                    setNewRole(e.target.value as "student" | "admin" | "super_admin")
                  }
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-semibold"
                >
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] cursor-pointer"
                >
                  Create Account
                </button>
              </div>
            </form>

            {/* User List Table */}
            <div className="m-card rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <span className="text-[var(--text-muted)] absolute left-3 top-2">
                    <SearchIcon sx={{ fontSize: 17 }} />
                  </span>
                  <input
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search user by name or mobile..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                  />
                </div>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
                >
                  <option value="all">All Roles</option>
                  <option value="super_admin">Super Admins</option>
                  <option value="admin">Admins</option>
                  <option value="student">Students</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] text-left">
                      <th className="py-2 pr-3">Name &amp; Mobile</th>
                      <th className="py-2 px-2">Role</th>
                      <th className="py-2 px-2">Status</th>
                      <th className="py-2 px-2">Exams</th>
                      <th className="py-2 pl-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-sm">{u.name}</div>
                          <div className="font-mono-code text-[var(--text-muted)]">
                            {u.mobileLocal}
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <select
                            value={u.role}
                            onChange={(e) =>
                              patchUser(
                                u.id,
                                { role: e.target.value },
                                `Updated ${u.name}'s role to ${e.target.value}`
                              )
                            }
                            className="px-2 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] font-semibold"
                          >
                            <option value="student">Student</option>
                            <option value="admin">Admin</option>
                            <option value="super_admin">Super Admin</option>
                          </select>
                        </td>
                        <td className="py-3 px-2">
                          {!u.isActive ? (
                            <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 font-semibold">
                              Suspended
                            </span>
                          ) : u.locked ? (
                            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                              Locked
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-green-100 text-green-800 font-semibold">
                              Active
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-2 font-mono-code">{u.attemptsCount}</td>
                        <td className="py-3 pl-2 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {u.locked && (
                              <button
                                type="button"
                                onClick={() => patchUser(u.id, { unlock: true }, "Account unlocked")}
                                className="p-1.5 rounded border border-amber-400 text-amber-700 hover:bg-amber-50 cursor-pointer"
                                title="Unlock"
                              >
                                <LockOpenIcon sx={{ fontSize: 16 }} />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setResetTarget(u);
                                setResetPwd("");
                              }}
                              className="p-1.5 rounded border border-[var(--border-subtle)] text-[#00796B] hover:bg-[#E0F2F1] cursor-pointer"
                              title="Reset Password"
                            >
                              <KeyIcon sx={{ fontSize: 16 }} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                patchUser(
                                  u.id,
                                  { isActive: !u.isActive },
                                  u.isActive ? "Account suspended" : "Account reactivated"
                                )
                              }
                              className="px-2 py-1 rounded border border-[var(--border-subtle)] font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
                            >
                              {u.isActive ? "Suspend" : "Activate"}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteUser(u)}
                              className="p-1.5 rounded border border-[var(--border-subtle)] text-red-600 hover:bg-red-50 cursor-pointer"
                              title="Delete user"
                            >
                              <DeleteIcon sx={{ fontSize: 16 }} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : tab === "reports" ? (
          <div className="space-y-4">
            <div className="flex gap-2">
              {(["open", "resolved", "all"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setReportFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border capitalize cursor-pointer ${
                    reportFilter === s
                      ? "bg-[#00838F] text-white border-[#00838F]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {reports.length === 0 ? (
              <div className="m-card rounded-xl p-10 text-center text-sm text-[var(--text-muted)]">
                No {reportFilter} question reports. Users can flag wrong answers or typos from Review or Question Bank.
              </div>
            ) : (
              reports.map((r) => (
                <div
                  key={r.id}
                  className="m-card rounded-xl border-l-4 border-l-amber-500 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold uppercase">
                        {r.issueType.replace("_", " ")}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        Reported by <strong>{r.reporter.name}</strong> ({r.reporter.mobileLocal})
                      </span>
                      {r.suggestedCorrectKey && (
                        <span className="px-2 py-0.5 rounded bg-green-100 text-green-800 font-semibold">
                          Suggested Ans: {r.suggestedCorrectKey}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold uppercase text-[var(--text-muted)]">
                      {r.status}
                    </span>
                  </div>

                  <div className="text-sm bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-3">
                    <strong>Issue Note:</strong> {r.description}
                  </div>

                  {r.question && (
                    <div className="text-sm border border-[var(--border-subtle)] rounded-lg p-3.5 bg-[var(--bg-page)]">
                      <div className="font-semibold font-bangla">{r.question.stem.markdown}</div>
                      <div className="mt-2 grid sm:grid-cols-2 gap-1.5 text-xs">
                        {r.question.options.map((o) => (
                          <div
                            key={o.key}
                            className={
                              o.key === r.question?.correctKey
                                ? "font-bold text-green-700 dark:text-green-400"
                                : "text-[var(--text-muted)]"
                            }
                          >
                            {o.key}) {o.markdown}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {r.status === "open" && r.question && (
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => openFixEditor(r)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] cursor-pointer"
                      >
                        <EditIcon sx={{ fontSize: 15 }} /> Fix Question &amp; Resolve
                      </button>
                      <button
                        type="button"
                        onClick={() => dismissReport(r.id)}
                        className="px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {tests.map((t) => (
              <div
                key={t.id}
                className="m-card rounded-xl border-l-4 border-l-[#00796B] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="font-bold text-base">{t.title}</div>
                  <div className="text-xs text-[var(--text-muted)] font-mono-code mt-1">
                    {t.trackSlug} • {t.questionCount} Qs • {t.durationMinutes} min • Neg -
                    {t.negativeMarkPerWrong} • Pass {t.passPercentage}%
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingTest({ ...t })}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
                  >
                    <EditIcon sx={{ fontSize: 15 }} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteModelTest(t)}
                    className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <DeleteIcon sx={{ fontSize: 17 }} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Password Reset Modal */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="m-card w-full max-w-sm rounded-xl border-t-4 border-t-[#00796B] p-6 space-y-4">
            <h2 className="font-bold text-base">
              Reset Password — {resetTarget.name}
            </h2>
            <input
              type="password"
              minLength={8}
              value={resetPwd}
              onChange={(e) => setResetPwd(e.target.value)}
              placeholder="New password (min 8 chars)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={resetPwd.length < 8}
                onClick={async () => {
                  await patchUser(
                    resetTarget.id,
                    { newPassword: resetPwd },
                    `Password reset for ${resetTarget.mobileLocal}`
                  );
                  setResetTarget(null);
                }}
                className="px-4 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] disabled:opacity-50 cursor-pointer"
              >
                Save Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question Fix Modal */}
      {fixingReport && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={applyQuestionFix}
            className="m-card w-full max-w-2xl rounded-xl border-t-4 border-t-amber-600 p-6 space-y-4 my-8"
          >
            <h2 className="font-bold text-base">Fix Wrong Question &amp; Resolve Report</h2>
            <textarea
              required
              rows={2}
              value={fixStem}
              onChange={(e) => setFixStem(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
            />
            <div className="grid sm:grid-cols-2 gap-2.5">
              {(["A", "B", "C", "D"] as const).map((k) => (
                <input
                  key={k}
                  required
                  value={fixOpts[k]}
                  onChange={(e) => setFixOpts((p) => ({ ...p, [k]: e.target.value }))}
                  placeholder={`Option ${k}`}
                  className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
                />
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <select
                value={fixCorrect}
                onChange={(e) => setFixCorrect(e.target.value as "A" | "B" | "C" | "D")}
                className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-bold"
              >
                <option value="A">Correct Key: A</option>
                <option value="B">Correct Key: B</option>
                <option value="C">Correct Key: C</option>
                <option value="D">Correct Key: D</option>
              </select>
              <input
                value={fixNote}
                onChange={(e) => setFixNote(e.target.value)}
                placeholder="Resolution note"
                className="px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs"
              />
            </div>
            <textarea
              rows={3}
              value={fixExplanation}
              onChange={(e) => setFixExplanation(e.target.value)}
              placeholder="Updated explanation / note"
              className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-bangla"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFixingReport(null)}
                className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-green-700 text-white text-xs font-semibold hover:bg-green-800 cursor-pointer"
              >
                <CheckCircleIcon sx={{ fontSize: 16 }} /> Save Fix &amp; Resolve
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Model Test Edit Modal */}
      {editingTest && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <form
            onSubmit={saveModelTest}
            className="m-card w-full max-w-md rounded-xl border-t-4 border-t-[#00796B] p-6 space-y-4"
          >
            <h2 className="font-bold text-base">Edit Model Test</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Title</label>
              <input
                required
                value={editingTest.title}
                onChange={(e) =>
                  setEditingTest((p) => (p ? { ...p, title: e.target.value } : p))
                }
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Minutes</label>
                <input
                  type="number"
                  min={1}
                  max={300}
                  value={editingTest.durationMinutes}
                  onChange={(e) =>
                    setEditingTest((p) =>
                      p ? { ...p, durationMinutes: Number(e.target.value) } : p
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Neg Mark</label>
                <select
                  value={editingTest.negativeMarkPerWrong}
                  onChange={(e) =>
                    setEditingTest((p) =>
                      p ? { ...p, negativeMarkPerWrong: Number(e.target.value) } : p
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
                >
                  <option value={0}>0</option>
                  <option value={0.25}>-0.25</option>
                  <option value={0.5}>-0.50</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Pass %</label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  value={editingTest.passPercentage}
                  onChange={(e) =>
                    setEditingTest((p) =>
                      p ? { ...p, passPercentage: Number(e.target.value) } : p
                    )
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-mono-code"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingTest(null)}
                className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00796B] text-white text-xs font-semibold hover:bg-[#00695C] cursor-pointer"
              >
                <SaveIcon sx={{ fontSize: 16 }} /> Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
