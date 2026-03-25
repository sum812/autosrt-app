"use client";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-sm font-bold shadow-lg">
            ⟨/⟩
          </div>
          <span className="font-bold text-white">Auto<span className="text-emerald-400">SRT</span></span>
        </a>
        <a
          href="/login"
          className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400 transition-colors"
        >
          Dùng miễn phí →
        </a>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
            ⟨/⟩ Powered by Gemini AI
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-6xl">
            Dịch phụ đề<br />
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              .SRT / .VTT bằng AI
            </span>
          </h1>
          <p className="mb-10 text-lg text-gray-400 max-w-2xl mx-auto">
            Upload file phụ đề — AI dịch sang tiếng Việt (hoặc 6 ngôn ngữ khác) trong vài giây.
            Tự nhiên như người bản xứ, giữ đúng timestamp.
          </p>

          {/* Stats */}
          <div className="mb-10 flex flex-wrap justify-center gap-6 text-sm">
            {[
              { icon: "⚡", label: "Vài giây/file" },
              { icon: "🌐", label: "7 ngôn ngữ" },
              { icon: "🎮", label: "Hỗ trợ Gaming / Vlog" },
              { icon: "🛡️", label: "Lọc từ nhạy cảm" },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2">
                <span>{s.icon}</span>
                <span className="text-gray-300">{s.label}</span>
              </div>
            ))}
          </div>

          <a
            href="/login"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-emerald-900/40 hover:from-emerald-400 hover:to-teal-400 transition-all"
          >
            Dùng miễn phí — 5 file/tháng →
          </a>
        </div>
      </div>

      {/* Mock preview */}
      <div className="mx-auto max-w-3xl px-6 pb-20">
        <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden shadow-2xl">
          <div className="border-b border-white/10 bg-white/5 px-5 py-3 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/60" />
            <span className="ml-3 text-xs text-gray-500">subtitle_en.srt → tiếng Việt</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-white/10">
            <div className="p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Gốc (EN)</p>
              <div className="space-y-2 font-mono text-xs text-gray-400">
                <div><span className="text-gray-600">1</span><br/><span className="text-gray-600">00:00:01,000 → 00:00:03,500</span><br/><span className="text-gray-300">Hello everyone, welcome back</span></div>
                <div><span className="text-gray-600">2</span><br/><span className="text-gray-600">00:00:04,000 → 00:00:06,500</span><br/><span className="text-gray-300">to my channel today we&apos;re going</span></div>
                <div><span className="text-gray-600">3</span><br/><span className="text-gray-600">00:00:07,000 → 00:00:09,000</span><br/><span className="text-gray-300">to talk about affiliate marketing</span></div>
              </div>
            </div>
            <div className="p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-500">Đã dịch (VI)</p>
              <div className="space-y-2 font-mono text-xs text-gray-400">
                <div><span className="text-gray-600">1</span><br/><span className="text-gray-600">00:00:01,000 → 00:00:03,500</span><br/><span className="text-emerald-300">Chào mọi người, chào mừng trở lại</span></div>
                <div><span className="text-gray-600">2</span><br/><span className="text-gray-600">00:00:04,000 → 00:00:06,500</span><br/><span className="text-emerald-300">với kênh của mình, hôm nay chúng ta sẽ</span></div>
                <div><span className="text-gray-600">3</span><br/><span className="text-gray-600">00:00:07,000 → 00:00:09,000</span><br/><span className="text-emerald-300">nói về affiliate marketing</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="border-t border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-12 text-center text-2xl font-bold">Tính năng nổi bật</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "🌐", color: "emerald", title: "7 ngôn ngữ", desc: "VI, EN, ZH, KO, JA, TH, ID — dịch qua lại thoải mái" },
              { icon: "🎮", color: "violet", title: "Phong cách Gaming", desc: "Giữ nguyên buff, nerf, HP, boss... không dịch nhầm" },
              { icon: "🛡️", color: "amber", title: "Lọc từ nhạy cảm", desc: "Tự động thay kill→hạ gục, giúp kênh an toàn kiếm tiền" },
              { icon: "📋", color: "blue", title: "Custom thuật ngữ", desc: "Định nghĩa từ riêng: David=Quân, không bị dịch sai" },
              { icon: "⚡", color: "emerald", title: "Xử lý hàng loạt", desc: "File 2000 dòng xử lý theo batch, không timeout" },
              { icon: "📥", color: "teal", title: "Download ngay", desc: "Nhận file .srt đã dịch, giữ nguyên timestamp chuẩn" },
            ].map(f => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-3 text-2xl">{f.icon}</div>
                <h3 className="mb-1 font-semibold text-white">{f.title}</h3>
                <p className="text-sm text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-3 text-center text-2xl font-bold">Bảng giá</h2>
          <p className="mb-12 text-center text-gray-400">Dùng thử miễn phí, nâng cấp khi cần nhiều hơn</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { plan: "Free", price: "0₫", period: "mãi mãi", features: ["5 file/tháng", "File tối đa 500 dòng", "Tất cả ngôn ngữ", "Tất cả phong cách"], cta: "Dùng miễn phí", highlight: false },
              { plan: "Pro", price: "79.000₫", period: "/tháng", features: ["Không giới hạn file", "File tối đa 2000 dòng", "Xử lý ưu tiên", "Lịch sử dịch 90 ngày"], cta: "Nâng cấp Pro", highlight: true },
              { plan: "Agency", price: "199.000₫", period: "/tháng", features: ["Không giới hạn", "File không giới hạn kích thước", "Batch nhiều file", "3 tài khoản thành viên"], cta: "Nâng cấp Agency", highlight: false },
            ].map(p => (
              <div key={p.plan} className={`rounded-2xl border p-6 flex flex-col ${p.highlight ? "border-emerald-500 bg-emerald-500/10" : "border-white/10 bg-white/5"}`}>
                <h3 className="mb-1 font-bold text-lg">{p.plan}</h3>
                <div className="mb-4">
                  <span className="text-2xl font-extrabold">{p.price}</span>
                  <span className="text-gray-400 text-sm">{p.period}</span>
                </div>
                <ul className="mb-6 flex-1 space-y-2">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="text-emerald-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/login"
                  className={`rounded-xl py-2.5 text-center text-sm font-semibold transition-colors ${p.highlight ? "bg-emerald-500 text-white hover:bg-emerald-400" : "border border-white/20 text-white hover:bg-white/10"}`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 py-8 text-center text-xs text-gray-600">
        AutoSRT · by{" "}
        <a href="https://aicoachtools.com" className="text-gray-500 hover:text-white transition-colors">
          AICoachTools
        </a>
        {" "}· Powered by Gemini
      </div>
    </div>
  );
}
