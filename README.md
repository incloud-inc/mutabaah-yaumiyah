# Mutaba'ah Yaumiyah 🌙

Aplikasi **To-Do List Mutaba'ah Yaumiyah** (pelacak konsistensi ibadah & kebiasaan harian) dengan visual **Activity Heatmap**, pendekatan **Mobile-First**, penyimpanan lokal yang **offline-first**, **13 tema Open Color**, indikator **Kondisi Iman & Istiqomah**, serta **sinkronisasi opsional ke Google Drive pribadi** untuk berpindah perangkat.

> **Catatan migrasi:** tombol Export/Import JSON sudah dihapus secara sengaja. Backup dan migrasi antar perangkat kini menggunakan **Sinkronisasi Google Drive** (menu Cadangkan). Data tetap tersimpan di perangkat dan aplikasi tetap dapat dipakai tanpa akun Google.

---

## 📱 Fitur Utama

1. **13 Tema Open Color + 4 Mode Tampilan**
   - Palet standar [Open Color](https://yeun.github.io/open-color/): `gray`, `red`, `pink`, `grape`, `violet`, `indigo`, `blue`, `cyan`, `teal`, `green`, `lime`, `yellow`, `orange`.
   - Empat mode: **Terang**, **Gelap**, **Terang Tema**, dan **Gelap Tema**.
   - Mode "tema" mewarnai permukaan kartu dan canvas sesuai palet; mode "Gelap Tema" tetap gelap sungguhan (bukan kartu putih).

2. **Activity Heatmap**
   - Menampilkan seluruh riwayat amalan sejak bulan pertama penggunaan.
   - Level warna konsisten dari kurang (muda) ke penuh (pekat) di semua mode.
   - Penanda Ayyamul Bidh, hari besar Islam, hari ini, dan tanggal terpilih.
   - Dukungan swipe/drag horizontal, keyboard Enter/Space, dan pembaruan satu sel tanpa membangun ulang seluruh grid.

3. **Profil & Kondisi Iman**
   - Nama, handle, bio, foto profil, dan cover kustom (dikompresi di browser sebelum disimpan).
   - Status ruhiyah: **Istiqomah**, **Iman lagi naik**, **Iman lagi turun**, atau status kustom.
   - Metrik streak, aktivitas hari ini, dan total amalan.

4. **Daftar Amalan Lengkap**
   - 8 kategori: **Shalat**, **Tilawah**, **Puasa**, **Dzikir**, **Sosial**, **Jasadiyah**, **Fikriyah**, **Berkarya**.
   - Shalat fardhu dengan mode Sendiri / Berjama'ah / Jama'ah Tepat Waktu, rawatib, dan sunnah shalat.
   - Tilawah mandiri & bersama dalam satuan lembar.
   - Puasa Senin-Kamis, Ayyamul Bidh, Puasa Daud, qadha, dan puasa sunnah lain.
   - Tambah/hapus target amalan kustom untuk 5 kategori non-standar.

5. **Navigasi Tanggal & Review**
   - Pilih tanggal via tombol navigasi atau kalender.
   - Detail amalan per tanggal.
   - **Review Jujur 7 Hari** dengan ringkasan, tabel pencapaian, salin teks, dan unduh gambar 4:5.

6. **Offline-First & PWA**
   - Dapat dipasang ke layar utama (Add to Home Screen).
   - Service Worker menyimpan shell aplikasi; navigasi memakai network-first agar update deploy cepat terdeteksi, aset memakai stale-while-revalidate.
   - Tetap dapat dibuka saat offline setelah kunjungan pertama.

7. **Google Drive Sync (Opsional)**
   - Menghubungkan akun Google melalui Google Identity Services (OAuth token implicit flow).
   - File sinkronisasi disimpan di **appDataFolder** Google Drive pengguna (`mutabaah_yaumiyah_sync.json`), bukan di server aplikasi.
   - Smart merge riwayat, target amalan, profil, tanggal mulai, dan tema across-device.
   - Access token **hanya disimpan di memori**; token tidak pernah ditulis ke `localStorage`.
   - Sesi dapat dipulihkan secara silent saat aplikasi dibuka kembali; jika sesi berakhir, pengguna diminta menghubungkan ulang.

---

## 🔐 Privasi & Keamanan

- Tidak ada backend aplikasi, tidak ada database server, dan tidak ada pelacakan analytics.
- Data harian disimpan di `localStorage` perangkat.
- Google Drive bersifat opsional dan memakai penyimpanan pribadi pengguna. Aplikasi hanya meminta scope `drive.appdata` dan `drive.file`.
- Payload dari Google Drive divalidasi ketat sebelum digabung: tipe data, ID amalan, kategori, tanggal, ukuran gambar, jumlah task/hari, dan nilai tema.
- Semua teks dinamis di-escape sebelum masuk ke DOM.
- Modal memiliki focus trap, scroll lock, penutupan via `Escape`/backdrop, dan pengembalian fokus ke elemen pemicu.

---

## 📂 Struktur File

```text
mutabaah-yaumiyah/
├── index.html                 # Struktur antarmuka Mobile-First & modal
├── styles.css                 # Tema, heatmap, modal, & responsive layout
├── app.js                     # State, heatmap, review, tema, & Google Drive sync
├── sw.js                      # Service Worker (offline shell + update strategy)
├── manifest.json              # Manifest PWA
├── icons/                     # Ikon SVG & PNG
├── og-image.png               # Gambar preview sosial
├── qris.jpeg                  # Aset apresiasi creator
├── tests/static.test.js       # Tes statis tanpa build step
├── .github/workflows/ci.yml   # CI: syntax check + tes statis
├── LICENSE                    # MIT
└── README.md
```

---

## 🚀 Cara Menjalankan

### Opsi 1: Buka langsung
Buka `index.html` di browser modern (Chrome, Edge, Safari, Firefox, Brave). Beberapa fitur PWA/service worker memerlukan origin `http(s)`, bukan `file://`.

### Opsi 2: Server lokal
```bash
python -m http.server 8080
```
Lalu buka `http://localhost:8080`. Untuk mengakses dari HP di Wi-Fi yang sama, gunakan `http://192.168.x.x:8080`.

### Opsi 3: Deploy statis
Aplikasi dapat di-deploy ke Vercel, Netlify, GitHub Pages, atau static host lain tanpa konfigurasi build. Deploy production saat ini: <https://mutabaah-yaumiyah-one.vercel.app/>.

---

## ☁️ Cara Kerja Sinkronisasi Google Drive

1. Buka menu **Cadangkan** di navigasi bawah.
2. Klik **Hubungkan**, pilih akun Google, dan setujui akses Drive.
3. Sinkronisasi awal berjalan otomatis. Tombol **Sinkronkan** tersedia untuk sinkronisasi manual.
4. Saat aplikasi dibuka di perangkat lain, hubungkan akun Google yang sama. Data akan digabung (bukan ditimpa mentah):
   - Riwayat per tanggal digabung; mode shalat terbaik dan jumlah tilawah terbesar dipilih.
   - Target amalan digabung berdasarkan ID unik.
   - Profil kustom dipertahankan.
   - Tanggal mulai terawal dipakai agar heatmap tetap lengkap.
   - Tema dengan timestamp terbaru menang.
5. Tombol **Putuskan** hanya memutus sesi OAuth di perangkat; file di Drive tidak dihapus.

### Format payload Drive
```json
{
  "version": "2.0",
  "updatedAt": "2026-12-12T08:00:00.000Z",
  "firstUseDate": "2026-01-01",
  "profile": {
    "name": "Hamba Allah",
    "handle": "mutabaah_warrior",
    "bio": "...",
    "status": "Istiqomah",
    "hasCustomAvatar": true,
    "avatar": "data:image/jpeg;base64,..."
  },
  "theme": { "color": "orange", "mode": "theme-dark" },
  "themeUpdatedAt": 1765526400000,
  "tasks": [
    { "id": "task-dzikir-pagi", "title": "Dzikir Pagi", "category": "Dzikir", "desc": "..." }
  ],
  "history": {
    "2026-12-12": ["fardhu-subuh-jamaah", "tilawah-mandiri-4"]
  }
}
```

Data lama yang masih memakai format ID tilawah lama (`tilawah-lembar-*`, `tilawah-N-lembar`) tetap dibaca dan dimigrasikan saat merge.

---

## 🧪 Pengembangan & Tes

Tidak ada build step. Semua file adalah aset statis. Untuk memeriksa sintaks dan invarian proyek:

```bash
npm test
```

Perintah tersebut menjalankan `node --check` untuk `app.js`/`sw.js` serta tes statis di `tests/static.test.js` (memastikan tidak ada referensi Export/Import yang tertinggal, metadata sosial valid, SW memakai versi cache baru, dan pola keamanan tetap diterapkan).

CI GitHub Actions menjalankan pemeriksaan yang sama pada setiap push dan pull request ke `main`.

---

## 📄 Lisensi

Dirilis di bawah [MIT License](LICENSE).
