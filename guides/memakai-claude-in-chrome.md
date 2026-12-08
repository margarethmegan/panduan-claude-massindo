---
title: Memakai Claude in Chrome
stage: 4
version: 0.6 (screenshot Chrome Web Store + claude.com/chrome, ilustrasi pin, panel, dan mode)
tanggal: 2026-12-08
inti-untuk: Situs yang perlu login, diklik, atau diisi
inti-hasil: Halaman web dibaca dan dibandingkan oleh Claude
inti-butuh: Ekstensi Claude di Google Chrome (laptop)
---

<p class="guide-hook">Membandingkan harga dari lima situs supplier berarti membuka lima tab, menyalin angka satu per satu ke Excel, lalu mengulanginya minggu depan. Pekerjaan klik, salin, tempel seperti ini membosankan dan rawan salah. Claude in Chrome bisa membuka halaman dan membacanya sendiri, langsung dari browser.</p>

<div class="video-embed-wrap">
  <div class="video-embed">
    <iframe src="https://www.youtube-nocookie.com/embed/C-5wF6tkQ2Q" title="Claude Cowork is now your Chrome side panel" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
  </div>
  <p class="video-caption">Lihat dulu cara kerjanya (video resmi Anthropic, bahasa Inggris). Claude bekerja di panel samping Chrome: membuka halaman, mengklik, dan mengisi formulir sendiri.</p>
</div>

## Apa itu Claude in Chrome

**Claude in Chrome** adalah ekstensi yang menghubungkan Claude ke browser Chrome yang dipakai sehari-hari. Dengan izin pengguna, Claude bisa membuka tab, membaca isi halaman, mengisi formulir, dan mengklik, bukan hanya menjawab dari chat.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">TANPA CLAUDE IN CHROME</span>
    <strong>Disalin manual ke chat</strong>
    <span class="desc">Isi halaman web harus disalin atau ditempel satu per satu sebelum Claude bisa membantu.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">DENGAN CLAUDE IN CHROME</span>
    <strong>Claude membuka sendiri halamannya</strong>
    <span class="desc">Claude membaca, mengisi, atau membandingkan beberapa halaman langsung di browser yang sama.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Yang perlu diawasi</span>
    <p>Claude in Chrome selalu meminta izin sebelum download file, memasukkan informasi sensitif, atau menghapus sesuatu secara permanen. Pembelian, pembayaran, dan membuat akun tidak akan dilakukannya sama sekali. Tetap awasi saat Claude bekerja, terutama di situs yang belum dikenal.</p>
  </div>
</div>

## Web search atau Claude in Chrome?

Keduanya membuat Claude bisa memakai internet, tapi caranya berbeda. **Web search** membuat Claude bisa *mencari dan membaca* halaman yang terbuka untuk umum, mirip meminta seseorang mencarikan info di internet. **Claude in Chrome** memberi Claude "tangan" di browser: dia bisa membuka halaman yang perlu login, mengklik, mengisi formulir, dan berpindah dari satu halaman ke halaman lain, seperti saat mengerjakannya sendiri.

Web search kadang tidak cukup, karena banyak halaman tidak bisa dibuka lewat pencarian: harus login dulu, isinya baru muncul setelah diklik, atau situsnya menolak akses otomatis. Untuk memilih, cukup jawab tiga pertanyaan ini:

<div class="decision">
  <div class="decision-row">
    <div class="decision-q"><span class="decision-num">1</span>Halamannya bisa dibuka siapa saja, tanpa login?</div>
    <div class="decision-branch"><span class="decision-ans">Tidak</span><span class="decision-out decision-out--chrome">Claude in Chrome</span></div>
  </div>
  <div class="decision-link" aria-hidden="true"><span>Ya ↓</span></div>
  <div class="decision-row">
    <div class="decision-q"><span class="decision-num">2</span><span>Cukup dibaca dan diringkas saja?<span class="decision-hint">Kalau perlu klik, isi formulir, atau pindah halaman, jawab Tidak.</span></span></div>
    <div class="decision-branch"><span class="decision-ans">Tidak</span><span class="decision-out decision-out--chrome">Claude in Chrome</span></div>
  </div>
  <div class="decision-link" aria-hidden="true"><span>Ya ↓</span></div>
  <div class="decision-row">
    <div class="decision-q"><span class="decision-num">3</span>Web search berhasil membuka situsnya?</div>
    <div class="decision-branch"><span class="decision-ans">Tidak</span><span class="decision-out decision-out--chrome">Claude in Chrome</span></div>
  </div>
  <div class="decision-link" aria-hidden="true"><span>Ya ↓</span></div>
  <div class="decision-end"><span class="decision-out decision-out--search">Web search sudah cukup</span></div>
</div>

<div class="alert-box">
  <span class="alert-icon">!</span>
  <div>
    <span class="alert-label">Tidak semua situs bisa dibuka</span>
    <p>Beberapa situs, misalnya <strong>Shopee</strong>, juga memblokir Claude in Chrome. Kalau situs yang dibutuhkan tidak bisa dibuka, atau sedang mencari solusi Claude yang sangat spesifik untuk pekerjaan tim, tanyakan ke tim Business Process: <a href="kontak.html">hubungi di sini</a>.</p>
  </div>
</div>

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt (tiga tab katalog supplier sudah dibuka)</span>
  <span class="hl-yellow">Saya sedang membandingkan supplier busa untuk pembelian bulan depan. Tiga tab katalog supplier fiktif sudah terbuka.</span>
  <span class="hl-green">Bandingkan harga per lembar dan minimum order untuk busa ketebalan 20 cm.</span>
  <span class="hl-pink">Buat tabel ringkas dengan link sumbernya. Jangan klik beli, kirim, atau simpan apa pun.</span>
</div>

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Kumpulkan status tagihan dari portal vendor atau ekspedisi, tanpa melakukan pembayaran.</li>
    <li><b>Corporate Finance</b> Buka beberapa situs properti, catat harga, luas, link, dan tanggal listing.</li>
    <li><b>Accounting</b> Buka halaman kurs resmi, catat kurs untuk tanggal yang dibutuhkan.</li>
    <li><b>Tax</b> Cek halaman pengumuman resmi pajak dan rangkum yang baru.</li>
    <li><b>Internal Audit</b> Telusuri halaman regulasi dan simpan daftar sumbernya.</li>
    <li><b>Purchasing</b> Bandingkan harga dan minimum order dari katalog supplier.</li>
    <li><b>HR</b> Telusuri lowongan serupa dan kisaran gaji pasar di situs lowongan.</li>
    <li><b>Sales</b> Cek tampilan, harga, dan ongkir toko online sendiri vs kompetitor sebagai pembeli.</li>
    <li><b>Marketing / Kreatif</b> Kumpulkan contoh iklan kompetitor dari pustaka iklan publik.</li>
    <li><b>R&amp;D</b> Telusuri situs produsen bahan dan rangkum spesifikasi teknisnya.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Cek jadwal kedatangan kapal atau kiriman bahan di situs pelacakan.</li>
    <li><b>Quality Control</b> Cari ulasan produk di marketplace dan catat keluhan mutu.</li>
    <li><b>Delivery &amp; ACS</b> Lacak status resi beberapa kiriman sekaligus.</li>
    <li><b>IT</b> Uji alur halaman web dan catat bagian yang error.</li>
  </ul>
</div>

## Langkah-langkah

<ol class="step-list">
  <li>
    Buka Chrome, lalu buka <a href="https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn" target="_blank" rel="noopener">halaman ekstensi Claude di Chrome Web Store</a>. Pastikan penerbitnya <strong>claude.com</strong> dengan tanda centang biru (1), supaya tidak salah pasang ekstensi tiruan. Klik <strong>Add to Chrome</strong> (2).
    <figure class="guide-figure step-figure"><img src="assets/img/chrome/langkah-web-store.webp" alt="Halaman ekstensi Claude di Chrome Web Store: penerbit claude.com dengan tanda centang (1) dan tombol Add to Chrome (2) dilingkari merah." loading="lazy"></figure>
  </li>
  <li>Login dengan akun Claude kerja, lalu setujui izin yang diminta ekstensi.</li>
  <li>
    Klik ikon puzzle di pojok kanan atas Chrome (1), lalu klik ikon pin di samping <strong>Claude</strong> (2) supaya ikonnya selalu terlihat.
    <figure class="guide-figure step-figure"><img src="assets/img/chrome/ilustrasi-pin.webp" alt="Ilustrasi toolbar Chrome: ikon puzzle (1) dan baris Claude dengan ikon pin di menu Extensions (2) dilingkari merah." loading="lazy"><figcaption class="guide-figure-caption">Ilustrasi sederhana. Tampilan asli di Chrome bisa sedikit berbeda.</figcaption></figure>
  </li>
  <li>
    Buka halaman yang ingin dikerjakan, lalu klik ikon Claude (1). Panel Claude muncul di sisi kanan browser (2).
    <figure class="guide-figure step-figure"><img src="assets/img/chrome/ilustrasi-buka-panel.webp" alt="Ilustrasi Chrome: ikon Claude di toolbar (1) dan panel Claude di sisi kanan browser (2) dilingkari merah." loading="lazy"><figcaption class="guide-figure-caption">Ilustrasi sederhana. Tampilan asli di Chrome bisa sedikit berbeda.</figcaption></figure>
  </li>
  <li>
    Pilih mode lewat menu di kotak chat (2). Ada tiga: <strong>Manually approve</strong> (Claude bertanya sebelum setiap tindakan), <strong>Automatically approve</strong> (Claude terus bekerja, dan tindakan berisiko diperiksa serta diblokir otomatis), dan <strong>Skip all approvals</strong> (Claude bekerja tanpa meminta persetujuan). Untuk awal, pilih <strong>Manually approve</strong> (1).
    <figure class="guide-figure step-figure"><img src="assets/img/chrome/ilustrasi-pilih-mode.webp" alt="Ilustrasi panel Claude: pilihan Manually approve di menu mode (1) dan tombol menu mode di kotak chat (2) dilingkari merah." loading="lazy"><figcaption class="guide-figure-caption">Ilustrasi sederhana. Tampilan asli di Chrome bisa sedikit berbeda.</figcaption></figure>
  </li>
  <li>Buka hanya tab yang dibutuhkan untuk tugas itu, lalu tulis permintaan seperti contoh di atas. Saat Claude meminta izin di sebuah situs, pilih izinkan sekali, selalu izinkan di situs itu, atau tolak.</li>
</ol>

**Cara lain:**

- **Dari claude.com/chrome:** buka [claude.com/chrome](https://claude.com/chrome), lalu klik **Add to Chrome**.

<figure class="guide-figure step-figure"><img src="assets/img/chrome/cara-lain-claude-com.webp" alt="Halaman claude.com/chrome dengan tombol Add to Chrome dilingkari merah (1)." loading="lazy"></figure>

- **Dari aplikasi Claude Desktop:** nyalakan Claude in Chrome di **Customize → Connectors**, lalu aktifkan di chat atau Cowork.
- **Tanpa ekstensi:** simpan halaman sebagai PDF, lalu upload ke chat biasa.

Admin bisa membatasi situs mana saja yang boleh dibuka. Kalau Claude in Chrome tidak bisa dipakai, kirim pertanyaan lewat tombol "Tanya cepat" di bawah. Ekstensinya hanya berjalan di Google Chrome di laptop atau komputer, bukan di ponsel.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung memilih mode <strong>Skip all approvals</strong>, padahal belum terbiasa melihat cara Claude bekerja.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membiarkan Claude mengisi formulir lalu mengirimnya tanpa diperiksa dulu.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa mencabut izin "selalu izinkan" untuk situs yang sudah tidak dipakai, terutama di laptop yang dipakai bersama.</p>
  </div>
</div>

## Bacaan Resmi

- [Mulai menggunakan Claude di Chrome](https://support.claude.com/id/articles/12012173-mulai-menggunakan-claude-di-chrome) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Panduan izin Claude di Chrome](https://support.claude.com/id/articles/12902446) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Buka 2-3 halaman web yang mau dibandingkan, lalu ketik:</p>
    <p class="tryout-prompt">Bandingkan halaman ini dalam satu tabel. Jangan klik beli, kirim, atau simpan apa pun.</p>
  </div>
</div>
