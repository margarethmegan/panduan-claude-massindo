---
title: Memakai Claude in Chrome
stage: 5
version: 0.3 (langkah-langkah ditulis: pasang ekstensi, mode izin; contoh dipindah sebelum langkah; bagian Coba ini per departemen)
tanggal: 2026-12-06
---

<p class="guide-hook">Membandingkan harga dari lima situs supplier berarti membuka lima tab, menyalin angka satu per satu ke Excel, lalu mengulanginya minggu depan. Pekerjaan klik, salin, tempel seperti ini membosankan dan rawan salah. Claude in Chrome bisa membuka halaman dan membacanya sendiri, langsung dari browser.</p>

## Apa itu Claude in Chrome

**Claude in Chrome** adalah ekstensi yang menghubungkan Claude ke browser Chrome yang dipakai sehari-hari. Dengan izin pengguna, Claude bisa membuka tab, membaca isi halaman, mengisi formulir, dan mengklik, bukan hanya menjawab dari chat. Ini juga jalan keluar saat web search biasa tidak bisa membuka sebuah situs.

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

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt (tiga tab katalog supplier sudah dibuka)</span>
  <span class="hl-yellow">Saya sedang membandingkan supplier busa untuk pembelian bulan depan. Tiga tab katalog supplier fiktif sudah terbuka.</span>
  <span class="hl-green">Bandingkan harga per lembar dan minimum order untuk busa ketebalan 20 cm.</span>
  <span class="hl-pink">Buat tabel ringkas dengan link sumbernya. Jangan klik beli, kirim, atau simpan apa pun.</span>
</div>

## Langkah-langkah

1. Buka Chrome, cari **Claude** di Chrome Web Store, lalu klik **Add to Chrome** (Tambahkan ke Chrome).
2. Login dengan akun Claude kerja, lalu setujui izin yang diminta ekstensi.
3. Klik ikon puzzle di pojok kanan atas Chrome, lalu pin ikon **Claude** supaya selalu terlihat.
4. Buka halaman yang ingin dikerjakan, lalu klik ikon Claude. Panel Claude muncul di sisi kanan browser.
5. Panel awalnya memakai mode **Automatically approve**. Untuk awal, ganti mode di menu kotak chat ke **Manually approve** (Setujui secara manual): Claude bertanya sebelum setiap tindakan.
6. Tulis permintaan seperti contoh di atas. Saat Claude meminta izin di sebuah situs, pilih izinkan sekali, selalu izinkan di situs itu, atau tolak.

**Cara lain:**
- **Dari aplikasi Claude Desktop:** buka **Settings → Customize → Connectors → Claude in Chrome → Configure**, nyalakan, lalu aktifkan di tiap chat (default mati). Claude bisa memakai Chrome dari chat atau Cowork.
- **Browser bawaan Cowork:** Cowork punya browser sendiri untuk tugas web sederhana, tanpa perlu memasang ekstensi.
- **Tanpa ekstensi:** simpan halaman sebagai PDF atau salin isinya, lalu upload ke chat biasa.

Di akun Team, Claude in Chrome aktif secara default, tetapi admin bisa membatasi situs mana saja yang boleh dibuka. Ekstensinya hanya berjalan di Google Chrome di laptop atau komputer, bukan di ponsel.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung memilih mode **Skip all approvals**, padahal belum terbiasa melihat cara Claude bekerja.</p>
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
  <p class="tryout-sub">Ide lain sesuai departemen:</p>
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
