---
title: Mengunggah dan Menganalisis File
stage: 2
version: 0.4 (hook pembuka, placeholder tangkapan layar dihapus, tag peran di kartu departemen, tautan ke modul Cowork)
tanggal: 2026-12-05
---

<p class="guide-hook">Laporan PDF 40 halaman yang harus dibaca sebelum rapat jam dua. Dua penawaran supplier yang perlu dibandingkan baris per baris. Daripada membaca semuanya sendiri dari awal, file itu bisa langsung diberikan ke Claude untuk dibaca, diringkas, dan dibandingkan.</p>

## Apa yang bisa dilakukan Claude dengan sebuah file

File **Excel, PDF, atau Word** bisa diunggah langsung ke chat. Claude membacanya seperti dokumen biasa, lalu bisa diajak berdiskusi soal isinya.

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Ringkas</strong>
    <span class="desc">Dokumen panjang menjadi beberapa poin inti.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Bandingkan</strong>
    <span class="desc">Mencari perbedaan antara 2 file atau lebih sekaligus.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Ambil info</strong>
    <span class="desc">Menarik angka atau fakta tertentu dari file.</span>
  </div>
</div>

Perlu mengolah banyak file sekaligus, atau satu folder penuh? Daripada mengunggah satu per satu, lihat modul berikutnya: [Memakai Claude Cowork](guide.html?g=memakai-claude-cowork).

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  <span class="hl-yellow">Ini laporan stok bulanan toko fiktif "Kasur Sentosa" (file Excel terlampir, data contoh).</span>
  <span class="hl-green">Tolong ringkas: produk mana paling cepat habis, dan mana yang hampir tidak laku.</span>
  <span class="hl-pink">Jelaskan juga cara menghitungnya, langkah demi langkah.</span>
</div>

Minta Claude menjelaskan langkahnya supaya hasilnya bisa dicek sendiri, bukan langsung dipercaya begitu saja.

## Langkah-langkah

1. Buka chat baru, lalu cari tombol untuk menambahkan file.
2. Pilih file Excel, PDF, atau Word dari komputer.
3. Tunggu file selesai terunggah, lalu tulis prompt — minta ringkasan, perbandingan, atau info tertentu.
4. Baca jawaban Claude. Kalau langkah perhitungannya disebut, cek ulang dengan membuka file aslinya.
5. Kurang lengkap? Minta bagian tertentu saja, misalnya "fokus ke 3 produk teratas".

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung percaya angka dari Claude tanpa cek ke file aslinya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Mengunggah file berisi data rahasia asli. Ganti dulu dengan data contoh, sesuai aturan data internal Massindo.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Meminta terlalu banyak sekaligus — hasilnya malah berantakan, lebih baik satu per satu.</p>
  </div>
</div>

## Bacaan Resmi

[Unggah file ke Claude](https://support.claude.com/id/articles/8241126-unggah-file-ke-claude) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Unggah dua penawaran supplier (PDF), minta Claude membandingkan harga dan termin.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Unggah SOP lama, minta Claude menunjukkan bagian yang sudah tidak relevan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Unggah beberapa laporan cabang, minta Claude menandai angka yang jauh berbeda dari rata-rata.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Marketing / Kreatif</span>
        <p class="usecase-scenario">Unggah brief kampanye lama, minta Claude menarik poin-poin yang masih relevan dipakai ulang.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">R&D</span>
        <p class="usecase-scenario">Unggah dua spesifikasi bahan baku, minta Claude membandingkan selisih komposisinya.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Finance & Accounting</span>
        <p class="usecase-scenario">Unggah laporan AR/AP bulanan, minta Claude menandai tagihan yang sudah jatuh tempo.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
  </div>
</div>
