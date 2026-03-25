# autosrt-app

Next.js 15 static export — Web app cho AutoSRT (autosrt.aicoachtools.com).

## Deploy
```bash
npm install
npm run build
npx wrangler pages deploy out
```

## Cấu trúc
- `app/page.tsx` — landing page (dark emerald/teal theme)
- `app/login/page.tsx` — OTP login (reuse auth từ autocapcut-server)
- `app/app/layout.tsx` — sidebar layout
- `app/app/page.tsx` — translate UI (upload → config → download)
- `app/app/settings/page.tsx` — account + upgrade
- `lib/api.ts` — API client (auth + srt.translate)

## Flow
1. Upload file .srt hoặc .vtt (kéo thả hoặc click)
2. Chọn ngôn ngữ đích (7 ngôn ngữ: VI/EN/ZH/KO/JA/TH/ID)
3. Chọn phong cách: Tự nhiên / Gaming / Trang trọng / Vlog
4. Tuỳ chọn: custom terms, lọc từ nhạy cảm
5. Download file .srt đã dịch

## API Backend
`POST https://api.aicoachtools.com/api/v2/srt/translate`

## Giới hạn
- Free: 5 file/tháng, tối đa 2000 dòng/file
- Paid: không giới hạn

## Trạng thái
- Mới build, chưa test đầy đủ end-to-end
- Auth dùng chung hệ thống với AutoMeta (same OTP system)
- Payment chưa implement (settings page có placeholder)
