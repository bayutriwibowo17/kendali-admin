# M00 — Setup

## Goal
Project Kendali siap dikerjakan Opencode, git sudah jalan, icon sudah di tempat, mail untuk tes OTP sudah bisa log.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M00-setup.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Project sudah dibuat dengan `laravel new kendali-admin` (React + Inertia + TypeScript + Tailwind + shadcn).
   Jika belum, buat dulu, jangan lanjut sebelum ini beres.
2. Verifikasi stack: `php -v` (PHP 8.4), `node -v`, `composer -V`, `php -m | findstr sqlite` harus muncul `pdo_sqlite` dan `sqlite3`.
   Jika sqlite belum aktif, aktifkan `extension=pdo_sqlite` dan `extension=sqlite3` di `php.ini` dan set `extension_dir` ke path absolut per versi, contoh `C:\php\8.5\ext`.
3. Git: `git init`, branch `main`, commit awal. Buat repo GitHub **private** bernama `kendali-admin`, push.
   Jangan commit `.env`, `vendor/`, `node_modules/`, `database/database.sqlite`.
4. Icon: copy `kendali-logo-k.webp` dan `kendali-icon-dark.webp` ke `public/`.
   Referensi: `/kendali-logo-k.webp` dan `/kendali-icon-dark.webp`.
5. Install dependency: `composer install`, `npm install`.
6. `.env`: set `APP_NAME=Kendali`, `DB_CONNECTION=mysql` (isi kredensial MySQL lokal), `MAIL_MAILER=log` untuk tes awal.
   Jangan isi mail asli dulu. OTP akan terlihat di `storage/logs/laravel.log`.
7. Cek `php artisan --version` dan `npm run build` jalan tanpa error.

## Do NOT do in this milestone
- Jangan buat auth, layout, atau komponen apa pun.
- Jangan install Fortify, Breeze, Jetstream, Sanctum, Spatie, atau package OTP.
- Jangan buat model Product / Order / Customer.

## Acceptance criteria
- `php artisan --version` jalan, `npm run build` lolos.
- `git log` ada commit awal, remote GitHub private terhubung.
- File `public/kendali-logo-k.webp` dan `public/kendali-icon-dark.webp` ada.
- `php -m` menampilkan `pdo_sqlite` dan `sqlite3`.

## Commit
```
chore: setup Kendali Admin
```
