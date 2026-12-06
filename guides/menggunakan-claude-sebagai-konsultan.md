---
title: Menggunakan Claude sebagai Konsultan
stage: 2
version: 0.3 (diarahkan ke orang yang punya target tapi buntu; Claude sebagai teman brainstorming dan pemberi saran; tips memberi konteks; bagian Coba ini per departemen)
tanggal: 2026-12-06
---

<p class="guide-hook">Target bulan ini sudah jelas, tapi cara mencapainya belum. Sudah mencoba beberapa hal, hasilnya belum bergerak, dan tidak tahu harus mulai dari mana lagi. Di titik buntu seperti ini, Claude bisa jadi teman brainstorming: diajak berpikir, ditanya pendapat, dan diminta saran yang jujur.</p>

## Saat punya target, tapi buntu

Claude tidak hanya untuk mengerjakan tugas yang sudah jelas langkahnya. Saat belum tahu langkahnya, Claude bisa diajak berdiskusi seperti konsultan: membantu memetakan masalah, menawarkan beberapa pilihan strategi, dan menunjukkan risiko yang belum terpikir.

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Teman brainstorming</strong>
    <span class="desc">Melempar banyak ide dari berbagai sudut, lalu membantu memilih yang paling masuk akal.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Pemberi saran</strong>
    <span class="desc">Menyusun langkah konkret dari kondisi sekarang menuju target, beserta prioritasnya.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Peninjau jujur</strong>
    <span class="desc">Mencari kelemahan rencana sebelum dibawa ke atasan, bukan ikut membenarkan.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa perlu diminta tegas</span>
    <p>Tanpa arahan, Claude cenderung mengikuti arah yang sudah dibawa dalam prompt dan terdengar setuju. Supaya sarannya tajam, minta secara eksplisit: "anggap kamu konsultan independen, beri pendapat jujur, jangan basa-basi."</p>
  </div>
</div>

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt (file terlampir)</span>
  <span class="hl-yellow">Saya kepala showroom fiktif "Kasur Nyaman" di Bandung. Target Desember Rp 900 juta, tiga bulan terakhir rata-rata Rp 720 juta. Terlampir data penjualan 12 bulan, foto area display, dan daftar promo yang sedang jalan (data contoh).</span>
  <span class="hl-green">Anggap kamu konsultan retail yang independen. Analisis dulu datanya, lalu beri 3 strategi paling realistis untuk menutup selisihnya, plus risikonya masing-masing.</span>
  <span class="hl-pink">Tulis sebagai tabel: Strategi | Perkiraan dampak | Biaya | Risiko. Tanya dulu kalau ada informasi yang kurang.</span>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Tips: makin lengkap konteksnya, makin berguna sarannya</span>
    <p>Saran Claude hanya sebagus informasi yang diberikan. Misalnya untuk tim sales yang mengejar target, berikan dulu <strong>data histori penjualan</strong> untuk dianalisis, sebelum meminta saran.</p>
    <p>Konteks juga tidak harus berupa angka. Boleh foto toko, foto display dan materi promosi, daftar program atau diskon yang sedang berjalan, sampai katalog dan daftar harga kompetitor.</p>
  </div>
</div>

## Langkah-langkah

1. Tuliskan targetnya dengan jelas, beserta kondisi saat ini (angka sekarang, tenggat, apa yang sudah dicoba).
2. Upload konteks pendukung: data histori, foto, daftar program, atau materi kompetitor.
3. Beri Claude peran konsultan independen, lalu minta analisis dulu sebelum saran, seperti contoh di atas.
4. Tanggapi sarannya seperti berdiskusi dengan orang: setuju, bantah, atau minta dijelaskan. Misalnya: "strategi kedua butuh anggaran, ada versi tanpa biaya tambahan?"
5. Kalau sudah ada rencana, balik perannya: minta Claude mencari 3 kelemahan terbesar rencana itu.
6. Keputusan akhir tetap diambil sendiri. Saran Claude adalah bahan pertimbangan, bukan pengganti persetujuan atasan.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung bertanya "bagaimana cara naikkan penjualan?" tanpa data atau konteks apa pun. Jawabannya jadi umum dan tidak bisa dipakai.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Hanya bertanya "bagaimana menurutmu?" tanpa memberi peran. Jawabannya cenderung terlalu setuju.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menerima saran pertama begitu saja. Diskusikan, bantah, dan minta alternatif, seperti dengan konsultan sungguhan.</p>
  </div>
</div>

## Bacaan Resmi

- [Memahami fitur personalisasi Claude](https://support.claude.com/id/articles/10185728-memahami-fitur-personalisasi-claude) — *artikel Claude Help Center (Bahasa Indonesia), bagian menentukan peran Claude*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Ambil satu rencana kerja, lalu ketik:</p>
    <p class="tryout-prompt">Anggap kamu konsultan independen. Cari 3 kelemahan terbesar. Tanya dulu kalau konteks kurang. Jangan basa-basi.</p>
  </div>
  <p class="tryout-sub">Ide lain sesuai departemen:</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Uji urutan prioritas pembayaran saat dana terbatas: apa risikonya?</li>
    <li><b>Corporate Finance</b> Minta Claude menyerang asumsi di proyeksi anggaran sebelum rapat direksi.</li>
    <li><b>Accounting</b> Minta tinjauan jadwal closing: di mana hambatannya dan apa yang bisa dimajukan?</li>
    <li><b>Tax</b> Anggap Claude pemeriksa pajak: dokumen apa yang akan dia tanyakan?</li>
    <li><b>Internal Audit</b> Minta Claude menyusun cara memilih cabang yang diaudit berdasarkan risiko.</li>
    <li><b>Purchasing</b> Latihan negosiasi: Claude jadi supplier yang menolak turun harga.</li>
    <li><b>HR</b> Latihan percakapan evaluasi kinerja yang sulit.</li>
    <li><b>Sales</b> Latihan menjawab keberatan pembeli soal harga kasur.</li>
    <li><b>Marketing / Kreatif</b> Minta Claude menilai konsep kampanye dari sudut pembeli yang ragu.</li>
    <li><b>R&amp;D</b> Minta Claude mencari risiko produksi dan biaya dari ide produk baru.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Tanyakan apa yang terjadi pada rencana produksi kalau pesanan naik 30%.</li>
    <li><b>Quality Control</b> Minta Claude mencari akar masalah satu cacat berulang dengan metode 5 Why.</li>
    <li><b>Delivery &amp; ACS</b> Minta tinjauan alur komplain: di mana waktu paling banyak terbuang?</li>
    <li><b>IT</b> Minta Claude meninjau rencana backup atau akses: apa titik lemahnya?</li>
  </ul>
</div>
