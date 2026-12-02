---
title: Menulis Prompt Terstruktur
stage: 1
version: 0.6 (revisi nada, diagram, cek hasil dihapus)
tanggal: 2026-12-01
---

## Apa itu prompt?

**Prompt** adalah pesan yang diketik ke Claude. Prompt yang jelas disusun dalam 4 bagian berurutan:

<div class="flow-grid">
  <div class="flow-step flow-step--blue">
    <span class="flow-num">01</span>
    <strong>Peran</strong>
    <span class="flow-desc">Claude jadi siapa?</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--yellow">
    <span class="flow-num">02</span>
    <strong>Konteks</strong>
    <span class="flow-desc">Situasinya apa?</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--green">
    <span class="flow-num">03</span>
    <strong>Tujuan</strong>
    <span class="flow-desc">Maunya apa?</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--pink">
    <span class="flow-num">04</span>
    <strong>Format</strong>
    <span class="flow-desc">Hasilnya seperti apa?</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa ini berpengaruh</span>
    <p>Claude hanya mengetahui apa yang ada di percakapan. Dia tidak bisa menebak konteks yang belum disampaikan, atau membaca file yang belum diberikan. Makin lengkap 4 bagian di atas, makin kecil kemungkinan dia harus menebak.</p>
  </div>
</div>

## Contoh: dari catatan rapat berantakan, jadi daftar tugas rapi

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  <span class="hl-blue">Kamu asisten notulen rapat yang teliti.</span>
  <span class="hl-yellow">Ini catatan rapat tim Operasional kemarin, masih berantakan dan campur urutan: [tempel catatan mentah di sini]</span>
  <span class="hl-green">Ubah jadi daftar tugas: siapa yang mengerjakan apa, dan kapan deadline-nya. Kalau deadline tidak disebut, tulis "belum ada deadline".</span>
  <span class="hl-pink">Buat sebagai tabel: Tugas | Penanggung Jawab | Deadline.</span>
</div>

Satu tempel catatan rapat yang berantakan, langsung jadi tabel tugas yang siap dikirim ke grup tim. Warna di atas hanya penanda bagian — tidak perlu menulis kata "peran" atau "format" secara harfiah, cukup isi kalimatnya.

<div class="compare-grid">
  <div class="compare-card compare-card--before">
    <span class="compare-label">Tanpa 4 bagian</span>
    <ul class="compare-list">
      <li><span class="compare-x">×</span> Claude menebak-nebak konteksnya</li>
      <li><span class="compare-x">×</span> Hasilnya sering meleset</li>
      <li><span class="compare-x">×</span> Bolak-balik revisi, jadi lebih lama</li>
    </ul>
  </div>
  <div class="compare-card compare-card--after">
    <span class="compare-label">Dengan 4 bagian</span>
    <ul class="compare-list">
      <li><span class="compare-check">✓</span> Claude langsung memahami maksudnya</li>
      <li><span class="compare-check">✓</span> Hasilnya lebih sesuai sejak awal</li>
      <li><span class="compare-check">✓</span> Tinggal diperiksa, bukan diulang dari nol</li>
    </ul>
  </div>
</div>
<p class="compare-caption">Satu menit menyusun prompt, menghemat banyak waktu di akhir.</p>

## Prompt kurang jelas, vs yang lebih jelas

<div class="chat-mockup">
  <span class="chat-label">Kurang jelas</span>
  "Buatkan email ke toko soal pesanan telat."
  <br><br>
  <span class="chat-label">Lebih jelas</span>
  <span class="hl-blue">Kamu staf admin penjualan Massindo.</span>
  <span class="hl-yellow">Toko "Kasur Sejahtera" komplain, pesanan kasur queen minggu lalu telat 3 hari karena ekspedisi. Barang sampai 2 hari lagi.</span>
  <span class="hl-green">Buatkan balasan minta maaf dan jelaskan alasannya.</span>
  <span class="hl-pink">Tulis sebagai email, sopan, maksimal 120 kata.</span>
</div>

<div class="chat-mockup">
  <span class="chat-label">Kurang jelas</span>
  "Analisa data ini."
  <br><br>
  <span class="chat-label">Lebih jelas</span>
  <span class="hl-blue">Kamu analis penjualan.</span>
  <span class="hl-yellow">Ini data penjualan bulan lalu toko fiktif "Kasur Makmur" (terlampir, data contoh).</span>
  <span class="hl-green">Tunjukkan 3 produk paling laku dan 3 paling lambat.</span>
  <span class="hl-pink">Buat sebagai tabel singkat.</span>
</div>

## Langkah-langkah

1. Buka Claude, mulai chat baru. [Tangkapan layar: chat baru, kosong, tempat mengetik di bawah]
2. Ketik prompt, mengikuti pola yang sama seperti contoh di atas. [Tangkapan layar: prompt sedang diketik di kotak pesan]
3. Kirim, lalu baca jawabannya. [Tangkapan layar: tombol kirim dan jawaban Claude]
4. Belum sesuai? Balas singkat: "lebih singkat" atau "lebih formal". Tidak perlu mengulang dari awal. [Tangkapan layar: balasan follow-up dan jawaban yang sudah diperbaiki]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung ke tujuan, lupa konteks — Claude jadi menebak.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menerima jawaban pertama begitu saja, padahal satu kalimat perbaikan bisa jauh lebih baik.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa menyebut format — hasilnya jadi bentuk yang salah.</p>
  </div>
</div>

## Bacaan Resmi

[Prompt saya tidak memberikan jawaban yang membantu](https://support.claude.com/id/articles/7996857-prompt-saya-tidak-memberikan-jawaban-yang-membantu) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-visual"></div>
    <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Susun pengumuman cuti bersama dengan nada ramah tapi tetap jelas.</p>
    </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-visual"></div>
    <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Minta perbandingan dua penawaran supplier dalam bentuk poin, bukan paragraf panjang.</p>
    </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-visual"></div>
    <div class="usecase-body">
        <span class="usecase-dept">Marketing / Kreatif</span>
        <p class="usecase-scenario">Minta beberapa versi judul promo sekaligus, bukan satu saja.</p>
    </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-visual"></div>
    <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Susun ringkasan temuan dengan format yang sama setiap kali, supaya konsisten.</p>
    </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-visual"></div>
    <div class="usecase-body">
        <span class="usecase-dept">Tax</span>
        <p class="usecase-scenario">Minta penjelasan ringkas satu pasal peraturan pajak, dalam bahasa yang lebih mudah dipahami.</p>
    </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-visual"></div>
    <div class="usecase-body">
        <span class="usecase-dept">Operasional / PPIC</span>
        <p class="usecase-scenario">Minta draf instruksi kerja harian yang singkat, untuk ditempel di area produksi.</p>
    </div>
    </div>
  </div>
</div>
