# R&F Princess Cove — 项目版 Landing Page

高转化率滨海住宅落地页 · 中英双语 · 官方实景图 · Flaticon 图标

## 运行

```powershell
cd C:\Users\User\Projects\rf-princess-cove-landing
npm run dev
```

浏览器打开 http://localhost:3000 · 右上角 **EN / 中文** 切换语言

## 必改

- `lib/whatsapp.ts` — WhatsApp 号码

## 改文案（中英）

- `lib/i18n/translations.ts` — 所有界面文字

## 改图片

- `data/images.ts` — 官方图 URL（来自 rfprincesscovejb.com）
- `data/units.ts` — 户型平面图与价格

## 改图标

- `components/ui/Flaticon.tsx` — Flaticon Uicons 类名映射
- CDN：`cdn-uicons.flaticon.com`（见 `app/layout.tsx`）

## 结构

```
lib/i18n/          双语文案 + LanguageProvider
data/images.ts     官方图片
data/units.ts      户型（官网定价参考）
components/sections/
components/units/UnitTabs.tsx
```
