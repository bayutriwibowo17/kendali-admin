# M04 — Auth Manual Core

## Goal
Register, login, logout manual jalan tanpa package auth apa pun. User bisa daftar dan masuk, session aman.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M04-auth-manual-core.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Auth manual — strict
- JANGAN install Fortify, Breeze, Jetstream, Sanctum, Spatie, atau package auth/OTP apa pun.
- Pakai Laravel core saja: `Auth`, `Hash`, `Mail`, session, Eloquent, Form Request, middleware.
- Semua logic auth harus terbaca di `app/Http/Controllers/Auth/` — tidak ada yang disembunyikan package.

## Tasks
1. Migration `users`: id, name, email unique, password, `email_verified_at` nullable, `otp_login_enabled` boolean default false, `status` active/suspended, timestamps.
2. Model `User` (satu-satunya model bisnis di milestone ini).
3. Form Request: `RegisterRequest` (name, email unique, password min 8 + confirmed), `LoginRequest` (email, password, remember).
4. Controller manual di `app/Http/Controllers/Auth/`:
   - `RegisteredUserController@store`: validate -> `Hash::make(password)` -> `User::create(email_verified_at=null)` -> JANGAN auto-login di sini (login setelah OTP lolos, di M05).
   - `LoginController@store`: validate -> cari user by email -> `Hash::check(password, user->password)` -> jika salah, error generik "Email atau password salah" -> jika `email_verified_at` null, kirim OTP (logic M05, panggil OtpService) dan redirect `/verify-email` -> jika terverifikasi, `Auth::login(user)` + `$request->session()->regenerate()` -> redirect `/dashboard`.
   - `LoginController@destroy` (logout): `Auth::logout()` + session invalidate + regenerate CSRF token.
5. Halaman Inertia (pakai komponen M02 + AuthLayout):
   - `Auth/Register.tsx`, `Auth/Login.tsx` (PasswordInput, remember checkbox, link ke register/forgot).
   - Validasi frontend Zod harus cocok dengan Form Request backend.
6. Route di `routes/web.php`: guest group untuk register/login, auth group untuk logout/dashboard.
7. Middleware manual `EnsureEmailVerifiedOtp`: user yang `email_verified_at` null diarahkan ke `/verify-email`. Lindungi route dashboard/settings dengan `['auth', 'verified']` (verified di sini = `email_verified_at` tidak null).

## Files
- `app/Models/User.php`, `app/Http/Controllers/Auth/RegisteredUserController.php`, `LoginController.php`
- `app/Http/Requests/Auth/RegisterRequest.php`, `LoginRequest.php`
- `app/Http/Middleware/EnsureEmailVerifiedOtp.php`
- `resources/js/pages/Auth/Register.tsx`, `Auth/Login.tsx`
- `routes/web.php`

## Do NOT do in this milestone
- Jangan buat OTP dulu (itu M05), jangan buat forgot password (M06).
- Jangan buat Users CRUD, Roles, Products, Orders.

## Acceptance criteria
- Register membuat user dengan `email_verified_at` null, lalu diarahkan ke halaman verify (halaman verify boleh placeholder dulu, diisi penuh di M05).
- Login dengan password salah: error generik, tidak bocor apakah email ada.
- Login user terverifikasi: masuk dashboard, session regenerate.
- Logout: session invalidate, tidak bisa akses `/dashboard` setelah logout (redirect ke login).
- `composer.json` TIDAK berisi fortify/breeze/jetstream/sanctum/spatie.
- Test Pest: register berhasil, login berhasil, login password salah gagal, guest tidak bisa akses dashboard.

## Commit
```
feat: auth manual register login logout
```
