---
title: Membuat Project
stage: 3
version: 0.4 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Setiap kali chat baru dibuka, konteks yang sama harus dijelaskan lagi: formatnya begini, istilahnya begitu, SOP-nya yang ini. Rasanya seperti menjelaskan ulang pekerjaan ke orang yang sama setiap pagi. Project menyimpan semua itu sekali, supaya Claude langsung siap bekerja.</p>

## Kenapa memakai Project

**Project** menyimpan instruksi dan file referensi, supaya konteks yang sama tidak perlu dijelaskan ulang tiap kali chat. Cocok untuk tugas yang diulang tiap minggu atau bulan.

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Instruksi Project</strong>
    <span class="desc">Aturan tetap: gaya bahasa, format jawaban, hal yang wajib diperhatikan.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>File referensi</strong>
    <span class="desc">SOP, template, atau laporan lama yang jadi acuan — di-upload sekali, dipakai berkali-kali.</span>
  </div>
</div>

Begitu dua hal ini ada, setiap chat baru di dalam Project otomatis sudah "mengetahui" konteksnya — tinggal memberi tugas.

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Instruksi Project</span>
  <span class="hl-blue">Kamu membantu tim admin gudang toko fiktif "Kasur Sentosa". Selalu jawab dalam Bahasa Indonesia, singkat, dan dalam bentuk poin.</span>
  <span class="chat-label">File yang di-upload</span>
  <span class="hl-yellow">SOP Retur Barang (contoh).pdf</span>
  <span class="chat-label">Prompt di chat baru</span>
  <span class="hl-green">Ada retur kasur queen dari toko fiktif "Sumber Rejeki", alasannya cacat produksi. Buatkan draf balasan sesuai SOP yang sudah di-upload.</span>
</div>

Claude langsung memakai SOP dan gaya bahasa dari Project — SOP-nya tidak perlu ditempel ulang tiap kali bertanya.

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> "Asisten AR/AP": aturan pembayaran, format rekap, contoh email penagihan.</li>
    <li><b>Corporate Finance</b> "Dokumen antar perusahaan": template perjanjian, metode tarif, kalender tagihan.</li>
    <li><b>Accounting</b> "Closing bulanan": checklist, jadwal, daftar akun.</li>
    <li><b>Tax</b> "Tanya pajak": ringkasan aturan resmi dan SOP internal.</li>
    <li><b>Internal Audit</b> "Laporan audit": template temuan, skala risiko, contoh laporan.</li>
    <li><b>Purchasing</b> "Negosiasi supplier": spesifikasi bahan, syarat standar, riwayat penawaran.</li>
    <li><b>HR</b> "Tanya HR": peraturan perusahaan, kebijakan cuti, template surat.</li>
    <li><b>Sales</b> "Product knowledge": katalog, keunggulan tiap brand, jawaban atas keberatan umum.</li>
    <li><b>Marketing / Kreatif</b> "Konten brand": panduan gaya per brand, contoh caption yang disetujui.</li>
    <li><b>R&amp;D</b> "Pengembangan produk": riset bahan, hasil uji, catatan supplier.</li>
    <li><b>PPIC &amp; Bahan Baku</b> "Perencanaan produksi": aturan min-max, kapasitas, daftar produk terlaris.</li>
    <li><b>Quality Control</b> "Standar mutu": SOP inspeksi, dokumen ISO, contoh laporan.</li>
    <li><b>Delivery &amp; ACS</b> "Balasan pelanggan": alur komplain, template balasan, kebijakan garansi.</li>
    <li><b>IT</b> "Helpdesk": solusi masalah yang sering muncul.</li>
  </ul>
</div>

## Langkah-langkah

1. Buka menu Projects, lalu buat project baru dan beri nama yang jelas (misalnya nama tugas atau tim).
2. Buka pengaturan instruksi project, tulis bagaimana Claude harus merespons untuk tugas ini.
3. Upload file referensi ke project itu: SOP, template, atau contoh laporan.
4. Mulai chat baru di dalam project itu, lalu beri tugas seperti contoh di atas.
5. Simpan prompt yang hasilnya bagus sebagai template, supaya tinggal diubah sedikit tiap minggu/bulan.

<div class="try-callout">
  <span class="try-badge">COBA</span>
  <p><strong>Buat satu Project untuk setiap area kerja rutin.</strong> Daftar dulu pekerjaan yang berulang (misalnya penagihan, balasan komplain, laporan bulanan), lalu buatkan masing-masing satu Project dengan instruksi dan file acuannya sendiri.</p>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa memperbarui file referensi saat SOP atau template berubah, jadi Claude tetap memakai versi lama.</p>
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

- [Bagaimana cara membuat dan mengelola proyek?](https://support.claude.com/id/articles/9519177-bagaimana-cara-membuat-dan-mengelola-proyek) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Pikirkan satu tugas mingguan. Buat Project, upload 1 SOP atau contoh hasil yang bagus, lalu tulis instruksi:</p>
    <p class="tryout-prompt">Ikuti format file contoh. Tanya kalau data kurang.</p>
  </div>
</div>
