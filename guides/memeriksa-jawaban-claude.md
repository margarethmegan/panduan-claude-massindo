---
title: Memeriksa Jawaban Claude
stage: 1
version: 0.6 (hook pembuka, kotak tips akurasi, placeholder tangkapan layar dihapus, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Claude menulis dengan sangat meyakinkan, dan justru di situ risikonya: satu angka yang keliru bisa ikut terkirim ke atasan tanpa ada yang sadar. Tidak perlu curiga pada setiap jawaban. Cukup tahu bagian mana yang perlu dicek, dan cara mengeceknya dengan cepat.</p>

## Ini bukan alasan untuk ragu memakai Claude

Claude sangat membantu untuk sebagian besar tugas sehari-hari. Panduan ini hanya kebiasaan jaga-jaga, untuk saat hasilnya menyangkut angka, tanggal, atau hal penting.

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa Claude kadang salah</span>
    <p>Claude menjawab dengan menyusun kata yang paling masuk akal berdasarkan apa yang sudah diberikan di percakapan. Kalau konteksnya kurang lengkap, dia tetap mencoba menjawab — dan kadang "mengisi celah" itu dengan sesuatu yang terdengar yakin, padahal keliru.</p>
    <p>Ini bukan tanda Claude tidak mampu. Artinya, untuk hal yang penting, satu langkah cek cepat membuat hasilnya lebih bisa diandalkan.</p>
  </div>
</div>

## Yang sering salah, dan cara memeriksanya

<div class="flow-grid">
  <div class="flow-step flow-step--pink">
    <span class="flow-num">AWAS</span>
    <strong>Angka, tanggal, nama, kutipan</strong>
    <span class="flow-desc">Paling sering meleset, meski terdengar yakin.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--green">
    <span class="flow-num">CARA CEK</span>
    <strong>Minta sumbernya, lalu cocokkan</strong>
    <span class="flow-desc">Tanyakan asalnya (file, web, atau kesimpulan sendiri), lalu bandingkan ke sumber aslinya.</span>
  </div>
</div>

## Contoh nyata

<div class="chat-mockup">
  <span class="chat-label">Contoh (data fiktif)</span>
  Admin meminta Claude meringkas "Laporan Stok Kasur November". Claude menulis: <strong>"total stok akhir 1.240 unit."</strong> Setelah dicek ke file asli, angka itu tidak ada di sana — Claude mengarangnya sendiri.
  <br><br>
  <span class="chat-label">Prompt untuk memeriksa sumbernya</span>
  Dari jawaban tadi, mana yang diambil dari file saya, mana yang dari web, dan mana yang kesimpulanmu sendiri? Tandai bagian yang kurang yakin.
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Tips: supaya jawaban lebih akurat sejak awal</span>
    <p><strong>Tetapkan batasan yang tegas.</strong> Tulis di prompt: "Jawab hanya berdasarkan file/teks yang saya berikan. Kalau ada data yang kurang atau tidak jelas, tanyakan dulu ke saya." Claude jadi lebih jarang mengarang.</p>
    <p><strong>Berikan file sumbernya.</strong> Untuk angka dan data internal, upload filenya, jangan mengandalkan ingatan Claude.</p>
    <p><strong>Minta asal setiap angka.</strong> Misalnya: "sebutkan dari sheet dan baris mana setiap angka diambil", supaya pengecekan lebih cepat.</p>
  </div>
</div>

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Cocokkan beberapa tagihan di rekap pembayaran dengan faktur asli.</li>
    <li><b>Corporate Finance</b> Minta Claude menjelaskan dasar pembagian biaya antar perusahaan dengan bahasa biasa, lalu cocokkan dengan memo.</li>
    <li><b>Accounting</b> Minta total debit dan kredit dicocokkan, lalu selisihnya dijelaskan.</li>
    <li><b>Tax</b> Minta kutipan pasal dan link resmi, lalu buka dan baca sendiri.</li>
    <li><b>Internal Audit</b> Minta setiap temuan dipisah: fakta dari data, atau dugaan.</li>
    <li><b>Purchasing</b> Cocokkan harga dan termin di tabel perbandingan dengan penawaran asli.</li>
    <li><b>HR</b> Cek ulang semua nama, tanggal, dan nomor di draf surat.</li>
    <li><b>Sales</b> Cocokkan total penjualan di ringkasan dengan file sumber.</li>
    <li><b>Marketing / Kreatif</b> Cek setiap klaim produk di draf iklan ke spesifikasi resmi.</li>
    <li><b>R&amp;D</b> Minta Claude menandai angka spesifikasi yang tidak punya sumber.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Hitung ulang 3 SKU dari usulan jumlah produksi atau pemesanan.</li>
    <li><b>Quality Control</b> Cocokkan jumlah cacat per jenis dengan lembar inspeksi.</li>
    <li><b>Delivery &amp; ACS</b> Cek alamat, nomor pesanan, dan tanggal janji kirim sebelum balasan dikirim.</li>
    <li><b>IT</b> Uji script dari Claude di data contoh sebelum dipakai.</li>
  </ul>
</div>

## Langkah-langkah

1. Perhatikan bagian yang memuat angka, tanggal, nama, atau kutipan.
2. Tanyakan "ini diambil dari mana?" (pakai contoh prompt di atas). Masih ragu setelah dijawab? Tanyakan ulang dengan kalimat lain — kalau jawabannya berbeda, itu tanda perlu cek manual.
3. Kalau sumbernya file sendiri, buka filenya dan cocokkan.
4. Kalau sumbernya web, buka link-nya dan periksa isinya benar-benar sama.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Percaya karena jawabannya terdengar yakin.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak mencocokkan angka ke file aslinya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menganggap Claude mengetahui data internal Massindo, padahal tidak pernah diberi tahu.</p>
  </div>
</div>

## Bacaan Resmi

- [Claude memberikan respons yang tidak akurat atau menyesatkan. Apa yang terjadi?](https://support.claude.com/id/articles/8525154-claude-memberikan-respons-yang-salah-atau-menyesatkan-apa-yang-terjadi) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Ambil satu jawaban Claude yang berisi angka, lalu ketik:</p>
    <p class="tryout-prompt">Tunjukkan asal setiap angka (file dan bagian mana). Tandai mana yang asumsimu sendiri.</p>
  </div>
</div>
