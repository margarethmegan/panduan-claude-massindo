---
title: Memakai Claude Cowork
stage: 2
version: 0.1 (modul baru)
tanggal: 2026-12-05
---

<p class="guide-hook">Rekap bulanan sering berarti membuka dua belas file Excel satu per satu, menyalin angkanya ke satu sheet, lalu menyimpan hasilnya hati-hati supaya tidak tertukar. Di chat biasa, setiap file itu masih harus di-upload satu per satu. Dengan Claude Cowork, Claude cukup diberi akses ke foldernya, lalu mengerjakan sebagian besar sisanya.</p>

## Apa bedanya dengan chat biasa

**Claude Cowork** adalah cara memakai Claude di aplikasi desktop, di mana Claude diberi akses ke folder di komputer. Claude tidak hanya membaca dan menganalisis file, tapi juga bisa membuat file baru dan mengedit file yang ada, langsung di folder itu. Anggap saja ini versi naik kelas dari chat biasa: Claude tidak berhenti di jawaban, tapi ikut mengerjakan filenya. Kalau perangkatnya mendukung, Massindo menyarankan memakai Claude dengan cara ini.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">CHAT DI BROWSER</span>
    <strong>Upload, tanya, salin</strong>
    <span class="desc">File di-upload satu per satu. Hasilnya dibaca di chat, lalu langkah berikutnya dikerjakan sendiri.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">CLAUDE COWORK</span>
    <strong>Beri akses folder, Claude yang kerjakan</strong>
    <span class="desc">Claude membaca banyak file sekaligus, menjalankan tugas bertahap, dan menyimpan file hasil jadi di folder.</span>
  </div>
</div>

Keuntungannya: file tidak perlu di-upload, jadi tidak terikat upload limit di chat. Hasil kerja langsung tersimpan di folder, tanpa download dan salin manual.

Akses folder hanya bisa lewat **aplikasi desktop** (laptop/komputer), bukan dari ponsel. Kalau laptop tidak bisa menjalankan Cowork, Claude tetap bisa dipakai di claude.ai dengan cara upload file seperti di modul [Upload, Rapikan, dan Analisis Data](guide.html?g=mengunggah-dan-menganalisis-file).

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa aksesnya per folder</span>
    <p>Claude hanya bisa membaca dan menulis file di folder yang sudah dihubungkan. Folder lain di komputer tidak tersentuh. Karena itu, pilih satu folder kerja khusus yang isinya memang perlu diolah.</p>
  </div>
</div>

## Fitur utama Claude Cowork

<div class="feature-grid">
  <div class="feature-card">
    <strong>Menjalankan Tugas Secara Mandiri</strong>
    <p>Berbeda dari chatbot yang menunggu perintah demi perintah, Claude Cowork menjalankan alur kerja lengkap sendiri. Cukup jelaskan tujuannya, lalu Claude merencanakan dan mengerjakan setiap langkah secara otomatis.</p>
    <ul><li>Merencanakan alur kerja bertahap</li><li>Mencoba cara lain kalau satu langkah gagal</li><li>Memantau dan mencatat progres</li><li>Bisa ditinggal sambil mengerjakan hal lain</li></ul>
  </div>
  <div class="feature-card">
    <strong>Akses Langsung ke File di Komputer</strong>
    <p>Bekerja langsung dengan file di komputer, tanpa upload atau download manual. Membaca, menulis, mengganti nama, memindahkan, dan merapikan file dengan lancar.</p>
    <ul><li>Membaca berbagai format file</li><li>Membuat dan mengedit dokumen</li><li>Mengolah banyak file sekaligus</li><li>Merapikan folder</li></ul>
  </div>
  <div class="feature-card">
    <strong>Membuat Dokumen Profesional</strong>
    <p>Menghasilkan dokumen rapi yang siap dipakai, dari spreadsheet dengan rumus yang berfungsi sampai presentasi yang sudah diformat.</p>
    <ul><li>Excel dengan rumus</li><li>Presentasi PowerPoint</li><li>Dokumen Word</li><li>Membuat file PDF</li></ul>
  </div>
  <div class="feature-card">
    <strong>Koordinasi Sub-Agent</strong>
    <p>Tugas yang rumit otomatis dipecah jadi bagian-bagian kecil, lalu dikerjakan bersamaan oleh sub-agent: "asisten pembantu" Claude yang masing-masing punya tugas khusus.</p>
    <ul><li>Mengerjakan beberapa tugas bersamaan</li><li>Sub-agent dengan tugas khusus</li><li>Pembagian tugas yang cerdas</li><li>Selesai lebih cepat</li></ul>
  </div>
  <div class="feature-card">
    <strong>Integrasi Aplikasi</strong>
    <p>Terhubung dengan layanan dan platform populer, untuk memperluas kemampuan Claude Cowork di seluruh alur kerja.</p>
    <ul><li>Google Drive</li><li>Gmail</li><li>Konektor lain yang diaktifkan admin</li></ul>
  </div>
</div>

## Contoh: enam file penjualan jadi satu rekap

<div class="chat-mockup">
  <span class="chat-label">Prompt (folder "Penjualan 2026" sudah dihubungkan)</span>
  <span class="hl-yellow">Di folder ini ada 6 file Excel penjualan bulanan, Januari sampai Juni, dari 4 showroom fiktif (data contoh).</span>
  <span class="hl-green">Gabungkan jadi satu rekap: total unit dan omzet per showroom per bulan, lalu tandai bulan dengan penurunan terbesar.</span>
  <span class="hl-pink">Simpan sebagai file Excel baru bernama "Rekap Jan-Jun.xlsx" di folder yang sama, dengan rumus yang masih bisa dicek.</span>
  <br><br>
  <span class="chat-label">Hasil</span>
  Claude membuka keenam file, menyusun rekapnya, lalu menyimpan "Rekap Jan-Jun.xlsx" di folder. File aslinya tidak diubah.
</div>

Promptnya tetap memakai resep Konteks, Tujuan, Format. Bedanya, hasilnya langsung berupa file jadi, bukan teks yang harus disalin.

## Langkah-langkah

1. Siapkan satu folder kerja khusus, isi dengan salinan file yang mau diolah.
2. Buka Claude Cowork di laptop, lalu hubungkan folder itu.
3. Tulis tugasnya dengan resep Konteks, Tujuan, Format, termasuk nama file hasil dan tempat menyimpannya.
4. Baca rencana kerja yang ditampilkan Claude, lalu biarkan berjalan.
5. Buka file hasilnya di folder, lalu periksa isinya sebelum dipakai.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Memberi akses ke folder yang terlalu luas, misalnya seluruh folder Documents. Pakai satu folder kerja khusus berisi file yang memang mau diolah.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung memakai file yang dibuat atau diubah Claude tanpa membukanya dan mengecek isinya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menghubungkan folder berisi file asli tanpa salinan. Claude bisa mengedit dan memindahkan file, jadi simpan salinannya dulu.</p>
  </div>
</div>

## Bacaan Resmi

- [Mulai dengan Claude Cowork](https://support.claude.com/id/articles/13345190-mulai-dengan-claude-cowork) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Buat satu folder berisi salinan 3-5 file, hubungkan, lalu ketik:</p>
    <p class="tryout-prompt">Rapikan nama file di folder ini dan buat daftar isinya. Tunjukkan rencanamu dulu.</p>
  </div>
  <p class="tryout-sub">Ide lain sesuai departemen:</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Folder foto/PDF kode billing atau faktur jadi satu rekap bayar Excel per bank dan jatuh tempo.</li>
    <li><b>Corporate Finance</b> Folder listing harga tanah pembanding jadi tabel median dan kuartil per lokasi.</li>
    <li><b>Accounting</b> Folder rekap cabang jadi satu file gabungan untuk closing, selisih ditandai.</li>
    <li><b>Tax</b> Folder dokumen pajak lama: ganti nama seragam, buat daftar dokumen yang belum lengkap.</li>
    <li><b>Internal Audit</b> Folder data cabang jadi kertas kerja sebelum kunjungan audit.</li>
    <li><b>Purchasing</b> Folder penawaran supplier jadi satu tabel perbandingan yang bisa diperbarui.</li>
    <li><b>HR</b> Folder CV jadi tabel ringkasan sesuai kriteria lowongan.</li>
    <li><b>Sales</b> Folder laporan showroom jadi rekap mingguan Excel.</li>
    <li><b>Marketing / Kreatif</b> Folder foto produk: rapikan, ganti nama, buat daftar aset per brand.</li>
    <li><b>R&amp;D</b> Folder brosur dan spesifikasi bahan jadi satu katalog perbandingan.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Folder data stok per gudang jadi satu rekap dengan format sama.</li>
    <li><b>Quality Control</b> Folder laporan inspeksi harian jadi presentasi rapat bulanan.</li>
    <li><b>Delivery &amp; ACS</b> Folder rekap pengiriman jadi laporan keterlambatan per rute.</li>
    <li><b>IT</b> Folder log gangguan jadi ringkasan masalah yang paling sering berulang.</li>
  </ul>
</div>
