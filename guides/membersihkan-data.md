---
title: Membersihkan Data
stage: 2
version: 0.4 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">File Excel kiriman cabang jarang datang dalam keadaan rapi: format tanggal campur aduk, ada baris dobel, ada angka yang jelas salah ketik. Merapikannya satu per satu bisa makan setengah hari, padahal analisisnya sendiri belum dimulai. Bagian yang membosankan ini bisa diserahkan ke Claude, asalkan hasilnya tetap dicek.</p>

## Apa bedanya dengan menulis prompt biasa

Di sini yang diunggah adalah **data asli** (spreadsheet kerjaan), bukan sekadar pertanyaan. Claude bisa menata, mencari error, dan menjelaskan langkahnya — dengan urutan kerja seperti ini:

<div class="flow-grid">
  <div class="flow-step">
    <span class="flow-num">01</span>
    <strong>Minta Claude bekerja</strong>
    <span class="flow-desc">Rapikan kolom, cari duplikat, tandai yang aneh.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step">
    <span class="flow-num">02</span>
    <strong>Minta Claude menjelaskan</strong>
    <span class="flow-desc">"Langkahnya apa saja?" — supaya logikanya terlihat.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step">
    <span class="flow-num">03</span>
    <strong>Verifikasi manual</strong>
    <span class="flow-desc">Angka hasilnya tetap dicek ulang secara manual sebelum dipakai — rapi bukan berarti benar.</span>
  </div>
</div>

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  <span class="hl-blue">Ini data penjualan toko fiktif "Kasur Makmur" bulan lalu (terlampir, nama dan angka rekaan).</span>
  <span class="hl-yellow">Tolong rapikan: samakan format tanggal, cari baris duplikat, dan tandai angka yang kelihatan tidak masuk akal.</span>
  <span class="hl-green">Jelaskan langkah-langkah yang dilakukan, supaya bisa dicek ulang.</span>
</div>

## Langkah-langkah

1. Siapkan file spreadsheet kerjaan. Kalau ada data rahasia asli di dalamnya, ganti dulu dengan data contoh, sesuai aturan data internal Massindo. [Tangkapan layar: tombol unggah file di kotak chat]
2. Unggah file, lalu tulis prompt seperti contoh di atas: minta dirapikan, dicari errornya, dan dijelaskan langkahnya. [Tangkapan layar: file terunggah dan prompt sedang diketik]
3. Baca penjelasan Claude. Kalau ada istilah atau langkah yang tidak dipahami, tanyakan balik: "kenapa baris ini ditandai?" [Tangkapan layar: jawaban Claude berisi daftar langkah/penjelasan]
4. Ambil 3-5 angka hasil dari Claude, lalu hitung ulang secara manual (kalkulator, atau buka rumus aslinya di spreadsheet). [Tangkapan layar: perbandingan angka Claude vs hitungan manual, boleh dicoret tangan di kertas/catatan]
5. Kalau cocok, baru dipakai hasilnya. Kalau tidak cocok, kembalikan ke Claude: "angka di baris X kelihatannya salah, tolong cek lagi." [Tangkapan layar: balasan koreksi dan jawaban Claude yang sudah diperbaiki]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung menyalin hasil tanpa menghitung ulang satu angka pun sendiri.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Mengunggah data asli/rahasia padahal seharusnya pakai data contoh dulu.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak meminta Claude menjelaskan langkahnya, jadi tidak tahu letak errornya kalau ada.</p>
  </div>
</div>

## Bacaan Resmi

[Claude memberikan respons yang tidak akurat atau menyesatkan. Apa yang terjadi?](https://support.claude.com/id/articles/8525154-claude-memberikan-respons-yang-tidak-akurat-atau-menyesatkan-apa-yang-terjadi) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Accounting</span>
        <p class="usecase-scenario">Minta Claude mencari baris yang angkanya tidak sesuai format, misalnya minus yang seharusnya tidak ada.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">PPIC</span>
        <p class="usecase-scenario">Rapikan data stok dari beberapa gudang yang formatnya berbeda-beda menjadi satu format.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Sales - Direct</span>
        <p class="usecase-scenario">Gabungkan data penjualan harian dari beberapa showroom menjadi satu rekap mingguan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Cari baris yang datanya kosong atau tidak lengkap di laporan cabang sebelum direview.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Rapikan data absensi yang formatnya berbeda antar cabang menjadi satu tabel.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Raw Material</span>
        <p class="usecase-scenario">Tandai baris stok bahan baku yang angkanya janggal dibanding bulan sebelumnya.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
    </div>
  </div>
</div>
