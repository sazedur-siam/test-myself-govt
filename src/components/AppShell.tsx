"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AdminPanelIcon,
  AssignmentIcon,
  CategoryIcon,
  CloseIcon,
  DarkModeIcon,
  DashboardIcon,
  ErrorOutlineIcon,
  InsightsIcon,
  KeyboardIcon,
  LightModeIcon,
  LogoutIcon,
  MenuBookIcon,
  MenuIcon,
  SupervisorAccountIcon,
  TrackChangesIcon,
  UploadFileIcon,
} from "./Icons";
import { useTheme } from "./ThemeProvider";

export interface ClientUser {
  id: string;
  name: string;
  mobile: string;
  mobileLocal: string;
  role: "super_admin" | "admin" | "student";
  targetTracks: string[];
  typingTargets?: { enWpm: number; bnWpm: number };
}

interface AppShellProps {
  children: React.ReactNode;
  user?: ClientUser | null;
}

export function AppShell({ children, user: initialUser }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState<ClientUser | null>(initialUser ?? null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser);
      return;
    }
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.user) {
          setUser(data.user);
        } else {
          router.replace("/login");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [initialUser, router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const navItems = [
    { href: "/dashboard", label: "Dashboard", Icon: DashboardIcon },
    { href: "/upcoming", label: "Upcoming Exam Prep", Icon: TrackChangesIcon },
    { href: "/topics", label: "Topics", Icon: CategoryIcon },
    { href: "/exams", label: "Model Tests", Icon: AssignmentIcon },
    { href: "/analytics", label: "Exam Analytics", Icon: InsightsIcon },
    { href: "/questions", label: "Question Bank", Icon: MenuBookIcon },
    { href: "/mistakes", label: "Mistake Bank", Icon: ErrorOutlineIcon },
    { href: "/typing", label: "Typing Test", Icon: KeyboardIcon },
  ];

  const isNavActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/upcoming" &&
      (pathname.startsWith("/bhtpa") || pathname.startsWith("/bpatc")));

  const isAdmin = user?.role === "admin" || user?.role === "super_admin";
  const isSuperAdmin = user?.role === "super_admin";

  const adminItems = isAdmin
    ? [
        ...(isSuperAdmin
          ? [{ href: "/super-admin", label: "Super Admin", Icon: SupervisorAccountIcon }]
          : []),
        { href: "/admin", label: "Question Studio", Icon: AdminPanelIcon },
        { href: "/admin/import", label: "Bulk Import", Icon: UploadFileIcon },
      ]
    : [];

  const roleBadge =
    user?.role === "super_admin"
      ? { label: "Super Admin", cls: "bg-[#ECEFF1] text-[#37474F] border border-[#CFD8DC] dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700" }
      : user?.role === "admin"
      ? { label: "Admin", cls: "bg-[#E0F2F1] text-[#00695C] border border-[#B2DFDB] dark:bg-teal-950 dark:text-teal-200 dark:border-teal-800" }
      : { label: "Student", cls: "bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800" };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[#CFD8DC] dark:border-slate-800 bg-[var(--bg-card)]">
        <div className="px-5 py-4 bg-[#E0F2F1] dark:bg-teal-950/60 text-[#004D40] dark:text-teal-100 border-t-2 border-t-[#00796B] border-b border-[#B2DFDB] dark:border-teal-900 flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="GovByte BD Logo"
            className="h-10 w-10 rounded-lg object-cover border border-[#80CBC4] dark:border-teal-700 shrink-0"
          />
          <div>
            <div className="font-bold text-sm leading-tight">GovByte BD</div>
            <div className="text-xs text-[#00695C] dark:text-teal-300">IT &amp; Grade 9–11 Prep</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Study &amp; Exams
          </div>
          {navItems.map(({ href, label, Icon }) => {
            const active = isNavActive(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors border ${
                  active
                    ? "bg-[#E0F2F1] border-[#80CBC4] text-[#00695C] dark:bg-teal-950/70 dark:border-teal-700 dark:text-teal-200"
                    : "border-transparent text-[var(--text-muted)] hover:bg-[#F0F7F6] dark:hover:bg-teal-950/30 hover:text-[#00695C] dark:hover:text-teal-200"
                }`}
              >
                <Icon fontSize="small" />
                <span>{label}</span>
              </Link>
            );
          })}

          {adminItems.length > 0 && (
            <>
              <div className="pt-5 px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Administration
              </div>
              {adminItems.map(({ href, label, Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors border ${
                      active
                        ? "bg-[#ECEFF1] border-[#B0BEC5] text-[#263238] dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                        : "border-transparent text-[var(--text-muted)] hover:bg-[#ECEFF1]/70 dark:hover:bg-slate-800/60 hover:text-[#263238] dark:hover:text-slate-100"
                    }`}
                  >
                    <Icon fontSize="small" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </>
          )}
        </nav>

        <div className="p-4 border-t border-[var(--border-subtle)] space-y-3">
          {user && (
            <div className="px-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold truncate">{user.name}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${roleBadge.cls}`}>
                  {roleBadge.label}
                </span>
              </div>
              <div className="text-xs text-[var(--text-muted)] font-mono-code mt-0.5">
                {user.mobileLocal}
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-medium hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <>
                  <LightModeIcon sx={{ fontSize: 16 }} /> Light Mode
                </>
              ) : (
                <>
                  <DarkModeIcon sx={{ fontSize: 16 }} /> Dark Mode
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
              title="Logout"
            >
              <LogoutIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 border-t-2 border-t-[#00796B] border-b border-[#B2DFDB] dark:border-slate-800 bg-[#E0F2F1] dark:bg-slate-900 text-[#004D40] dark:text-teal-100 px-4 py-3 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <img
            src="/logo.jpg"
            alt="GovByte BD Logo"
            className="h-8 w-8 rounded-lg object-cover border border-[#80CBC4] dark:border-teal-700 shrink-0"
          />
          <span className="font-bold text-sm">GovByte BD</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-[#80CBC4] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#00695C] dark:text-teal-200"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <LightModeIcon sx={{ fontSize: 18 }} />
            ) : (
              <DarkModeIcon sx={{ fontSize: 18 }} />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="p-2 rounded-lg border border-[#80CBC4] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#00695C] dark:text-teal-200"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? (
              <CloseIcon sx={{ fontSize: 18 }} />
            ) : (
              <MenuIcon sx={{ fontSize: 18 }} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#B2DFDB] dark:border-slate-800 bg-[var(--bg-card)] px-4 py-3 space-y-1">
          {[...navItems, ...adminItems].map(({ href, label, Icon }) => {
            const active = isNavActive(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold border ${
                  active
                    ? "bg-[#E0F2F1] border-[#80CBC4] text-[#00695C] dark:bg-teal-950/70 dark:border-teal-700 dark:text-teal-200"
                    : "border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <Icon fontSize="small" />
                {label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600"
          >
            <LogoutIcon fontSize="small" />
            Logout
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 min-w-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7">{children}</div>
      </main>
    </div>
  );
}
