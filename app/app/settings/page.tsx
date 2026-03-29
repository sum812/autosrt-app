"use client";

import { useEffect, useState } from "react";
import { auth, payment, AUTOSRT_PLAN_CONFIG, type SrtPlan } from "@/lib/api";

interface UserCtx {
  user: { id: string; email: string };
  subscription: { plan: string; expires_at: string } | null;
  usage: { month: string; count: number; limit: number | null };
}

interface QrData {
  order_code: string;
  qr_url: string;
  amount: number;
  bank_info: { bank: string; account: string; content: string };
}

export default function SettingsPage() {
  const [ctx, setCtx] = useState<UserCtx | null>(null);
  const [modal, setModal] = useState<SrtPlan | null>(null);
  const [qrData, setQrData] = useState<QrData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    auth.me().then((res: any) => setCtx(res as UserCtx)).catch(() => {});
  }, []);

  async function handleBuy(e: React.FormEvent) {
    e.preventDefault();
    if (!modal) return;
    setLoading(true); setError("");
    try {
      const res = await payment.create(modal);
      setQrData(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!ctx) return null;

  const isPro = !!ctx.subscription;
  const plan = ctx.subscription?.plan ?? "free";
  const planLabel = plan === "free" ? "Free" : plan.replace(/_/g, " ");

  return (
    <div className="p-6 max-w-xl">
      <h2 className="mb-6 text-xl font-bold text-white">Cài đặt tài khoản</h2>

      {/* Account info */}
      <div className="mb-4 rounded-2xl border border-white/10 bg-gray-900 p-5">
        <h3 className="mb-3 text-sm font-semibold text-gray-400 uppercase tracking-wider">Tài khoản</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white">{ctx.user.email}</span>
          <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${
            isPro ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-gray-400"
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

      {/* Usage */}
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

      {/* Upgrade */}
      {!isPro && (
        <div className="rounded-2xl border border-emerald-500/30 bg-gray-900 p-5">
          <h3 className="mb-4 font-bold text-white">Nâng cấp Pro</h3>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {(Object.keys(AUTOSRT_PLAN_CONFIG) as SrtPlan[]).map((key) => {
              const cfg = AUTOSRT_PLAN_CONFIG[key];
              return (
                <button
                  key={key}
                  onClick={() => { setModal(key); setQrData(null); setError(""); }}
                  className={`relative rounded-xl border p-3 text-left transition-colors hover:border-emerald-400 ${
                    modal === key ? "border-emerald-500 bg-emerald-500/10" : "border-white/10 bg-white/5"
                  }`}
                >
                  {key === "srt_pro_6m" && (
                    <span className="absolute -top-2 right-3 rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-semibold text-white">
                      Tiết kiệm nhất
                    </span>
                  )}
                  <p className="text-xs font-semibold text-gray-300">{cfg.label}</p>
                  <p className="mt-1 text-base font-bold text-white">
                    {cfg.amount.toLocaleString("vi-VN")}đ
                  </p>
                </button>
              );
            })}
          </div>

          {modal && !qrData && (
            <form onSubmit={handleBuy} className="flex flex-col gap-3">
              {error && <p className="text-xs text-red-400">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
              >
                {loading ? "Đang tạo..." : `Thanh toán ${AUTOSRT_PLAN_CONFIG[modal].amount.toLocaleString("vi-VN")}đ →`}
              </button>
            </form>
          )}

          {qrData && (
            <div className="flex flex-col items-center gap-3">
              <img src={qrData.qr_url} alt="QR" className="h-48 w-48 rounded-xl border border-white/10" />
              <div className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                {[
                  ["Ngân hàng", qrData.bank_info.bank],
                  ["Số tài khoản", qrData.bank_info.account],
                  ["Số tiền", `${qrData.amount.toLocaleString("vi-VN")}đ`],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between py-1">
                    <span className="text-gray-500">{label}</span>
                    <span className="font-medium text-gray-200">{val}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-1">
                  <span className="text-gray-500">Nội dung CK</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-emerald-400">{qrData.bank_info.content}</span>
                    <button onClick={() => copy(qrData.bank_info.content)}
                      className="text-xs text-emerald-400 hover:underline">
                      {copied ? "✓" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-center text-xs text-gray-500">
                Sau thanh toán, gói sẽ được kích hoạt tự động qua email.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
