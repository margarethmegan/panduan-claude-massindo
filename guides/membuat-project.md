---
title: Membuat Project
stage: 3
version: 0.4 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Setiap kali chat baru dibuka, konteks yang sama harus dijelaskan lagi: formatnya begini, istilahnya begitu, SOP-nya yang ini. Rasanya seperti menjelaskan ulang pekerjaan ke orang yang sama setiap pagi. Project menyimpan semua itu sekali, supaya Claude langsung siap bekerja.</p>

## Kenapa memakai Project

**Project** (ruang kerja) menyimpan instruksi dan file referensi, supaya konteks yang sama tidak perlu dijelaskan ulang tiap kali chat. Cocok untuk tugas yang diulang tiap minggu atau bulan.

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Instruksi Project</strong>
    <span class="desc">Aturan tetap: gaya bahasa, format jawaban, hal yang wajib diperhatikan.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>File referensi</strong>
    <span class="desc">SOP, template, atau laporan lama yang jadi acuan — diunggah sekali, dipakai berkali-kali.</span>
  </div>
</div>

Begitu dua hal ini ada, setiap chat baru di dalam Project otomatis sudah "mengetahui" konteksnya — tinggal memberi tugas.

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Instruksi Project</span>
  <span class="hl-blue">Kamu membantu tim admin gudang toko fiktif "Kasur Sentosa". Selalu jawab dalam Bahasa Indonesia, singkat, dan dalam bentuk poin.</span>
  <span class="chat-label">File diunggah</span>
  <span class="hl-yellow">SOP Retur Barang (contoh).pdf</span>
  <span class="chat-label">Prompt di chat baru</span>
  <span class="hl-green">Ada retur kasur queen dari toko fiktif "Sumber Rejeki", alasannya cacat produksi. Buatkan draf balasan sesuai SOP yang sudah diunggah.</span>
</div>

Claude langsung memakai SOP dan gaya bahasa dari Project — SOP-nya tidak perlu ditempel ulang tiap kali bertanya.

## Langkah-langkah

1. Buka menu Projects, lalu buat project baru dan beri nama yang jelas (misalnya nama tugas atau tim). [Tangkapan layar: menu Projects dan tombol buat project baru]
2. Buka pengaturan instruksi project, tulis bagaimana Claude harus merespons untuk tugas ini. [Tangkapan layar: kotak isian instruksi project]
3. Unggah file referensi ke project itu — SOP, template, atau contoh laporan (data fiktif, bukan data rahasia asli). [Tangkapan layar: area unggah file di dalam project]
4. Mulai chat baru di dalam project itu, lalu beri tugas seperti contoh di atas. [Tangkapan layar: chat baru di dalam project dengan jawaban Claude]
5. Simpan prompt yang hasilnya bagus sebagai template, supaya tinggal diubah sedikit tiap minggu/bulan. [Tangkapan layar: prompt tersimpan atau dicatat untuk dipakai ulang]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Mengunggah file berisi data rahasia asli ke project — ganti dulu dengan data contoh.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Instruksi project ditulis terlalu umum, jadi Claude tetap menebak-nebak konteksnya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membuat project baru untuk tiap tugas kecil, padahal cukup satu project untuk satu jenis tugas berulang.</p>
  </div>
</div>

## Bacaan Resmi

[Bagaimana cara membuat dan mengelola proyek?](https://support.claude.com/id/articles/9519177-bagaimana-cara-membuat-dan-mengelola-proyek) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Simpan template laporan temuan sebagai instruksi project, supaya formatnya selalu sama.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Sales</span>
        <p class="usecase-scenario">Simpan daftar FAQ produk sebagai file referensi, supaya balasan ke calon mitra selalu konsisten.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Simpan kebijakan cuti dan tunjangan sebagai file referensi, supaya jawaban ke karyawan selalu konsisten.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Simpan daftar supplier dan harga acuan sebagai file referensi untuk tiap negosiasi baru.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Marketing / Kreatif</span>
        <p class="usecase-scenario">Simpan panduan gaya merek (warna, nada bahasa) sebagai instruksi project untuk semua draf promo.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Tax</span>
        <p class="usecase-scenario">Simpan rangkuman peraturan pajak terbaru sebagai file referensi untuk pertanyaan rutin tim.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
  </div>
</div>
