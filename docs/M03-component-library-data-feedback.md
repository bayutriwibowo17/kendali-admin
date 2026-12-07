# M03 — Component Library: Data, Feedback, Action

## Goal
Sisa komponen library Kendali jadi: data display, feedback/overlay, dan action. Semua generic, props-only.

## Perintah ke Opencode
```
Baca docs/kendali-admin/M03-component-library-data-feedback.md dan kerjakan milestone itu sampai selesai,
lalu commit. Jangan kerjakan milestone lain dulu.
```

## Tasks
1. Install shadcn primitives: `card, table, dialog, alert-dialog, sheet, drawer, dropdown-menu, badge, avatar, separator, skeleton, sonner, tabs, pagination, command, toggle, accordion, collapsible, progress, scroll-area, slider, hover-card, breadcrumb`.
2. Buat di `resources/js/components/data/`:
   - `Card.tsx`: variant default/bordered/hover, props `{title, description, actions, children, footer}`
   - `StatCard.tsx`: props `{title, value, icon, trend, trendDirection, description}` — GENERIC, tanpa data bisnis hardcoded
   - `DataTable.tsx`: TanStack Table, GENERIC via props `{columns, data, total, page, perPage, onPageChange, onSearch, onSort, filters, loading}`. Wajib: search, sort, pagination server-side, checkbox pilih row, empty state, skeleton row, scroll horizontal di mobile
   - `Table.tsx`: wrapper shadcn Table untuk list sederhana
   - `StatusBadge.tsx`: props `{status}` -> map warna (active=teal, pending=amber, inactive=zinc, suspended=red, verified=blue), dot + teks
   - `Avatar.tsx`: gambar / fallback inisial, ukuran sm/md/lg
   - `Pagination.tsx`: props `{currentPage, totalPages, onChange}`
   - `Tabs.tsx`: wrapper shadcn Tabs
3. Buat di `resources/js/components/feedback/`:
   - `Modal.tsx`: Dialog, props `{open, onOpenChange, title, description, children, footer, size sm/md/lg}`
   - `ConfirmDialog.tsx`: AlertDialog, props `{open, title, description, confirmLabel, cancelLabel, onConfirm, loading, variant danger/default}`
   - `Drawer.tsx`: Sheet, props `{open, title, children, side left/right}`
   - `Alert.tsx`: variant success/warning/error/info, icon + tombol dismiss
   - `Spinner.tsx`, `Skeleton.tsx`: loading untuk button (spinner di dalam button + disabled) dan halaman/kartu/tabel
   - Toast: Sonner, helper success/error/info di `resources/js/lib/flash.ts`, otomatis dari flash Inertia
4. Buat di `resources/js/components/actions/`:
   - Button: variant default/secondary/outline/ghost/destructive/link, size sm/default/lg/icon, loading state
   - `RowActions.tsx`: DropdownMenu generic, props `{onEdit, onView, onDelete, extraActions[]}`
   - `CommandPalette.tsx` (Cmd+K), `CopyButton.tsx`, `DeleteButton.tsx` (pakai ConfirmDialog)
5. Lengkapi halaman showcase `resources/js/pages/Components/Index.tsx`: kelompokkan per kategori (Form, Data, Feedback, Action), tiap komponen ada label dan contoh interaktif dengan props dummy.

## Rules
- Token semantik saja, `cn()`, icon Lucide, tanpa emoji.
- Modal/drawer: Esc untuk tutup, focus ring, aria-label, disabled state jelas.
- Semua komponen jalan di light/dark dan lebar 390px, teks panjang ter-truncate.
- Tidak ada komponen yang hardcode data Product / Order / User.

## Do NOT do in this milestone
- Jangan buat halaman auth, dashboard isi, atau halaman bisnis (Users/Products/Orders).
- Jangan buat model/controller baru.

## Acceptance criteria
- Halaman `/components` menampilkan SEMUA komponen M02 + M03 dan semuanya bisa diklik/dibuka.
- DataTable generic bisa search/sort/pagination dengan data dummy via props.
- Modal, ConfirmDialog, Drawer bisa dibuka/ditutup, Esc jalan.
- `npm run build` lolos.

## Commit
```
feat: data & feedback components
```
