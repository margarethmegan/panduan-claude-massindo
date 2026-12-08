---
title: Memakai Web Search dan Riset
stage: 3
version: 0.3 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
inti-untuk: Info yang cepat berubah: harga, berita, regulasi
inti-hasil: Ringkasan dengan link sumber yang bisa dicek
inti-butuh: Web search menyala di kotak chat
---

<p class="guide-hook">Harga pasaran kompetitor, aturan pajak yang baru keluar, tren desain kamar tidur tahun ini: info seperti ini cepat berubah. Mencarinya sendiri berarti membuka belasan tab dan membandingkannya satu per satu. Dengan web search, Claude bisa mencarikan dan merangkumnya, lengkap dengan sumber yang bisa dicek.</p>

## Kapan perlu web search

Biasanya Claude menjawab dari pengetahuannya sendiri. Tapi untuk hal yang berubah-ubah atau baru terjadi, dia perlu membuka internet dulu. Ini disebut **web search**.

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/websearch/ilustrasi-web-search.webp" alt="Ilustrasi: Claude membandingkan tiga listing sewa gudang (Rp80 jt, Rp90 jt, Rp95 jt) dari internet dan merangkumnya jadi kisaran Rp80–95 juta per tahun, lengkap dengan link Buka sumber. Seorang karyawan memeriksa sumbernya dengan kaca pembesar." loading="lazy">
  <figcaption class="guide-figure-caption">Claude mencari dari beberapa sumber, merangkum hasilnya, dan menyertakan link supaya angkanya bisa dicek sendiri.</figcaption>
</figure>

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">CUKUP INGATAN</span>
    <strong>Pengetahuan umum</strong>
    <span class="desc">Konsep, definisi, cara menulis rumus. Bisa dijawab langsung.</span>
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

Claude akan mencari di internet, meringkas, lalu menampilkan link sumbernya.

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Bandingkan biaya dan syarat layanan pembayaran antar bank.</li>
    <li><b>Corporate Finance</b> Cari kisaran harga sewa atau tanah di satu daerah, dengan link listing.</li>
    <li><b>Accounting</b> Cari penjelasan standar akuntansi (PSAK) untuk satu kasus.</li>
    <li><b>Tax</b> Cek perubahan aturan PPN atau PPh terbaru dari situs resmi.</li>
    <li><b>Internal Audit</b> Cari praktik audit berbasis risiko untuk perusahaan banyak cabang.</li>
    <li><b>Purchasing</b> Cari tren harga bahan baku dan kurs sebelum negosiasi.</li>
    <li><b>HR</b> Cek aturan ketenagakerjaan atau BPJS terbaru.</li>
    <li><b>Sales</b> Riset harga dan promo kompetitor untuk ukuran yang sama.</li>
    <li><b>Marketing / Kreatif</b> Cari tren konten dan desain kamar tidur tahun ini.</li>
    <li><b>R&amp;D</b> Riset teknologi busa, per, atau kain terbaru dan siapa pemasoknya.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Cari kalender libur dan musim yang memengaruhi permintaan.</li>
    <li><b>Quality Control</b> Cari standar uji mutu kasur (SNI atau internasional).</li>
    <li><b>Delivery &amp; ACS</b> Cari praktik terbaik penjadwalan rute pengiriman.</li>
    <li><b>IT</b> Cek peringatan keamanan terbaru untuk software yang dipakai.</li>
  </ul>
</div>

## Langkah-langkah

1. Klik **+** di kotak chat, lalu pastikan **Web search** menyala.
2. Tulis pertanyaan riset, sebutkan topiknya, dan minta Claude mencari di web. Minta juga tanggal setiap sumber, supaya kelihatan apakah infonya masih baru.
3. Baca jawabannya. Biasanya ada daftar sumber dengan link.
4. Buka minimal satu link sumber, cek apakah isinya memang cocok dengan yang dirangkum Claude.
5. Kalau ada yang meragukan atau sumbernya lemah, minta Claude cari ulang: "sumbernya kurang kuat, coba cari yang lebih resmi."

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Kalau web search mentok</span>
    <p>Sebagian situs memblokir web search, atau isinya baru terlihat setelah login. Untuk situs seperti ini, pakai <strong>Claude in Chrome</strong>: ekstensi yang membuat Claude membuka dan membaca halaman langsung di browser Chrome, seperti orang yang sedang browsing. Caranya ada di modul <a href="guide.html?g=memakai-claude-in-chrome">Memakai Claude in Chrome</a>.</p>
  </div>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Untuk riset yang lebih dalam: Research</span>
    <p>Klik <strong>+</strong>, pastikan <strong>Web search</strong> menyala, lalu pilih <strong>Research</strong>. Claude menjalankan beberapa pencarian berturut-turut dan menyusun laporan lengkap dengan sumbernya. Hasilnya lebih lama keluar dan lebih cepat menghabiskan batas pemakaian, jadi pakai untuk riset yang memang besar, misalnya membandingkan kompetitor.</p>
  </div>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menyalin ringkasan Claude langsung tanpa membuka satu pun sumbernya. Ringkasan bisa saja keliru atau sudah usang.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak menyebut dengan jelas bahwa yang dibutuhkan info terkini, jadi Claude menjawab dari pengetahuan lama.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Pakai hasil riset untuk keputusan penting padahal sumbernya cuma satu dan tidak jelas asalnya.</p>
  </div>
</div>

## Bacaan Resmi

- [Aktifkan dan gunakan pencarian web](https://support.claude.com/id/articles/10684626-mengaktifkan-dan-menggunakan-web-search) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Ketik satu pertanyaan kerja yang biasanya dicari di Google, lalu tambahkan:</p>
    <p class="tryout-prompt">Cari di web, utamakan sumber resmi, sertakan link dan tanggalnya.</p>
  </div>
</div>
