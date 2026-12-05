---
title: Membuat Artifact
stage: 4
version: 0.3 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Jawaban Claude yang bagus sering tenggelam di antara puluhan pesan chat, lalu harus disalin manual ke dokumen lain. Untuk checklist, tabel, atau tracker yang dipakai setiap hari, cara itu cepat merepotkan. Artifact menyimpan hasil kerja di panel tersendiri yang rapi dan gampang dipakai ulang.</p>

## Apa itu Artifact

**Artifact** adalah hasil kerja yang dibuat Claude di panel terpisah, bukan di dalam balasan chat biasa. Dipakai untuk sesuatu yang ingin dipakai ulang, dibagikan, atau diedit lebih lanjut — bukan sekadar dibaca sekali lalu dilupakan.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">DI CHAT BIASA</span>
    <strong>Ikut tenggelam di percakapan</strong>
    <span class="desc">Jawaban tercampur dengan pesan lain, susah dicari lagi begitu chat sudah panjang.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">SEBAGAI ARTIFACT</span>
    <strong>Berdiri sendiri, gampang dipakai ulang</strong>
    <span class="desc">Muncul di panel terpisah, bisa direvisi lewat follow-up, gampang dibagikan atau disalin.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa ini beda dari jawaban biasa</span>
    <p>Artifact disimpan sebagai satu berkas kerja, terpisah dari alur percakapan. Saat diminta revisi, Claude biasanya hanya mengubah bagian yang diminta di berkas itu — hasilnya tetap satu versi yang konsisten, bukan tercecer di beberapa pesan chat.</p>
  </div>
</div>

Ada juga pilihan dokumen biasa (file Word, Excel, atau PDF) kalau hasilnya memang harus berupa file terpisah untuk diunggah ke sistem lain. Artifact dipakai kalau cukup dipakai langsung di Claude atau dibagikan sebagai tautan.

## Bentuk Artifact yang bisa dibuat

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Tabel</strong>
    <span class="desc">Daftar data berkolom rapi, misalnya rekap atau tracker sederhana.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Checklist</strong>
    <span class="desc">Daftar tugas atau langkah yang bisa dicentang satu per satu.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Halaman atau dokumen sederhana</strong>
    <span class="desc">Ringkasan, panduan singkat, atau draf dokumen yang siap dibaca.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Kalkulator atau tracker</strong>
    <span class="desc">Alat hitung kecil atau pelacak status yang bisa diisi ulang setiap hari.</span>
  </div>
</div>

## Contoh: checklist onboarding jadi Artifact

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  Buatkan checklist onboarding untuk staf baru di toko fiktif "Kasur Sejahtera", sebagai Artifact. Isinya tiga bagian: hari pertama, minggu pertama, bulan pertama. Setiap poin bisa dicentang satu per satu.
</div>

Checklist langsung tersedia di panel terpisah, siap dibagikan ke staf baru atau disalin ke dokumen lain — tidak perlu menyalin manual dari balasan chat.

## Langkah-langkah

*Bagian ini diisi setelah fitur dicoba langsung, supaya langkah dan tangkapan layarnya sesuai tampilan asli.*

1. ... [Tangkapan layar: ...]
2. ... [Tangkapan layar: ...]
3. ... [Tangkapan layar: ...]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Meminta hasil panjang tetap di chat biasa, padahal harusnya dijadikan Artifact supaya gampang dipakai ulang.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Meminta Claude menulis ulang semuanya dari awal untuk revisi kecil, padahal biasanya cukup minta ubah bagian tertentu saja.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membagikan Artifact yang masih berisi data asli Massindo — tetap wajib pakai data fiktif, sesuai aturan data internal Massindo.</p>
  </div>
</div>

## Bacaan Resmi

[Apa itu artefak dan bagaimana cara menggunakannya?](https://support.claude.com/id/articles/17153992-apa-itu-artefak-dan-bagaimana-cara-menggunakannya) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Sales - Direct</span>
        <p class="usecase-scenario">Buat tracker follow-up calon mitra toko sebagai Artifact, supaya statusnya gampang diperbarui tiap hari.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Quality Control</span>
        <p class="usecase-scenario">Buat checklist inspeksi harian yang bisa dicentang ulang setiap shift, bukan ditulis ulang tiap kali.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">R&D</span>
        <p class="usecase-scenario">Susun tabel perbandingan beberapa kandidat bahan baku, lengkap dengan kolom catatan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Business Process</span>
        <p class="usecase-scenario">Dokumentasikan satu SOP sederhana sebagai halaman Artifact yang bisa dibagikan ke tim lain.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Delivery</span>
        <p class="usecase-scenario">Buat tracker status pengiriman harian, diperbarui lewat follow-up singkat tanpa menulis ulang semuanya.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">ACS</span>
        <p class="usecase-scenario">Susun checklist verifikasi pembayaran sebelum barang dilepas, sebagai Artifact yang dipakai ulang tiap hari.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
  </div>
</div>
