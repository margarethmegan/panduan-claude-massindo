---
title: Memakai Web Search dan Riset
stage: 3
version: 0.3 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Harga pasaran kompetitor, aturan pajak yang baru keluar, tren desain kamar tidur tahun ini: info seperti ini cepat berubah. Mencarinya sendiri berarti membuka belasan tab dan membandingkannya satu per satu. Dengan web search, Claude bisa mencarikan dan merangkumnya, lengkap dengan sumber yang bisa dicek.</p>

## Kapan perlu web search

Biasanya Claude menjawab dari pengetahuannya sendiri. Tapi untuk hal yang berubah-ubah atau baru terjadi, dia perlu membuka internet dulu — ini disebut **web search** (pencarian web).

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">CUKUP INGATAN</span>
    <strong>Pengetahuan umum</strong>
    <span class="desc">Konsep, definisi, cara menulis rumus — jawab langsung.</span>
  </div>
  <div class="concept-card concept-card--yellow">
    <span class="concept-num">PERLU SEARCH</span>
    <strong>Info terkini</strong>
    <span class="desc">Harga pasaran sekarang, berita terbaru, kompetitor, regulasi baru.</span>
  </div>
</div>

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  <span class="hl-blue">Saya staf marketing toko kasur fiktif "Kasur Nyaman".</span>
  <span class="hl-yellow">Tolong cari rentang harga pasaran kasur spring bed ukuran queen di Indonesia tahun ini, dari 3 merek kompetitor.</span>
  <span class="hl-green">Pakai web search, dan sebutkan sumbernya satu per satu.</span>
</div>

Claude akan mencari di internet, meringkas, lalu menampilkan tautan sumber.

## Langkah-langkah

1. Pastikan web search aktif (biasanya ada tombol/opsi di kotak chat). [Tangkapan layar: opsi web search di kotak chat, posisi aktif/nonaktif]
2. Tulis pertanyaan riset, sebutkan topiknya dan minta Claude mencari di web. [Tangkapan layar: prompt riset sedang diketik]
3. Baca jawabannya — biasanya ada daftar sumber dengan tautan. [Tangkapan layar: jawaban Claude dengan tautan sumber yang terlihat]
4. Buka minimal satu tautan sumber, cek apakah isinya memang cocok dengan yang dirangkum Claude. [Tangkapan layar: halaman sumber asli terbuka di tab/browser]
5. Kalau ada yang meragukan atau sumbernya lemah, minta Claude cari ulang: "sumbernya kurang kuat, coba cari yang lebih resmi." [Tangkapan layar: follow-up minta sumber lain dan jawaban barunya]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menyalin ringkasan Claude langsung tanpa buka satu pun sumbernya — ringkasan bisa saja keliru atau sudah usang.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak bilang eksplisit kalau butuh info terkini — Claude bisa saja jawab dari ingatan lama.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Pakai hasil riset untuk keputusan penting padahal sumbernya cuma satu dan tidak jelas asalnya.</p>
  </div>
</div>

## Bacaan Resmi

[Aktifkan dan gunakan pencarian web](https://support.claude.com/id/articles/10684626-mengaktifkan-dan-menggunakan-web-search) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Marketing / Kreatif</span>
        <p class="usecase-scenario">Cari tren desain kamar tidur yang sedang naik tahun ini, untuk bahan konten promo.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Cek aturan ketenagakerjaan terbaru yang relevan, sebelum menulis kebijakan internal.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Cari kisaran harga pasaran bahan baku tertentu, sebagai pembanding saat negosiasi supplier.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Tax</span>
        <p class="usecase-scenario">Cek apakah ada perubahan tarif atau aturan pajak terbaru yang relevan dengan pekerjaan.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">R&D</span>
        <p class="usecase-scenario">Cari perkembangan teknologi bahan kasur terbaru dari kompetitor atau pasar luar.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
    <div class="usecase-card">
    <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Cek standar atau regulasi audit terbaru yang relevan dengan temuan yang sedang ditulis.</p>
        <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
    </div>
  </div>
</div>
