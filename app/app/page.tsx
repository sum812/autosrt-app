"use client";

import { useState, useRef } from "react";
import { srt, type TranslateInput, type SrtStyle, type SrtLanguage } from "@/lib/api";

const LANGUAGES: { value: SrtLanguage; label: string; flag: string }[] = [
  { value: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  { value: "en", label: "English", flag: "🇺🇸" },
  { value: "zh", label: "中文", flag: "🇨🇳" },
  { value: "ko", label: "한국어", flag: "🇰🇷" },
  { value: "ja", label: "日本語", flag: "🇯🇵" },
  { value: "th", label: "ภาษาไทย", flag: "🇹🇭" },
  { value: "id", label: "Indonesia", flag: "🇮🇩" },
];

const STYLES: { value: SrtStyle; label: string; icon: string; desc: string }[] = [
  { value: "natural", label: "Tự nhiên", icon: "💬", desc: "Trôi chảy như bản xứ" },
  { value: "gaming", label: "Gaming", icon: "🎮", desc: "Giữ buff, nerf, boss..." },
  { value: "formal", label: "Trang trọng", icon: "📋", desc: "Tài liệu, kinh doanh" },
  { value: "casual", label: "Vlog", icon: "🎬", desc: "Thân thiện, trẻ trung" },
];

export default function TranslatePage() {
  const [file, setFile] = useState<File | null>(null);
  const [content, setContent] = useState("");
  const [input, setInput] = useState<Omit<TranslateInput, "content">>({
    sourceLang: "auto",
    targetLang: "vi",
    style: "natural",
    customTerms: "",
    filterSensitive: false,
  });
  const [result, setResult] = useState<{ srt: string; blockCount: number; usage: { count: number; limit: number | null } } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.name.endsWith(".srt") && !f.name.endsWith(".vtt")) {
      setError("Chỉ hỗ trợ file .srt hoặc .vtt");
      return;
    }
    setFile(f);
    setError("");
    setResult(null);
    const reader = new FileReader();
    reader.onload = (ev) => setContent(ev.target?.result as string ?? "");
    reader.readAsText(f, "utf-8");
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) {
      const fakeEvent = { target: { files: [f] } } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleFileChange(fakeEvent);
    }
  }

  async function handleTranslate() {
    if (!content.trim()) { setError("Vui lòng chọn file .srt/.vtt"); return; }
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await srt.translate({ content, ...input });
      setResult(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  }

  function handleDownload() {
    if (!result || !file) return;
    const blob = new Blob([result.srt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name.replace(/\.(srt|vtt)$/i, `_${input.targetLang}.srt`);
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex h-full">
      {/* ── Input panel ── */}
      <div className="w-72 shrink-0 overflow-auto border-r border-white/10 bg-gray-900 flex flex-col">
        <div className="border-b border-white/10 px-5 py-4">
          <h2 className="font-bold text-white">Dịch phụ đề</h2>
          <p className="mt-0.5 text-xs text-gray-500">Upload file SRT/VTT — AI dịch ngay</p>
        </div>

        <div className="flex flex-col gap-5 p-5 flex-1">
          {/* File upload */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
              File phụ đề <span className="text-red-400 normal-case">*</span>
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={e => e.preventDefault()}
              className={`cursor-pointer rounded-xl border-2 border-dashed p-4 text-center transition-all ${
                file
                  ? "border-emerald-500/50 bg-emerald-500/10"
                  : "border-white/20 bg-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/5"
              }`}
            >
              {file ? (
                <div>
                  <p className="text-xs font-semibold text-emerald-400">✓ {file.name}</p>
                  <p className="mt-0.5 text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              ) : (
                <div>
                  <p className="text-2xl mb-1">📂</p>
                  <p className="text-xs text-gray-400">Kéo thả hoặc click để chọn</p>
                  <p className="mt-1 text-xs text-gray-600">.srt / .vtt</p>
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept=".srt,.vtt" onChange={handleFileChange} className="hidden" />
          </div>

          {/* Target language */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">Dịch sang</label>
            <div className="grid grid-cols-2 gap-1.5">
              {LANGUAGES.map(l => (
                <button
                  key={l.value}
                  type="button"
                  onClick={() => setInput(p => ({ ...p, targetLang: l.value }))}
                  className={`rounded-xl border px-2.5 py-2 text-left text-xs transition-all ${
                    input.targetLang === l.value
                      ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                      : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Style */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">Phong cách</label>
            <div className="grid grid-cols-2 gap-1.5">
              {STYLES.map(s => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setInput(p => ({ ...p, style: s.value }))}
                  className={`rounded-xl border px-2.5 py-2.5 text-left text-xs transition-all ${
                    input.style === s.value
                      ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                      : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <div className="font-semibold">{s.icon} {s.label}</div>
                  <div className="mt-0.5 text-gray-500 text-[10px]">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Advanced */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(p => !p)}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              <span className={`transition-transform ${showAdvanced ? "rotate-90" : ""}`}>▶</span>
              Tuỳ chọn nâng cao
            </button>
            {showAdvanced && (
              <div className="mt-3 flex flex-col gap-3">
                <div>
                  <label className="mb-1 block text-xs text-gray-500">Từ khóa/tên riêng không dịch</label>
                  <textarea
                    value={input.customTerms}
                    onChange={e => setInput(p => ({ ...p, customTerms: e.target.value }))}
                    placeholder={"David=Quân\nkill=hạ gục"}
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-gray-300 outline-none focus:border-emerald-500/50 placeholder-gray-600"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={input.filterSensitive}
                    onChange={e => setInput(p => ({ ...p, filterSensitive: e.target.checked }))}
                    className="rounded accent-emerald-500"
                  />
                  <span className="text-xs text-gray-400">Lọc từ nhạy cảm (an toàn kênh)</span>
                </label>
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
              {error}
              {error.includes("Nâng cấp") && (
                <a href="/app/settings" className="ml-1 font-semibold underline">→ Upgrade</a>
              )}
            </div>
          )}

          <button
            onClick={handleTranslate}
            disabled={loading || !file}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-3.5 text-sm font-semibold text-white hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 transition-all shadow-lg shadow-emerald-900/30"
          >
            {loading ? (
              <><div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Đang dịch...</>
            ) : (
              <>⟨/⟩ Dịch ngay</>
            )}
          </button>
        </div>
      </div>

      {/* ── Output panel ── */}
      <div className="flex-1 overflow-auto bg-gray-950">
        {!result && !loading && (
          <div className="flex h-full flex-col items-center justify-center text-center px-8">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-900 border border-white/10 text-3xl">
              ⟨/⟩
            </div>
            <p className="text-base font-semibold text-white">Sẵn sàng dịch phụ đề</p>
            <p className="mt-2 text-sm text-gray-500 max-w-xs">
              Chọn file .srt hoặc .vtt bên trái, cài đặt ngôn ngữ và phong cách, rồi nhấn Dịch ngay
            </p>
          </div>
        )}

        {loading && (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <div className="absolute h-16 w-16 animate-spin rounded-full border-2 border-emerald-900 border-t-emerald-500" />
              <span className="text-xl">⟨/⟩</span>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-white">AI đang dịch phụ đề...</p>
              <p className="mt-1 text-xs text-gray-500">Thường mất 5–15 giây tùy số dòng</p>
            </div>
          </div>
        )}

        {result && (
          <div className="p-6 flex flex-col gap-4 max-w-4xl">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white">Dịch hoàn tất</h3>
                <p className="mt-0.5 text-xs text-gray-500">{result.blockCount} dòng phụ đề đã được dịch</p>
              </div>
              <div className="flex items-center gap-3">
                {result.usage.limit !== null && (
                  <span className="text-xs text-gray-500 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1">
                    {result.usage.count}/{result.usage.limit} file tháng này
                  </span>
                )}
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-900/30"
                >
                  📥 Tải về .srt
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="rounded-2xl border border-white/10 bg-gray-900 overflow-hidden">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 bg-white/5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-xs text-emerald-400">⟨/⟩</span>
                  <h4 className="font-semibold text-sm text-white">Xem trước</h4>
                  <span className="text-xs text-gray-500">{result.blockCount} blocks</span>
                </div>
              </div>
              <div className="p-5">
                <pre className="whitespace-pre-wrap text-xs leading-relaxed text-gray-300 font-mono max-h-96 overflow-auto">
                  {result.srt.slice(0, 2000)}{result.srt.length > 2000 ? "\n\n... (xem toàn bộ khi tải về)" : ""}
                </pre>
              </div>
            </div>

            {/* Usage warning */}
            {result.usage.limit !== null && result.usage.count >= result.usage.limit && (
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-400">
                Bạn đã dùng hết lượt miễn phí tháng này.{" "}
                <a href="/app/settings" className="font-semibold underline">Nâng cấp để dùng không giới hạn →</a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
