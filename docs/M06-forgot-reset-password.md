# M06 — Forgot & Reset Password via OTP

## Goal
Lupa password pakai OTP (bukan link reset) jalan penuh, aman, dan tidak membocorkan apakah email terdaftar.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M06-forgot-reset-password.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Alur (manual, tanpa package):
   - `POST /forgot-password {email}`: SELALU kembalikan pesan sukses yang sama: "Jika email terdaftar, kode OTP sudah dikirim" — jangan bocorkan apakah email ada. Jika user ada, generate OTP `purpose=password_reset` via OtpService (M05) dan kirim email.
   - Halaman `/forgot-password/verify`: OtpInput + countdown + resend (reuse komponen M02/M05).
   - `POST /forgot-password/verify {email, code}`: jika valid, buat token reset manual: random 60 karakter, simpan `Hash::make(token)` di `password_reset_tokens`, expired 15 menit, sekali pakai. Redirect ke `/reset-password?token=...`.
   - `POST /reset-password {token, email, password, password_confirmation}`: jika token valid dan belum expired, update password (`Hash::make`), hapus/invalidasi token + semua OTP untuk email itu, logout session lain, redirect `/login` + toast.
2. Controller: `app/Http/Controllers/Auth/ForgotPasswordOtpController.php`, `ResetPasswordOtpController.php`.
3. Form Request: `ForgotPasswordRequest`, `ResetPasswordRequest` (password min 8 + confirmed).
4. Halaman: `resources/js/pages/Auth/ForgotPassword.tsx`, `Auth/VerifyOtp.tsx` (reuse, beda purpose), `Auth/ResetPassword.tsx` (PasswordInput + konfirmasi).
5. Proteksi: throttle untuk request OTP dan verifikasi, token reset tidak boleh bisa dipakai 2x.

## Files
- `app/Http/Controllers/Auth/ForgotPasswordOtpController.php`, `ResetPasswordOtpController.php`
- `app/Http/Requests/Auth/ForgotPasswordRequest.php`, `ResetPasswordRequest.php`
- `resources/js/pages/Auth/ForgotPassword.tsx`, `Auth/ResetPassword.tsx`
- Migration `password_reset_tokens` jika belum ada (token hash, expires).

## Do NOT do in this milestone
- Jangan pakai link reset password Laravel bawaan / package.
- Jangan buat Users CRUD, Roles, Products, Orders.

## Acceptance criteria
- Minta OTP lupa password dengan email yang TIDAK terdaftar: pesan tetap sukses, tidak ada OTP terkirim, tidak bocor.
- Dengan email terdaftar: OTP terkirim -> verifikasi -> reset password -> login dengan password baru berhasil, password lama gagal.
- Token reset yang sama tidak bisa dipakai 2x. Token expired (>15 menit) gagal.
- Test Pest: alur forgot -> verify -> reset berhasil, token reuse gagal.

## Commit
```
feat: forgot password via OTP
```
