"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/api";

interface UserCtx {
  user: { id: string; email: string };
  subscription: { plan: string; expires_at: string } | null;
  usage: { month: string; count: number; limit: number | null };
}

export default function SettingsPage() {
  const [ctx, setCtx] = useState<UserCtx | null>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    auth.me().then((res: any) => setCtx(res as UserCtx)).catch(() => {});
  }, []);

  if (!ctx) return null;

  const isPro = !!ctx.subscription;
  const plan = ctx.subscription?.plan ?? "free";
  const planLabel = plan === "free" ? "Free" : plan.replace(/_/g, " ");

  return (
    <div className="p-6 max-w-2xl">
      <h2 className="mb-6 text-xl font-bold text-white">Cài đặt tài khoản</h2>

      <div className="mb-4 rounded-2xl border border-white/10 bg-gray-900 p-5">
        <h3 className="mb-3 text-sm font-semibold text-gray-400 uppercase tracking-wider">Tài khoản</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white">{ctx.user.email}</span>
          <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${
            plan.includes("agency") ? "bg-amber-500/20 text-amber-400"
            : isPro ? "bg-emerald-500/20 text-emerald-400"
            : "bg-white/10 text-gray-400"
          }`}>
            {planLabel}
          </span>
        </div>
        {ctx.subscription && (
          <p className="mt-2 text-xs text-gray-500">
            Hết hạn: {new Date(ctx.subscription.expires_at).toLocaleDateString("vi-VN")}
          </p>
        )}
      </div>

      {ctx.usage.limit !== null && (
        <div className="mb-4 rounded-2xl border border-white/10 bg-gray-900 p-5">
          <h3 className="mb-3 text-sm font-semibold text-gray-400 uppercase tracking-wider">Sử dụng tháng này</h3>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-300">File đã dịch</span>
            <span className="text-sm font-bold text-white">{ctx.usage.count}/{ctx.usage.limit}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${Math.min((ctx.usage.count / (ctx.usage.limit ?? 1)) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {!isPro && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <h3 className="mb-2 font-bold text-white">Nâng cấp Pro</h3>
          <p className="mb-4 text-sm text-gray-400">Dịch không giới hạn, file lớn hơn, xử lý ưu tiên.</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { plan: "Pro Tháng", price: "79.000₫/tháng" },
              { plan: "Pro 6 Tháng", price: "399.000₫ (tiết kiệm 16%)" },
            ].map(p => (
              <div key={p.plan} className="rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-3 text-sm text-emerald-300">
                <div className="font-semibold">{p.plan}</div>
                <div className="text-xs text-emerald-400">{p.price}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Liên hệ{" "}
            <a href="https://aicoachtools.com" className="text-emerald-400 underline">AICoachTools</a>
            {" "}để thanh toán và kích hoạt.
          </p>
        </div>
      )}
    </div>
  );
}
