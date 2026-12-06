---
title: Upload, Rapikan, dan Analisis Data
stage: 2
version: 0.5 (digabung dengan modul Membersihkan Data; satu contoh data mentah dengan 3 prompt: rapikan, analisis, grafik/laporan; bagian Coba ini per departemen)
tanggal: 2026-12-06
---

<p class="guide-hook">File Excel kiriman cabang jarang datang rapi: ribuan baris, format tanggal campur aduk, nama produk ditulis tiga cara berbeda. Dilihat sekilas saja sudah bikin pusing, apalagi dianalisis. File mentah seperti ini justru bisa langsung diberikan ke Claude, apa adanya.</p>

## File apa saja yang bisa dibawa ke Claude

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Spreadsheet</strong>
    <span class="desc">Excel (.xlsx) dan CSV, termasuk ekspor mentah dari sistem.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Dokumen</strong>
    <span class="desc">PDF, Word (.docx), dan file teks (.txt).</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Gambar</strong>
    <span class="desc">Foto, hasil scan, atau screenshot (JPG, PNG, WebP).</span>
  </div>
</div>

Satu chat bisa menerima sampai 20 file sekaligus. Kalau file Excel tidak bisa di-upload, fitur *Create and edit files* (pembuatan file) di akun mungkin belum aktif, jadi hubungi admin.

Yang terpenting: data yang terlihat berantakan dan membingungkan bagi mata manusia tetap bisa dibaca Claude baris per baris. Dari satu file mentah, Claude bisa diminta melakukan tiga hal berbeda:

<div class="flow-grid">
  <div class="flow-step">
    <span class="flow-num">01</span>
    <strong>Rapikan</strong>
    <span class="flow-desc">Samakan format, seragamkan nama, buang duplikat.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step">
    <span class="flow-num">02</span>
    <strong>Analisis</strong>
    <span class="flow-desc">Cari pola, bandingkan dengan target, tandai angka yang janggal.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step">
    <span class="flow-num">03</span>
    <strong>Visualkan</strong>
    <span class="flow-desc">Ubah jadi grafik, slide, atau laporan siap rapat.</span>
  </div>
</div>

## Contoh: satu file mentah, tiga hasil berbeda

Misalnya file `penjualan_showroom_okt.xlsx` (data contoh): rekap Oktober dari 8 showroom, sekitar 4.800 baris, diisi dengan cara yang berbeda-beda tiap showroom, plus sheet "Target" berisi target per showroom. Beberapa baris pertamanya seperti ini:

<div class="raw-table-wrap">
<table class="raw-table">
  <thead><tr><th>tanggal</th><th>showroom</th><th>produk</th><th>qty</th><th>total</th></tr></thead>
  <tbody>
    <tr><td>01/10/2026</td><td>Jakarta Barat</td><td>Kasur Queen Ortho</td><td>2</td><td>13.000.000</td></tr>
    <tr><td class="bad">2026-10-02</td><td class="bad">JAKBAR</td><td class="bad">QUEEN ORTHO 160</td><td>1</td><td class="bad">6500000</td></tr>
    <tr><td class="bad">3 Okt</td><td>Bandung</td><td class="bad">Ortho Q</td><td>1</td><td class="bad">Rp6,5jt</td></tr>
    <tr><td>03/10/2026</td><td>Bandung</td><td>Kasur Queen Ortho</td><td>1</td><td>6.500.000</td></tr>
    <tr><td>03/10/2026</td><td>Bandung</td><td>Kasur Queen Ortho</td><td>1</td><td>6.500.000</td></tr>
    <tr><td>04/10/2026</td><td>Surabaya</td><td>Kasur King Latex</td><td class="bad">-1</td><td>8.900.000</td></tr>
  </tbody>
</table>
</div>
<p class="raw-table-note"><span class="swatch"></span>Contoh masalah yang biasa terlewat: format tanggal dan angka campur, satu showroom dan produk ditulis beberapa cara, baris dobel, qty minus.</p>

Dari file yang sama, tiga prompt berikut menghasilkan tiga hasil yang berbeda. Semuanya memakai resep **Konteks**, **Tujuan**, **Format** dari modul [Menulis Prompt Terstruktur](guide.html?g=menulis-prompt-terstruktur).

<div class="chat-mockup">
  <span class="chat-label">1 · Rapikan</span>
  <span class="hl-yellow">Terlampir penjualan_showroom_okt.xlsx, data penjualan Oktober dari 8 showroom (data contoh). Formatnya berantakan karena tiap showroom mengisi dengan cara berbeda.</span>
  <span class="hl-green">Rapikan datanya: samakan format tanggal dan angka, seragamkan nama showroom dan produk, hapus baris yang dobel. Baris yang janggal jangan dihapus, cukup ditandai.</span>
  <span class="hl-pink">Berikan file Excel baru yang sudah rapi, plus satu sheet "Catatan" berisi daftar semua perubahan yang dilakukan.</span>
</div>

<div class="chat-mockup">
  <span class="chat-label">2 · Analisis</span>
  <span class="hl-yellow">Pakai data yang sudah dirapikan tadi. Target Oktober tiap showroom ada di sheet "Target".</span>
  <span class="hl-green">Bandingkan pencapaian tiap showroom, cari produk terlaris dan paling lambat, dan tandai angka yang tidak wajar, misalnya transaksi yang jauh di atas rata-rata atau qty minus.</span>
  <span class="hl-pink">Tulis 5 poin temuan utama, lalu satu tabel: Baris | Apa yang janggal | Kemungkinan penyebab.</span>
</div>

<div class="chat-mockup">
  <span class="chat-label">3 · Grafik dan laporan</span>
  <span class="hl-yellow">Temuan tadi akan dibawa ke rapat sales bulanan.</span>
  <span class="hl-green">Buat grafik omzet per showroom dibandingkan target, dan grafik tren penjualan per minggu.</span>
  <span class="hl-pink">Jadikan file PowerPoint, satu grafik per slide, dengan judul slide yang langsung menyebut temuannya.</span>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Tips: Claude sering menemukan yang terlewat</span>
    <p>Saat menganalisis, minta Claude secara khusus mencari <strong>anomali</strong>: angka yang terlalu tinggi atau terlalu rendah, tanggal di masa depan, diskon di luar kebiasaan, atau satu showroom yang polanya berbeda sendiri. Hal seperti ini mudah terlewat saat data dibaca manual ribuan baris.</p>
  </div>
</div>

## Langkah-langkah

1. Buka chat baru di claude.ai, klik tombol **+** di kotak chat, lalu pilih file dari komputer. File juga bisa langsung di-drag ke kotak chat.
2. Tunggu sampai upload selesai, lalu tulis prompt pertama: minta datanya dirapikan dulu, seperti contoh 1 di atas.
3. Download file hasilnya, buka, dan baca sheet "Catatan" untuk melihat apa saja yang diubah.
4. Lanjutkan di chat yang sama dengan prompt analisis, lalu prompt grafik. Claude masih mengingat datanya, jadi file tidak perlu di-upload ulang.
5. Ambil beberapa angka dari hasil akhir, lalu cocokkan dengan file asli sebelum dibagikan.

Perlu mengolah banyak file sekaligus, atau satu folder penuh? Daripada upload satu per satu, lihat modul berikutnya: [Memakai Claude Cowork](guide.html?g=memakai-claude-cowork).

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung memakai angka hasil Claude tanpa menghitung ulang satu angka pun sendiri.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Meminta rapikan, analisis, dan grafik sekaligus dalam satu prompt. Kerjakan bertahap supaya tiap hasil bisa dicek.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membiarkan Claude menghapus baris yang janggal. Minta ditandai saja, supaya keputusannya tetap di tangan sendiri.</p>
  </div>
</div>

## Bacaan Resmi

- [Unggah file ke Claude](https://support.claude.com/id/articles/8241126-unggah-file-ke-claude) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Buat dan edit file dengan Claude](https://support.claude.com/id/articles/12111783) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Upload satu file Excel yang sering dikerjakan (pakai data contoh), lalu ketik:</p>
    <p class="tryout-prompt">Jelaskan isi file ini, sebutkan data yang berantakan, dan usulkan cara merapikannya. Jangan ubah dulu.</p>
  </div>
  <p class="tryout-sub">Ide lain sesuai departemen:</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Upload daftar tagihan, minta dikelompokkan per umur piutang atau jatuh tempo.</li>
    <li><b>Corporate Finance</b> Upload data tagihan kartu kredit, minta dikelompokkan per jenis biaya dan perusahaan.</li>
    <li><b>Accounting</b> Upload mutasi bank dan buku besar contoh, minta daftar transaksi yang belum cocok.</li>
    <li><b>Tax</b> Upload data faktur penjualan dan faktur pajak, minta daftar selisih dan kemungkinan sebabnya.</li>
    <li><b>Internal Audit</b> Upload data akun sementara, minta ditandai saldo yang terbuka lebih dari 1 tahun.</li>
    <li><b>Purchasing</b> Upload 2-3 penawaran supplier (PDF), minta tabel harga, termin, dan waktu kirim.</li>
    <li><b>HR</b> Upload data absensi tanpa nama, minta pola telat per cabang.</li>
    <li><b>Sales</b> Upload data penjualan, minta nama produk diseragamkan, lalu tampilkan produk terlaris dan paling lambat.</li>
    <li><b>Marketing / Kreatif</b> Upload hasil iklan bulan lalu, minta konten terbaik dan terburuk beserta alasannya.</li>
    <li><b>R&amp;D</b> Upload dua spesifikasi bahan, minta tabel perbedaannya.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Upload data stok, minta ditandai barang di bawah minimum atau di atas maksimum.</li>
    <li><b>Quality Control</b> Upload catatan cacat sebulan, minta 3 jenis cacat terbanyak per lini.</li>
    <li><b>Delivery &amp; ACS</b> Upload daftar komplain, minta dikelompokkan per penyebab dan yang lewat target waktu.</li>
    <li><b>IT</b> Upload daftar akun pengguna contoh, minta ditandai akun ganda atau tidak aktif.</li>
  </ul>
</div>
