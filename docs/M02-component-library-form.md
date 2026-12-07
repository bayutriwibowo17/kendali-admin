# M02 — Component Library: Form

## Goal
Semua komponen form Kendali jadi dan reusable, dipakai nanti oleh halaman auth dan settings.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M02-component-library-form.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Install shadcn primitives untuk form: `button, input, input-otp, label, select, checkbox, switch, radio-group, textarea, form, tooltip, popover, calendar`.
   File di `resources/js/components/ui/` HANYA dari `npx shadcn@latest add`, jangan edit manual.
2. Buat di `resources/js/components/form/`:
   - `FormField.tsx`: label + input + error + hint, props `{label, error, hint, required, children}`
   - `TextInput.tsx`: wrapper Input, variant default/error/disabled, slot icon kiri
   - `PasswordInput.tsx`: toggle show/hide (eye icon), hint kekuatan password
   - `OtpInput.tsx`: 6 kotak InputOTP, auto-advance, backspace ke kotak sebelumnya, paste kode utuh, tampilkan countdown
   - `SelectField.tsx`: Select + label + error, props `{options: {value,label}[], placeholder}`
   - `CheckboxField.tsx`, `SwitchField.tsx`, `RadioField.tsx`, `TextareaField.tsx`
   - `DateField.tsx`: Calendar + Popover
   - `SearchInput.tsx`: icon search + tombol clear, debounce 300ms, props `{value, onChange, onClear}`
3. Semua form pakai React Hook Form + Zod di sisi frontend. Error dari backend (Inertia `errors`) harus tampil di bawah field yang bersangkutan.
4. Tambahkan contoh tiap komponen form ke halaman showcase `resources/js/pages/Components/Index.tsx` (buat file ini di milestone ini, isi dulu bagian Form saja, bagian lain diisi di M03/M07).

## Rules
- Pakai `cn()` untuk merge class, icon Lucide saja, tanpa emoji.
- Ada focus-visible ring, disabled state, aria-label.
- Semua komponen jalan di light/dark dan lebar 390px.
- Tidak ada komponen yang hardcode data Product / Order / User. Semua data via props.

## Do NOT do in this milestone
- Jangan buat halaman auth, DataTable, Card, Modal, atau halaman bisnis.
- Jangan buat model atau controller baru.

## Acceptance criteria
- Halaman `/components` menampilkan semua komponen form di atas dan bisa diisi/diklik.
- Error state terlihat jelas (border merah + pesan error).
- `npm run build` lolos.

## Commit
```
feat: form components
```
