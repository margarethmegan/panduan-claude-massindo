---
title: Claude sebagai Asisten Riset
stage: 3
version: 0.4 (dibingkai ulang: Claude sebagai asisten riset; langkah kaku diganti cara mengatur permintaan riset)
tanggal: 2026-12-08
inti-untuk: Mencari dan merangkum info dari internet: harga, regulasi, kompetitor, studi
inti-hasil: Ringkasan riset dari sumber yang dipilih sendiri, lengkap dengan link
inti-butuh: Web search menyala (biasanya sudah menyala)
---

<p class="guide-hook">Harga pasaran kompetitor, aturan pajak yang baru keluar, tren desain kamar tidur tahun ini: info seperti ini cepat berubah. Mencarinya sendiri berarti membuka belasan tab dan membandingkannya satu per satu. Claude bisa mengerjakan bagian itu, seperti asisten riset yang mencari, membaca, dan merangkum, lalu menyerahkan hasilnya lengkap dengan sumber.</p>

## Apa yang bisa diriset Claude

Claude tidak hanya menjawab dari ingatannya. Dengan **web search**, Claude membuka internet, membaca beberapa sumber, lalu merangkumnya dengan link ke setiap sumber. Tidak ada urutan langkah khusus: cukup minta seperti meminta tolong asisten riset.

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/websearch/ilustrasi-web-search.webp" alt="Ilustrasi: Claude membandingkan tiga listing sewa gudang (Rp80 jt, Rp90 jt, Rp95 jt) dari internet dan merangkumnya jadi kisaran Rp80–95 juta per tahun, lengkap dengan link Buka sumber. Seorang karyawan memeriksa sumbernya dengan kaca pembesar." loading="lazy">
  <figcaption class="guide-figure-caption">Claude mencari dari beberapa sumber, merangkum hasilnya, dan menyertakan link supaya angkanya bisa dicek sendiri.</figcaption>
</figure>

Yang bisa diminta, misalnya:

<div class="idea-chips">
  <span>Bandingkan harga kompetitor</span>
  <span>Rangkum regulasi terbaru</span>
  <span>Cari studi atau jurnal</span>
  <span>Cek berita soal satu perusahaan</span>
  <span>Kumpulkan data pasar</span>
  <span>Cari praktik terbaik di industri lain</span>
  <span>…dan banyak lagi</span>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kapan Claude perlu mencari</span>
    <p>Untuk konsep, definisi, atau cara menulis rumus, Claude bisa langsung menjawab dari pengetahuannya. Untuk hal yang berubah-ubah atau baru terjadi, seperti harga, berita, dan regulasi, Claude perlu mencari dulu. Web search biasanya sudah menyala. Kalau belum, klik <strong>+</strong> di kotak chat lalu nyalakan <strong>Web search</strong>.</p>
  </div>
</div>

## Atur risetnya sesuai kebutuhan

Seperti memberi arahan ke asisten, permintaan riset bisa diatur: sumber mana yang dipakai, seberapa baru, dan bentuk hasilnya. Cukup tambahkan satu kalimat di prompt:

<div class="sop-map">
  <div class="sop-map-head">
    <span class="sop-map-side"><span class="sop-map-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg></span>Yang dibutuhkan</span>
    <span class="sop-map-gap" aria-hidden="true"></span>
    <span class="sop-map-side sop-map-side--claude"><span class="sop-map-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg></span>Tambahkan di prompt</span>
  </div>
  <div class="sop-map-row">
    <div><strong>Hanya dari situs tertentu</strong>Misalnya situs resmi pemerintah.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Pakai hanya sumber dari pajak.go.id dan jdih.kemenkeu.go.id."</strong></div>
  </div>
  <div class="sop-map-row">
    <div><strong>Info yang masih baru</strong>Supaya tidak memakai data lama.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Pakai hanya sumber yang terbit setelah Januari 2026."</strong></div>
  </div>
  <div class="sop-map-row">
    <div><strong>Sumber akademik</strong>Untuk riset bahan, kesehatan tidur, atau metode.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Pakai hanya jurnal ilmiah atau penelitian universitas."</strong></div>
  </div>
  <div class="sop-map-row">
    <div><strong>Menghindari sumber lemah</strong>Blog, forum, atau artikel iklan.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Jangan pakai blog, forum, atau artikel sponsor."</strong></div>
  </div>
  <div class="sop-map-row">
    <div><strong>Cakupan tertentu</strong>Pasar Indonesia, atau justru luar negeri.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Fokus ke pasar Indonesia, utamakan sumber berbahasa Indonesia."</strong></div>
  </div>
  <div class="sop-map-row">
    <div><strong>Hasil yang mudah dicek</strong>Setiap angka bisa ditelusuri.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Buat tabel: temuan, sumber, link, dan tanggal terbit."</strong></div>
  </div>
  <div class="sop-map-row">
    <div><strong>Tahu mana yang belum pasti</strong>Supaya tidak salah mengambil keputusan.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>"Tandai temuan yang hanya punya satu sumber atau sumbernya saling bertentangan."</strong></div>
  </div>
</div>

Batasan ini bisa digabung sesuai kebutuhan. Makin jelas arahannya, makin sedikit sumber yang tidak relevan.

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  <span class="hl-yellow">Saya staf R&amp;D di perusahaan kasur dan sedang menyiapkan bahan rapat soal busa memory foam.</span>
  <span class="hl-green">Cari penelitian tentang pengaruh memory foam terhadap suhu tubuh saat tidur. Pakai hanya jurnal ilmiah yang terbit setelah 2020.</span>
  <span class="hl-pink">Buat tabel: temuan utama, nama jurnal, tahun, dan link.</span>
</div>

Claude mencari, membaca beberapa penelitian, lalu menyusun tabelnya. Kalau hasilnya belum pas, arahkan lagi di chat yang sama, misalnya: "tambahkan 2 penelitian lagi dari Asia" atau "sumber nomor 3 bukan jurnal, ganti."

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Bandingkan biaya dan syarat layanan pembayaran antar bank, hanya dari situs resmi bank.</li>
    <li><b>Corporate Finance</b> Cari kisaran harga sewa atau tanah di satu daerah, hanya listing 6 bulan terakhir, dengan link.</li>
    <li><b>Accounting</b> Cari penjelasan standar akuntansi (PSAK) untuk satu kasus, utamakan sumber IAI.</li>
    <li><b>Tax</b> Cek perubahan aturan PPN atau PPh tahun ini, hanya dari situs resmi DJP dan Kemenkeu.</li>
    <li><b>Internal Audit</b> Cari praktik audit berbasis risiko untuk perusahaan banyak cabang, dari standar IIA atau jurnal.</li>
    <li><b>Purchasing</b> Cari tren harga bahan baku dan kurs sebelum negosiasi, data 3 bulan terakhir.</li>
    <li><b>HR</b> Cek aturan ketenagakerjaan atau BPJS terbaru, hanya dari situs pemerintah.</li>
    <li><b>Sales</b> Riset harga dan promo kompetitor untuk ukuran yang sama, dari situs resmi brand.</li>
    <li><b>Marketing / Kreatif</b> Cari tren konten dan desain kamar tidur tahun ini, tanpa artikel sponsor.</li>
    <li><b>R&amp;D</b> Riset teknologi busa, per, atau kain terbaru, hanya dari jurnal ilmiah dan paten.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Cari kalender libur dan musim yang memengaruhi permintaan tahun depan.</li>
    <li><b>Quality Control</b> Cari standar uji mutu kasur (SNI atau internasional) dari situs lembaga standar.</li>
    <li><b>Delivery &amp; ACS</b> Cari praktik terbaik penjadwalan rute pengiriman dari studi kasus perusahaan logistik.</li>
    <li><b>IT</b> Cek peringatan keamanan terbaru untuk software yang dipakai, hanya dari situs vendor.</li>
  </ul>
</div>

## Tips riset

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Buka minimal satu sumber</span>
    <p>Ringkasan Claude bisa saja keliru atau memakai info lama. Sebelum angka atau fakta dipakai, klik link sumbernya dan pastikan isinya cocok. Caranya ada di <a href="guide.html?g=memeriksa-jawaban-claude">Memeriksa Jawaban Claude</a>.</p>
  </div>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Untuk riset yang lebih dalam: Research</span>
    <p>Klik <strong>+</strong>, pastikan <strong>Web search</strong> menyala, lalu pilih <strong>Research</strong>. Claude menjalankan banyak pencarian berturut-turut dan menyusun laporan lengkap dengan sumbernya. Hasilnya lebih lama keluar dan lebih cepat menghabiskan batas pemakaian, jadi pakai untuk riset yang memang besar, misalnya membandingkan kompetitor.</p>
  </div>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Kalau situsnya tidak bisa dibuka</span>
    <p>Sebagian situs memblokir web search, atau isinya baru terlihat setelah login. Untuk situs seperti ini, pakai <strong>Claude in Chrome</strong>, yang membuka dan membaca halaman langsung di browser. Caranya ada di <a href="guide.html?g=memakai-claude-in-chrome">Memakai Claude in Chrome</a>.</p>
  </div>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menyalin ringkasan Claude langsung tanpa membuka satu pun sumbernya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak menyebut sumber atau rentang waktu yang diinginkan, lalu kecewa karena hasilnya dari blog atau artikel lama.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Memakai hasil riset untuk keputusan penting padahal sumbernya cuma satu dan tidak jelas asalnya.</p>
  </div>
</div>

## Bacaan Resmi

- [Aktifkan dan gunakan pencarian web](https://support.claude.com/id/articles/10684626-mengaktifkan-dan-menggunakan-web-search) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Pilih satu hal yang biasanya dicari sendiri di Google, lalu minta Claude merisetnya dengan arahan sumber dan waktu.</p>
    <p class="tryout-prompt">Riset [topik] untuk saya. Pakai hanya [jenis sumber, misalnya situs resmi atau jurnal ilmiah] yang terbit setelah [bulan dan tahun]. Buat tabel berisi temuan, sumber, link, dan tanggal terbit.</p>
  </div>
</div>
