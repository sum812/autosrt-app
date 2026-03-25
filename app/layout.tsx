import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoSRT — Dịch phụ đề SRT/VTT bằng AI",
  description: "Dịch file phụ đề .srt/.vtt sang tiếng Việt và nhiều ngôn ngữ khác bằng AI, nhanh chóng và tự nhiên.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
