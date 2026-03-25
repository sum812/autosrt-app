"use client";

import { useState } from "react";
import { auth, setToken } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) { setError("Email không hợp lệ"); return; }
    setLoading(true); setError("");
    try {
      await auth.sendOtp(email);
      setStep("otp");
      setCountdown(60);
      const t = setInterval(() => setCountdown(c => { if (c <= 1) { clearInterval(t); return 0; } return c - 1; }), 1000);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (code.length !== 6) { setError("Nhập đủ 6 số"); return; }
    setLoading(true); setError("");
    try {
      const res = await auth.verifyOtp(email, code);
      setToken(res.token);
      router.push("/app");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Mã OTP không đúng");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left — branding */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-950 via-emerald-950 to-teal-950 px-12">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        {/* Glow */}
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur text-3xl font-bold text-white shadow-xl shadow-black/20 border border-white/10">
            ✦
          </div>
          <h1 className="mb-3 text-3xl font-extrabold text-white">AutoSRT</h1>
          <p className="mb-10 text-emerald-300 text-lg">Dịch phụ đề SRT/VTT bằng AI</p>

          <div className="flex flex-col gap-4 text-left">
            {[
              { icon: "⟨/⟩", title: "Upload .SRT / .VTT", desc: "Hỗ trợ cả hai định dạng phổ biến nhất" },
              { icon: "🌐", title: "7 ngôn ngữ", desc: "VI, EN, ZH, KO, JA, TH, ID" },
              { icon: "🎮", title: "Phong cách Gaming / Vlog", desc: "Giữ thuật ngữ, lọc từ nhạy cảm tự động" },
            ].map(f => (
              <div key={f.title} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                <span className="text-lg">{f.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{f.title}</p>
                  <p className="text-xs text-emerald-300">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs text-emerald-400">
            Powered by Gemini · by{" "}
            <a href="https://aicoachtools.com" className="text-emerald-300 hover:text-white transition-colors">
              AICoachTools
            </a>
          </p>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-white px-6 py-12">
        {/* Mobile logo */}
        <div className="mb-8 flex flex-col items-center lg:hidden">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xl font-bold shadow-lg shadow-violet-200">
            ✦
          </div>
          <h1 className="text-2xl font-bold text-gray-900">AutoSRT</h1>
          <p className="mt-1 text-sm text-gray-500">Dịch phụ đề SRT/VTT bằng AI</p>
        </div>

        <div className="w-full max-w-sm">
          {step === "email" ? (
            <div>
              <h2 className="mb-1 text-2xl font-bold text-gray-900">Đăng nhập</h2>
              <p className="mb-8 text-sm text-gray-500">
                Nhập email — chúng tôi sẽ gửi mã xác nhận 6 số.
              </p>
              <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    required
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-shadow"
                  />
                </div>
                {error && (
                  <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60 transition-colors shadow-md shadow-emerald-100"
                >
                  {loading ? (
                    <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Đang gửi...</>
                  ) : "Gửi mã xác nhận →"}
                </button>
              </form>
            </div>
          ) : (
            <div>
              <h2 className="mb-1 text-2xl font-bold text-gray-900">Nhập mã OTP</h2>
              <p className="mb-8 text-sm text-gray-500">
                Mã 6 số đã gửi đến{" "}
                <span className="font-semibold text-gray-800">{email}</span>
              </p>
              <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Mã xác nhận</label>
                  <input
                    type="text"
                    value={code}
                    onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="· · · · · ·"
                    maxLength={6}
                    autoFocus
                    className="w-full rounded-xl border border-gray-300 px-4 py-4 text-center text-3xl font-mono tracking-[0.6em] outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-shadow"
                  />
                </div>
                {error && (
                  <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60 transition-colors shadow-md shadow-emerald-100"
                >
                  {loading ? (
                    <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Đang xác nhận...</>
                  ) : "Xác nhận & Đăng nhập →"}
                </button>
                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-xs text-gray-400">Gửi lại sau {countdown}s</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => { setStep("email"); setCode(""); setError(""); }}
                      className="text-xs text-emerald-600 hover:underline"
                    >
                      Đổi email hoặc gửi lại mã
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          <p className="mt-8 text-center text-xs text-gray-400">
            Bằng cách đăng nhập, bạn đồng ý với{" "}
            <a href="https://aicoachtools.com" className="text-emerald-600 hover:underline">
              điều khoản sử dụng
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
