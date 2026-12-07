# M05 — OTP Verification Email

## Goal
Verifikasi email pakai OTP 6 digit manual jalan penuh: register -> kirim OTP -> verifikasi -> login.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M05-otp-verification.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Migration `otp_codes` (atau `email_verification_otps`): id, email, purpose (`register_verify | login_verify | password_reset`), `code_hash`, `expires_at`, `attempts`, `used_at`, created_at. Index email + purpose.
2. Service manual `app/Services/OtpService.php` (tanpa package):
   - `generate(email, purpose)`: `random_int(100000,999999)`, simpan HANYA `Hash::make(code)`, batalkan OTP aktif lama untuk email+purpose yang sama, `expires_at = now + 10 menit`, `attempts = 0`.
   - `verify(email, purpose, code)`: cek ada, belum expired, belum used, attempts < 5. Jika salah, attempts +1. Jika benar, tandai `used_at = now`.
   - `send(email, purpose)`: kirim via `Mail::to()->send(new OtpMail)` + queue.
   - Aturan: max 5x salah lalu kode hangus dan harus resend. Resend cooldown 60 detik. Rate limit max 5 request OTP per email per jam, max 10 per IP per jam.
3. Mail `app/Mail/OtpMail.php` + view email: brand Kendali, kode OTP besar, peringatan expired 10 menit, minimal dan bersih. Jangan log kode polos di mana pun.
4. Controller `app/Http/Controllers/Auth/VerifyOtpController.php`:
   - `POST /verify-email {email, code}`: jika valid, set `email_verified_at = now()`, tandai OTP used, login user, redirect `/dashboard` + toast "Email terverifikasi". Jika tidak valid/expired, kembalikan validation error, naikkan attempts.
   - `POST /verify-email/resend {email}`: hormati cooldown 60 detik.
5. Halaman `resources/js/pages/Auth/VerifyOtp.tsx`: pakai OtpInput (M02), auto-advance, paste kode utuh, countdown 10:00, tombol Resend disabled saat cooldown, pesan error untuk kode salah/expired/max attempts.
6. Hubungkan ke M04: setelah register, redirect ke `/verify-email?email=...`, jangan auto-login sebelum verifikasi. Saat login, jika user belum terverifikasi, generate OTP baru dan redirect ke `/verify-email`.
7. Proteksi route OTP dengan `throttle`.

## Files
- `app/Models/OtpCode.php`, `app/Services/OtpService.php`, `app/Mail/OtpMail.php`
- `app/Http/Controllers/Auth/VerifyOtpController.php`
- `resources/js/pages/Auth/VerifyOtp.tsx`
- `resources/views/emails/otp.blade.php`

## Do NOT do in this milestone
- Jangan buat forgot/reset password (itu M06).
- Jangan simpan OTP polos di DB/log. Jangan buat Users CRUD / Roles / Products.

## Acceptance criteria
- Register dengan email asli (atau `MAIL_MAILER=log` untuk tes) -> terima OTP 6 digit -> verifikasi -> login -> dashboard.
- OTP salah 5x: kode hangus, harus resend.
- OTP expired (>10 menit): gagal, harus resend.
- Resend sebelum 60 detik: ditolak.
- Test Pest: OTP benar lolos, OTP salah gagal, OTP expired gagal, user belum verifikasi tidak bisa akses dashboard.

## Commit
```
feat: email OTP verification
```
