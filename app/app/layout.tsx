"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { auth, clearToken } from "@/lib/api";

interface UserCtx {
  user: { id: string; email: string };
  subscription: { plan: string; expires_at: string } | null;
  usage: { month: string; count: number; limit: number | null };
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ctx, setCtx] = useState<UserCtx | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    auth.me().then((res: any) => setCtx(res as UserCtx))
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  async function handleLogout() {
    await auth.logout().catch(() => {});
    clearToken();
    router.push("/login");
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          <p className="text-sm text-gray-400">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!ctx) return null;

  const isPro = !!ctx.subscription;
  const plan = ctx.subscription?.plan ?? "free";
  const planLabel = plan === "free" ? "Free" : plan.replace(/_/g, " ");
  const planColor = plan.includes("agency")
    ? "bg-amber-500/20 text-amber-400"
    : isPro
    ? "bg-emerald-500/20 text-emerald-400"
    : "bg-white/10 text-gray-400";

  const navItems = [
    { href: "/app", label: "Dịch SRT", icon: "⟨/⟩" },
    { href: "/app/settings", label: "Cài đặt", icon: "⚙" },
  ];

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <aside className="flex w-56 shrink-0 flex-col bg-gray-900 border-r border-white/10">
        <div className="px-5 py-5 border-b border-white/10">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-sm font-bold shadow-lg">
              ⟨/⟩
            </div>
            <span className="font-bold text-white">Auto<span className="text-emerald-400">SRT</span></span>
          </a>
        </div>

        <nav className="flex flex-col gap-1 p-3 flex-1">
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                pathname === item.href
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-900/40"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${planColor}`}>
              {planLabel}
            </span>
            {!isPro && (
              <a
                href="/app/settings"
                className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-400 transition-colors"
              >
                Upgrade
              </a>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs text-gray-500 flex-1">{ctx.user.email}</p>
            <button
              onClick={handleLogout}
              className="shrink-0 rounded-lg border border-white/10 px-2 py-1 text-xs text-gray-500 hover:border-red-500/40 hover:text-red-400 transition-colors"
            >
              Thoát
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
