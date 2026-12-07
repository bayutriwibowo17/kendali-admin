# Kendali Admin — Docs per Milestone

> Cara pakai di Opencode: jangan tempel semua file sekaligus.
> Kerjakan SATU milestone, commit, baru lanjut ke milestone berikutnya.
> Perintah ke Opencode per milestone ada di bawah tiap file.

## Urutan Milestone

| # | Milestone | File | Commit |
|---|-----------|------|--------|
| M00 | Setup project, git, icon, mail log | `M00-setup.md` | `chore: setup Kendali Admin` |
| M01 | Layout & design system | `M01-layout-design-system.md` | `feat: layout & design system` |
| M02 | Component library — Form | `M02-component-library-form.md` | `feat: form components` |
| M03 | Component library — Data, feedback, action | `M03-component-library-data-feedback.md` | `feat: data & feedback components` |
| M04 | Auth manual core | `M04-auth-manual-core.md` | `feat: auth manual register login logout` |
| M05 | OTP verification email | `M05-otp-verification.md` | `feat: email OTP verification` |
| M06 | Forgot & reset password via OTP | `M06-forgot-reset-password.md` | `feat: forgot password via OTP` |
| M07 | Dashboard, Settings, showcase, final test | `M07-dashboard-settings-showcase-final.md` | `feat: dashboard settings showcase` |

## Aturan global (berlaku semua milestone)

- Nama produk: **Kendali**, bukan Nexus. Tagline: "Kendali — Kendalikan Bisnismu."
- Auth ONLY. Tanpa Product / Order / Customer / Users CRUD / Roles / Activity Log.
- Auth MANUAL tanpa package luar: no Fortify, Breeze, Jetstream, Sanctum, Spatie, OTP package.
  Laravel core saja: Auth, Hash, Mail, session, Eloquent.
- Stack: Laravel 12/13, PHP 8.4, MySQL, Inertia 2, React 19, TypeScript,
  Tailwind v4, shadcn/ui, Lucide, React Hook Form + Zod, Sonner, TanStack Table (hanya untuk DataTable generik).
- Gaya: minimal, simple, bold, modern. Inter/Geist, light zinc-50/white, dark zinc-950/zinc-900,
  navy #0F1E3D, blue #1E3A8A, teal #14B8A6. Radius card 10px, button 8px.
- Semua komponen generic, props-only, tidak hardcode data bisnis.
- Setiap milestone: kerjakan sampai acceptance criteria hijau, `npm run build` lolos,
  baru commit. Jangan loncat milestone. Jangan commit kode rusak.
- Pesan ke Opencode per milestone (copy-paste):

```
Baca docs/kendali-admin/M00-setup.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

Ganti `M00-setup.md` dengan file milestone berikutnya.

## File-file di project

```
kendali-admin/
  docs/kendali-admin/
    README.md
    M00-setup.md
    M01-layout-design-system.md
    M02-component-library-form.md
    M03-component-library-data-feedback.md
    M04-auth-manual-core.md
    M05-otp-verification.md
    M06-forgot-reset-password.md
    M07-dashboard-settings-showcase-final.md
  public/kendali-logo-k.webp
  public/kendali-icon-dark.webp
```
