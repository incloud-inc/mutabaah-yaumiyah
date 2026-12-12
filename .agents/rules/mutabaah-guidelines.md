---
description: Panduan arsitektur, keamanan, dan desain antarmuka Mutaba'ah Yaumiyah.
always_on: true
---

# Mutaba'ah Yaumiyah Development Guidelines

Dokumen ini memuat aturan dasar (*invariants*) dan standar pengembangan aplikasi **Mutaba'ah Yaumiyah**:

1. **100% 2D Flat Vector Icons (Larangan 3D Emoji)**:
   - Seluruh icon antarmuka wajib menggunakan SVG 2D dengan path/stroke bersih.
   - Jangan pernah menggunakan emoji 3D atau icon api/flame pada penghitung hari beruntun (streak) maupun tombol lainnya.

2. **13 Palet Warna Open Color & Sinkronisasi Kurang -> Penuh**:
   - Skema warna aplikasi berbasis pada 13 rumpun palet [Open Color](https://yeun.github.io/open-color/): `gray`, `red`, `pink`, `grape`, `violet`, `indigo`, `blue`, `cyan`, `teal`, `green`, `lime`, `yellow`, `orange`.
   - **Tingkatan Heatmap (Kurang -> Penuh)**: Wajib disamakan arah logikanya antara mode terang dan gelap: Level 1 menggunakan shade muda (`c[1]`) dan Level 4 menggunakan shade tua/pekat (`c[7]`), sehingga informatif dan konsisten saat berpindah mode.
   - **Empat mode tampilan**: `light` (canvas `#f8f9fa`, kartu `#ffffff`), `dark` (canvas `#0c0e12`, kartu `#15181e`), `theme-light`, dan `theme-dark`.
   - `theme-dark` harus tetap **gelap sungguhan** dengan tint palet, bukan kartu putih. Jangan menambahkan `body.mode-theme-dark` ke aturan CSS yang memaksa latar putih.

3. **Struktur Modal Bebas Double-Scroll & Scrollbar Tersembunyi**:
   - Wadah scroll vertikal pada modal sheet (`.modal-sheet`) adalah single-scroll tanpa scroll ganda.
   - Penanda scrollbar (track & thumb) disembunyikan (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`), dengan scroll yang tetap berjalan mulus (`-webkit-overflow-scrolling: touch; scroll-behavior: smooth`).
   - Saat modal terbuka, `body` mendapat kelas `modal-open` (scroll lock) dan fokus keyboard terperangkap di dalam dialog. Fokus dikembalikan ke elemen pemicu saat modal ditutup.

4. **Keamanan & Sanitasi String Input (Mitigasi Stored XSS)**:
   - Setiap teks dinamis yang bersumber dari pengguna atau data cloud (`task.title`, `task.desc`, nama, bio, status custom, pesan toast) wajib disanitasi menggunakan helper `this.escapeHtml()` sebelum diinterpolasi ke DOM atau gunakan properti `textContent`.
   - Nilai yang masuk ke atribut HTML (termasuk `data-task-id`, `data-id`, dan `aria-label`) juga wajib di-escape.
   - **Google Drive adalah satu-satunya jalur backup/migrasi.** Fitur Export/Import JSON sengaja dihapus; jangan mengembalikannya tanpa keputusan produk baru.
   - Payload Google Drive wajib melewati `this.validateBackupSchema()` sebelum merge. Validasi mencakup tipe data, ID unik dengan pola `^[A-Za-z0-9_-]{1,64}$`, kategori yang diizinkan, tanggal valid, batas ukuran gambar, batas jumlah task/hari, dan nilai tema.
   - Access token OAuth hanya boleh berada di memori. Jangan pernah menyimpan token di `localStorage`; konfigurasi non-sensitif disimpan di `GDRIVE_CONFIG_KEY`.

5. **Ergonomi Layar Sentuh & Aksesibilitas (WCAG 2.1 AA)**:
   - Sel heatmap berukuran 18px dengan pitch 22px. Tinggi `.heatmap-days-legend` wajib disamakan dengan grid (7 × 18px + 6 × 4px gap = 150px), dan label Ahd/Sel/Kam/Sab diposisikan pada baris grid 1/3/5/7 agar tetap sejajar.
   - Seluruh dialog modal wajib menyertakan `role="dialog"`, `aria-modal="true"`, dan `aria-labelledby`.
   - Seluruh tombol berbasis icon wajib menyertakan atribut `aria-label`.
   - Dukung tombol `Escape` untuk menutup modal, focus trap saat modal terbuka, navigasi keyboard (Enter/Space pada sel heatmap dan checklist), dan jangan menonaktifkan zoom browser (`user-scalable=no`/`maximum-scale=1`).
   - Area sentuh minimal 44px untuk tombol utama.

6. **Arsitektur Offline-First & Google Drive Opsional**:
   - Aplikasi berjalan 100% di sisi klien tanpa backend aplikasi, tanpa login wajib, dan tanpa database server.
   - Data harian tersimpan di `localStorage`; Google Drive hanya dipakai jika pengguna menghubungkan akunnya, dan file disimpan di `appDataFolder` pribadi pengguna.
   - Semua aset PWA disimpan secara lokal dan didukung precache Service Worker (`sw.js`).
   - Service Worker memakai **network-first untuk navigasi** (agar deploy baru cepat terdeteksi) dan **stale-while-revalidate untuk aset statis** (agar offline tetap cepat). Naikkan `CACHE_NAME` setiap ada perubahan strategi/aset inti.
   - Sinkronisasi otomatis tidak boleh menimpa data secara buta: gunakan smart merge dan hentikan sinkronisasi jika payload cloud tidak valid/rusak.

7. **Kualitas & Perawatan**:
   - Jangan menambahkan build step. Proyek ini sengaja berupa HTML/CSS/JS statis.
   - Jalankan `npm test` sebelum commit (syntax check + tes statis).
   - Jaga `sw.js`, `manifest.json`, `index.html`, dan daftar aset tetap sinkron saat menambah/menghapus file.
   - Dokumentasi (`README.md`) harus mencerminkan perilaku nyata: 8 kategori, 4 mode tema, Google Drive sync, dan tidak adanya Export/Import JSON.
