---
title: Memakai Konektor
stage: 5
version: 0.3 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">File kerja tim sudah tersimpan rapi di Google Drive atau Sheets, tapi untuk minta bantuan Claude, file itu harus diunduh lalu diunggah lagi, dan hasilnya disalin balik secara manual. Langkah bolak-balik ini terasa sepele, sampai harus diulang setiap hari. Konektor menghubungkan Claude langsung ke tempat file itu berada.</p>

## Apa itu Konektor

**Konektor** menghubungkan Claude langsung ke tempat file sudah disimpan — Google Drive, Sheets, atau Notion — supaya Claude bisa membaca, dan kalau diizinkan, memperbarui file di sana secara langsung.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">TANPA KONEKTOR</span>
    <strong>Unggah manual tiap kali</strong>
    <span class="desc">File harus diunduh lalu diunggah ulang, dan hasilnya tidak otomatis tersimpan balik ke sumbernya.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">DENGAN KONEKTOR</span>
    <strong>Baca dan perbarui langsung</strong>
    <span class="desc">Claude membuka file dari sumbernya langsung, dan perubahan bisa tersimpan kembali ke sana.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Yang perlu diketahui</span>
    <p>Konektor hanya memberi akses ke folder atau file yang memang disetujui saat menghubungkannya — bukan ke seluruh akun. Izin akses tetap mengikuti akun masing-masing: Claude tidak bisa membuka file yang memang tidak diizinkan untuk akun itu.</p>
  </div>
</div>

## Konektor yang tersedia

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Google Drive</strong>
    <span class="desc">Membaca dokumen, PDF, atau folder yang sudah dihubungkan.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Google Sheets</strong>
    <span class="desc">Membaca dan memperbarui baris atau kolom langsung di spreadsheet.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Notion</strong>
    <span class="desc">Membaca dan memperbarui halaman atau database tim.</span>
  </div>
</div>

## Contoh: memperbarui rekap retur langsung di Sheets

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  Buka file Google Sheets "Rekap Retur Mingguan (contoh)" dari folder yang sudah dihubungkan. Tambahkan satu baris baru untuk retur toko fiktif "Kasur Makmur" tanggal 2 Desember, alasan cacat jahitan, lalu simpan.
</div>

Barisnya langsung bertambah di spreadsheet asli — tidak perlu mengunduh, mengedit manual, lalu mengunggah ulang.

## Langkah-langkah

*Bagian ini diisi setelah fitur dicoba langsung, supaya langkah dan tangkapan layarnya sesuai tampilan asli.*

1. ... [Tangkapan layar: ...]
2. ... [Tangkapan layar: ...]
3. ... [Tangkapan layar: ...]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menghubungkan akses ke seluruh Drive sekaligus, padahal cukup folder tertentu yang relevan.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membiarkan Claude langsung menyimpan perubahan ke file asli tanpa diperiksa dulu hasilnya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Mengira file yang baru ditambahkan ke folder langsung otomatis terlihat Claude — kadang perlu menyegarkan atau menyambungkan ulang koneksinya dulu.</p>
  </div>
</div>

## Bacaan Resmi

[Gunakan konektor untuk memperluas kemampuan Claude](https://support.claude.com/id/articles/11176164-use-connectors) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Corporate Finance</span>
        <p class="usecase-scenario">Hubungkan ke Sheets rekap piutang, minta Claude menandai akun yang jatuh tempo minggu ini langsung di sheet-nya.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Operations (plant/regional)</span>
        <p class="usecase-scenario">Hubungkan ke folder Drive laporan produksi tiap area, minta Claude merangkum laporan terbaru.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Marketing / Kreatif</span>
        <p class="usecase-scenario">Hubungkan ke board Notion rencana konten, minta Claude memperbarui status tugas yang sudah selesai.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">PPIC</span>
        <p class="usecase-scenario">Hubungkan ke Sheets rencana produksi, minta Claude menandai jadwal yang bentrok dengan kapasitas.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Hubungkan ke folder Drive penawaran supplier, minta Claude merangkum penawaran terbaru yang masuk.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Hubungkan ke database Notion temuan audit, minta Claude menambahkan status tindak lanjut terbaru.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
  </div>
</div>
