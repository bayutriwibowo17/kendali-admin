# M01 — Layout & Design System

## Goal
Shell admin Kendali jadi: AppLayout, AuthLayout, Sidebar, Topbar, dark/light mode jalan di semua halaman.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M01-layout-design-system.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Set Tailwind v4 + design token: font Inter/Geist, body 14px, heading bold.
   Light: background zinc-50, surface white, text zinc-900, border zinc-200, primary zinc-900, accent blue #1E3A8A, teal #14B8A6, navy #0F1E3D.
   Dark: background zinc-950, surface zinc-900, text zinc-50.
   Radius: card 10px, button 8px. Soft shadow, no gradient, no kartun.
2. Buat `resources/js/layouts/AppLayout.tsx`: Sidebar + Topbar + main content, props `{children, title, breadcrumb}`.
3. Buat `resources/js/layouts/AuthLayout.tsx`: card di tengah, logo `/kendali-logo-k.webp`, panel brand di desktop, props `{children, title, subtitle}`.
4. Buat `resources/js/components/layout/Sidebar.tsx`: lebar 260px, collapsible ke icon-only, logo, grup menu, active state dari route saat ini, user card di bawah.
   Menu HANYA: Dashboard, Settings, Components. Tidak ada Users / Products / Orders.
5. Buat `resources/js/components/layout/Topbar.tsx`: search Cmd+K (Command, dummy dulu), toggle dark mode, bell notifikasi (dropdown dummy), avatar dropdown (Profile, Settings, Logout — Logout boleh dummy dulu, diaktifkan di M04).
6. Buat `resources/js/components/layout/PageHeader.tsx` (`{title, description, actions, breadcrumb}`), `Breadcrumb.tsx`, `EmptyState.tsx` (`{icon, title, description, action}`).
7. Dark mode: toggle di Topbar, tersimpan, tidak flicker saat reload. Semua halaman harus enak dibaca di light DAN dark, responsif, mobile sidebar jadi Sheet.

## Files
- `resources/css/app.css` (token Tailwind)
- `resources/js/layouts/AppLayout.tsx`, `resources/js/layouts/AuthLayout.tsx`
- `resources/js/components/layout/Sidebar.tsx`, `Topbar.tsx`, `PageHeader.tsx`, `Breadcrumb.tsx`, `EmptyState.tsx`
- `resources/js/lib/utils.ts` (`cn`)

## Do NOT do in this milestone
- Jangan buat halaman auth, dashboard isi, atau komponen form/data.
- Jangan buat menu Users / Products / Orders.

## Acceptance criteria
- Buka halaman dummy yang pakai AppLayout dan AuthLayout: sidebar, topbar, dark toggle jalan.
- Di lebar 390px sidebar jadi Sheet, tidak ada horizontal overflow.
- `npm run build` lolos, tidak ada TypeScript error.

## Commit
```
feat: layout & design system
```
