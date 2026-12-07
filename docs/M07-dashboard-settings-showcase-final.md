# M07 — Dashboard, Settings, Showcase, Final Test

## Goal
Template Kendali selesai dan bisa dijual sebagai starter auth: dashboard polos, settings, showcase komponen lengkap, semua test hijau.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M07-dashboard-settings-showcase-final.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Dashboard `resources/js/pages/Dashboard/Index.tsx` (protected, auth + verified):
   Welcome card + info user (nama, email, status terverifikasi), pakai Card + AppLayout.
   Tidak ada chart, tidak ada tabel Recent Orders, tidak ada data bisnis palsu.
   Sidebar menu HANYA: Dashboard, Settings, Components.
2. Settings `resources/js/pages/Settings/Index.tsx`:
   - Profil: ubah nama/email (Form Request `UpdateProfileRequest`, jika email berubah, `email_verified_at` jadi null dan kirim OTP lagi).
   - Ganti password: `ChangePasswordRequest` (password lama dicek `Hash::check`, password baru min 8 + confirmed).
   - Tampilan: toggle dark/light.
   - Toggle OTP login: `otp_login_enabled` boolean. Jika aktif, setelah cek password di login, kirim OTP `purpose=login_verify`, baru login setelah OTP lolos. Tambah checkbox "Remember this device 30 days" (signed cookie).
   - Controller: `app/Http/Controllers/Admin/SettingController.php` (satu-satunya controller admin di versi ini).
3. Showcase final `resources/js/pages/Components/Index.tsx`:
   Lengkapi semua kategori M02 + M03, tiap komponen ada label + contoh interaktif dummy.
   Route `/components` (protected). Ini halaman bukti library komponen lengkap.
4. Final check:
   - `composer install`, `npm install`, `php artisan migrate --seed` (seed Super Admin saja: admin@kendali.local).
   - `npm run build` lolos, tidak ada TypeScript error.
   - `php artisan test` (Pest) hijau: register -> OTP -> login, OTP salah/expired gagal, forgot OTP berhasil, user belum verifikasi tidak bisa akses dashboard, token reset tidak bisa dipakai 2x.
   - `php artisan route:list`: cek semua route ada dan tidak ada route mati.
   - Cek semua halaman di light/dark dan lebar 390px, tidak ada link mati.
   - `composer.json` TIDAK berisi fortify/breeze/jetstream/sanctum/spatie atau package OTP.

## Files
- `resources/js/pages/Dashboard/Index.tsx`, `Settings/Index.tsx`, `Components/Index.tsx`
- `app/Http/Controllers/Admin/SettingController.php`
- `app/Http/Requests/UpdateProfileRequest.php`, `ChangePasswordRequest.php`

## Do NOT do in this milestone
- Jangan tambah Users CRUD, Roles, Products, Orders, Activity Log — itu prompt lanjutan terpisah.
- Jangan tambah data dummy bisnis.

## Acceptance criteria
- Alur penuh jalan: register email asli -> OTP -> verifikasi -> login -> dashboard -> settings -> logout -> login lagi.
- Halaman `/components` menampilkan SEMUA komponen library dan semuanya berfungsi.
- Semua test Pest hijau, build lolos.
- Tidak ada dead link, tidak ada placeholder route, tidak ada dummy auth.
- Nama Kendali di semua tempat: logo, title, email, seeder. Tidak ada nama Nexus.

## Commit
```
feat: dashboard settings showcase
```

## Setelah M07 selesai
Template auth Kendali selesai. Milestone berikutnya (prompt terpisah, JANGAN dicampur ke docs ini):
- Users CRUD, Roles & Permissions, lalu Products/Orders — masing-masing jadi milestone sendiri.
