---
title: Memakai Claude Cowork
stage: 2
version: 0.2 (fitur utama diringkas jadi daftar ikon; ilustrasi contoh; screenshot langkah-langkah)
tanggal: 2026-12-07
inti-untuk: Mengolah banyak file dalam satu folder
inti-hasil: File hasil langsung tersimpan di folder
inti-butuh: Aplikasi Claude desktop di laptop yang mendukung
---

<p class="guide-hook">Rekap bulanan sering berarti membuka dua belas file Excel satu per satu, menyalin angkanya ke satu sheet, lalu menyimpan hasilnya dengan hati-hati supaya tidak tertukar. Di chat biasa, setiap file itu masih harus di-upload satu per satu. Dengan Claude Cowork, Claude cukup diberi akses ke foldernya, lalu mengerjakan sebagian besar sisanya.</p>

## Apa bedanya dengan chat biasa

**Claude Cowork** adalah mode di mana Claude diberi akses ke folder di komputer (lewat aplikasi desktop). Claude tidak hanya membaca file, tapi juga membuat dan mengedit file langsung di folder itu. Kalau perangkatnya mendukung, Massindo menyarankan cara ini.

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

## Yang bisa dilakukan Claude Cowork

<div class="capability-grid">
  <div class="capability">
    <div class="icon-tile icon-tile--blue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg></div>
    <div><strong>Bekerja mandiri</strong><span>Cukup jelaskan tujuannya. Claude menyusun rencana, mengerjakan tiap langkah, dan bisa ditinggal.</span></div>
  </div>
  <div class="capability">
    <div class="icon-tile icon-tile--yellow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h5l2 2h9v9H4V7Z"/><path d="M12 12v4M10 14h4"/></svg></div>
    <div><strong>Langsung di file komputer</strong><span>Membaca, membuat, mengganti nama, dan memindahkan file, tanpa upload atau download.</span></div>
  </div>
  <div class="capability">
    <div class="icon-tile icon-tile--green" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg></div>
    <div><strong>Hasil siap pakai</strong><span>Excel dengan rumus, PowerPoint, Word, dan PDF.</span></div>
  </div>
  <div class="capability">
    <div class="icon-tile icon-tile--pink" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M8 11l8-4M8 13l8 4"/></svg></div>
    <div><strong>Bagi tugas besar</strong><span>Tugas rumit dipecah, lalu dikerjakan bersamaan oleh beberapa asisten (sub-agent).</span></div>
  </div>
  <div class="capability">
    <div class="icon-tile icon-tile--blue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6M15 2v6M7 8h10v4a5 5 0 0 1-10 0V8Z"/><path d="M12 17v5"/></svg></div>
    <div><strong>Terhubung ke aplikasi lain</strong><span>Google Drive, Gmail, dan konektor lain yang diaktifkan admin.</span></div>
  </div>
</div>

## Contoh: enam file penjualan jadi satu rekap

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/cowork/rekap-folder-penjualan.webp" alt="Ilustrasi: karyawan meminta 'Tolong rekap penjualan per showroom.' Di dalam Claude Cowork, Claude membaca file Jan sampai Jun dari folder Penjualan 2026 dan menyimpan Rekap Jan-Jun.xlsx." loading="lazy">
  <figcaption class="guide-figure-caption">Claude membuka sendiri file di folder yang dihubungkan, lalu menyimpan hasilnya di folder yang sama.</figcaption>
</figure>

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

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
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

## Langkah-langkah

<ol class="step-list">
  <li>
    Siapkan satu folder kerja khusus, isi dengan salinan file yang mau diolah.
    <figure class="guide-figure step-figure"><img src="assets/img/cowork/langkah-folder-kerja.webp" alt="Folder Penjualan 2026 di komputer, dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Buka aplikasi Claude desktop. Klik <strong>Project or folder</strong> di bawah kotak chat, pilih <strong>Add folder</strong>, lalu pilih folder tadi.
    <figure class="guide-figure step-figure"><img src="assets/img/cowork/langkah-hubungkan-folder.webp" alt="Menu Project or folder terbuka, dengan pilihan Add folder dilingkari merah. Daftar project lain diburamkan." loading="lazy"></figure>
  </li>
  <li>
    Pastikan nama folder muncul di bawah kotak chat. Tulis tugasnya dengan resep Konteks, Tujuan, Format, termasuk nama file hasil dan tempat menyimpannya, lalu kirim.
    <figure class="guide-figure step-figure"><img src="assets/img/cowork/langkah-tulis-tugas.webp" alt="Folder Penjualan 2026 terpilih di bawah kotak chat, prompt sudah diketik, dan tombol kirim, dilingkari merah." loading="lazy"></figure>
  </li>
  <li>Baca rencana kerja yang ditampilkan Claude, lalu biarkan berjalan.</li>
  <li>
    Buka file hasilnya di folder, lalu periksa isinya sebelum dipakai.
    <figure class="guide-figure step-figure"><img src="assets/img/cowork/langkah-hasil-rekap.webp" alt="File Rekap Jan-Jun.xlsx hasil Claude: total unit dan omzet per showroom per bulan, dengan bulan Mei ditandai sebagai penurunan terbesar." loading="lazy"><figcaption class="guide-figure-caption">Hasil contoh: rekap lengkap dengan rumus, dan bulan dengan penurunan terbesar sudah ditandai.</figcaption></figure>
  </li>
</ol>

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
</div>

## Pertanyaan umum

<div class="faq-list">
  <details class="faq-item">
    <summary>Apakah file asli bisa rusak?</summary>
    <div class="faq-answer"><p>Bisa berubah, karena Claude bisa membuat, mengedit, mengganti nama, dan memindahkan file di folder yang dihubungkan. Karena itu, kerjakan selalu dengan salinan file, dan minta Claude menunjukkan rencananya dulu sebelum mulai.</p></div>
  </details>
  <details class="faq-item">
    <summary>Bisakah Cowork dipakai tanpa aplikasi desktop?</summary>
    <div class="faq-answer"><p>Cowork juga ada di web dan HP, tapi akses ke folder di laptop hanya bisa lewat aplikasi desktop. Tanpa aplikasi desktop, file perlu di-upload seperti di modul <a href="guide.html?g=mengunggah-dan-menganalisis-file">Upload, Rapikan, dan Analisis Data</a>.</p></div>
  </details>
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
</div>
