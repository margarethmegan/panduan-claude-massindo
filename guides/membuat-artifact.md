---
title: Membuat Artifact
stage: 5
version: 0.5 (dashboard contoh bisa dicoba langsung; screenshot di setiap langkah)
tanggal: 2026-12-08
inti-untuk: Dashboard, kalkulator, checklist, atau tracker
inti-hasil: Alat interaktif yang bisa dibagikan ke tim
inti-butuh: File data (opsional)
---

<p class="guide-hook">Jawaban Claude yang bagus sering tenggelam di antara puluhan pesan chat, lalu harus disalin manual ke dokumen lain. Untuk dashboard, kalkulator, atau tracker yang dipakai setiap hari, cara itu lama-lama merepotkan. Artifact menyimpan hasil kerja di panel tersendiri yang rapi, bisa diklik, dan bisa dibagikan ke tim.</p>

## Apa itu Artifact

**Artifact** adalah hasil kerja yang dibuat Claude di panel terpisah, di samping chat. Bentuknya bisa dashboard dengan grafik, kalkulator, tabel interaktif, checklist, atau halaman sederhana. Artifact dipakai untuk sesuatu yang ingin dipakai ulang atau dibagikan, bukan sekadar dibaca sekali.

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/artifact/ilustrasi-artifact.webp" alt="Ilustrasi: karyawan meminta 'Buat checklist onboarding sebagai Artifact.' Di layar, Claude menampilkan checklist onboarding interaktif (Siapkan laptop, Aktifkan email, Jadwalkan orientasi) dengan tombol Bagikan." loading="lazy">
  <figcaption class="guide-figure-caption">Satu kalimat permintaan, dan hasilnya berupa alat yang bisa diklik dan dibagikan, bukan sekadar teks di chat.</figcaption>
</figure>

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">DI CHAT BIASA</span>
    <strong>Ikut tenggelam di percakapan</strong>
    <span class="desc">Jawaban bercampur dengan pesan lain, susah dicari lagi begitu chat sudah panjang.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">SEBAGAI ARTIFACT</span>
    <strong>Berdiri sendiri, bisa dipakai</strong>
    <span class="desc">Muncul di panel terpisah, bisa diklik dan difilter, direvisi lewat chat, dan dibagikan sebagai link.</span>
  </div>
</div>

## Contoh: data penjualan toko jadi dashboard

Titik awal yang paling berguna adalah file yang sudah ada: misalnya ekspor penjualan dari beberapa toko, dengan banyak jenis informasi sekaligus (transaksi, target, stok, data pelanggan).

<div class="chat-mockup">
  <span class="chat-label">Prompt (file penjualan_toko_2026.xlsx terlampir)</span>
  <span class="hl-yellow">Terlampir data penjualan Januari–September dari 8 toko (data contoh).</span>
  <span class="hl-green">Buatkan dashboard untuk memantau penjualan per bulan dan pencapaian target tiap toko.</span>
  <span class="hl-pink">Buat sebagai Artifact, dengan filter per toko.</span>
</div>

Di bawah ini adalah Artifact hasil prompt tersebut, ditambah satu revisi singkat (lihat langkah 4). Coba langsung: ganti filter **Toko** atau **Kategori**, klik batang grafik atau baris tabel. Semua ini dibuat dari data mentah, tanpa rumus atau pivot table.

<div class="artifact-embed">
  <div class="artifact-embed-bar">
    <span class="artifact-embed-title">Dashboard Penjualan Toko 2026 <em>· data contoh</em></span>
    <span class="artifact-embed-links">
      <a href="demo/dashboard-penjualan-toko.html" target="_blank" rel="noopener">Layar penuh ↗</a>
      <a href="https://claude.ai/artifact/27FFK3YWX5mjmZgQW8oDr9" target="_blank" rel="noopener">Buka di Claude ↗</a>
    </span>
  </div>
  <iframe src="demo/dashboard-penjualan-toko.html" title="Contoh Artifact interaktif: Dashboard Penjualan Toko 2026" loading="lazy"></iframe>
</div>
<p class="artifact-embed-note">Ini salinan interaktif dari Artifact hasil demo. Tombol "Buka di Claude" membuka Artifact aslinya dan hanya bisa dipakai dengan akun Claude Massindo.</p>

## Langkah-langkah

<ol class="step-list">
  <li>
    Buka chat baru di claude.ai, klik <strong>+</strong> (1), lalu upload file penjualan dalam format Excel atau CSV (2).
    <figure class="guide-figure step-figure"><img src="assets/img/artifact/langkah-upload.webp" alt="Kotak chat dengan tombol + (1) dan file penjualan_toko_2026.xlsx yang sudah terlampir (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Tulis prompt seperti contoh di atas (1). Sebut dengan jelas bahwa hasilnya diminta <strong>sebagai Artifact</strong>, lalu jelaskan isi dan tampilan yang diinginkan. Kirim (2).
    <figure class="guide-figure step-figure"><img src="assets/img/artifact/langkah-prompt.webp" alt="Prompt dashboard penjualan sudah diketik di kotak chat (1) dan tombol kirim (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Artifact muncul di panel sebelah kanan chat (1). Coba klik filternya (2) dan cocokkan beberapa angka dengan file asli.
    <figure class="guide-figure step-figure"><img src="assets/img/artifact/langkah-panel.webp" alt="Chat di kiri, Artifact Dashboard Penjualan Toko 2026 di panel kanan (1) dengan filter Toko (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Revisi lewat chat dengan kalimat pendek, misalnya "tambahkan filter kategori produk" (1). Claude mengubah Artifact yang sama, dan filter barunya langsung muncul (2).
    <figure class="guide-figure step-figure"><img src="assets/img/artifact/langkah-revisi.webp" alt="Pesan revisi tambahkan filter kategori produk (1) dan filter Kategori baru di dashboard (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Kalau sudah pas, klik <strong>Share</strong> (1). Di bagian <strong>General access</strong>, pilih <strong>Anyone at Massindo</strong> (2), lalu salin link-nya untuk dikirim ke tim. <strong>Anyone at Massindo</strong> hanya bisa dibuka rekan yang login ke akun Massindo. Jangan pilih <strong>Anyone with the link</strong> untuk data kerja, karena Artifact itu bisa dibuka siapa saja yang mendapat link-nya.
    <figure class="guide-figure step-figure"><img src="assets/img/artifact/langkah-share.webp" alt="Jendela Share this artifact: tombol Share (1) dan pilihan Anyone at Massindo (2) dilingkari merah. Nama dan email pemilik diburamkan." loading="lazy"></figure>
  </li>
  <li>
    Semua Artifact tersimpan di menu <strong>Artifacts</strong> di sidebar (1), jadi bisa dibuka lagi kapan saja (2).
    <figure class="guide-figure step-figure"><img src="assets/img/artifact/langkah-menu-artifacts.webp" alt="Menu Artifacts di sidebar (1) dan kartu Dashboard Penjualan Toko 2026 (2) dilingkari merah. Chat dan Artifact lain diburamkan." loading="lazy"></figure>
  </li>
</ol>

**Cara lain:**
- **Lewat template.** Klik tombol **Output** di kotak chat, lalu pilih jenis hasil (misalnya dokumen, slide, atau data). Cocok kalau belum tahu harus menulis prompt seperti apa.
- **Minta file, bukan Artifact.** Kalau hasilnya harus berupa file Excel, PowerPoint, atau Word untuk dikirim atau di-upload ke sistem lain, minta Claude membuat file yang bisa di-download.
- **Lewat Cowork.** Kalau datanya tersebar di banyak file dalam satu folder, Artifact juga bisa dibuat dari [Claude Cowork](guide.html?g=memakai-claude-cowork).

Kalau Artifact tidak muncul, atau opsi Share ke organisasi tidak bisa dipilih, kirim pertanyaan lewat tombol "Tanya cepat" di bawah.

## Contoh Artifact lain

Geser untuk melihat apa saja yang bisa dibuat dari data kerja sehari-hari. Semua angka di bawah ini fiktif.

<div class="slideshow">
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/dashboard-penjualan.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/dashboard-penjualan.webp" alt="Dashboard penjualan showroom: kartu omzet, unit, dan pencapaian target, grafik omzet per bulan vs target, dan omzet per showroom" loading="lazy"></a>
    <figcaption><span class="slide-dept">Sales</span><strong>Dashboard KPI penjualan</strong><p>Omzet, unit, dan pencapaian target per showroom dalam satu layar, bisa difilter per toko.</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/anggaran-vs-realisasi.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/anggaran-vs-realisasi.webp" alt="Anggaran vs realisasi marketing Q3: tabel per pos biaya dengan selisih dan status, serta grafik per bulan" loading="lazy"></a>
    <figcaption><span class="slide-dept">Finance · Marketing</span><strong>Anggaran vs realisasi</strong><p>Pos biaya mana yang melewati anggaran, berapa selisihnya, dan bulan apa mulai membengkak.</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/kalkulator-komisi.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/kalkulator-komisi.webp" alt="Kalkulator komisi sales: slider target dan omzet, total komisi, tabel tier, dan jarak ke tier berikutnya" loading="lazy"></a>
    <figcaption><span class="slide-dept">Sales · HR</span><strong>Kalkulator komisi</strong><p>Geser angka omzet, langsung terlihat tier, total komisi, dan berapa lagi untuk naik tier.</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/proyeksi-omzet.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/proyeksi-omzet.webp" alt="Proyeksi omzet Q4: grafik data aktual dan proyeksi dengan rentang, serta tabel asumsi" loading="lazy"></a>
    <figcaption><span class="slide-dept">Corporate Finance · Sales</span><strong>Proyeksi omzet</strong><p>Proyeksi tiga bulan ke depan dari data aktual, lengkap dengan rentang dan asumsi yang bisa diubah.</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/whatif-harga.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/whatif-harga.webp" alt="Model what-if harga promo: slider harga, diskon, dan kenaikan unit, dengan laba kotor dan titik impas" loading="lazy"></a>
    <figcaption><span class="slide-dept">Marketing · Sales</span><strong>Model what-if harga</strong><p>Sebelum memutuskan promo: berapa unit harus naik supaya diskon tidak menggerus laba?</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/kualitas-data.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/kualitas-data.webp" alt="Laporan kualitas data pelanggan: jumlah baris, kolom bermasalah, sel kosong, duplikat, dan rincian masalah per kolom" loading="lazy"></a>
    <figcaption><span class="slide-dept">Sales · IT</span><strong>Kualitas data pelanggan</strong><p>Kolom mana yang paling bermasalah, berapa yang kosong atau dobel, sebelum datanya dipakai untuk program apa pun.</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/artifact/jadwal-posting.webp" target="_blank" rel="noopener"><img src="assets/img/artifact/jadwal-posting.webp" alt="Kalender jadwal posting konten Desember untuk Instagram, TikTok, dan Facebook" loading="lazy"></a>
    <figcaption><span class="slide-dept">Marketing / Kreatif</span><strong>Jadwal posting konten</strong><p>Kalender konten sebulan per platform, bisa difilter dan diperbarui lewat chat.</p></figcaption>
  </figure>
</div>

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Kalender pembayaran jatuh tempo dengan status.</li>
    <li><b>Corporate Finance</b> Kalkulator pembagian biaya antar perusahaan berdasarkan persentase omzet.</li>
    <li><b>Accounting</b> Checklist closing bulanan dengan progres per orang.</li>
    <li><b>Tax</b> Kalender tenggat pajak bulanan.</li>
    <li><b>Internal Audit</b> Form skor kepatuhan cabang yang menghitung nilai otomatis.</li>
    <li><b>Purchasing</b> Kalkulator total biaya per supplier (harga, ongkir, termin).</li>
    <li><b>HR</b> Checklist onboarding karyawan baru.</li>
    <li><b>Sales</b> Kalkulator cicilan dan diskon untuk dipakai saat melayani pembeli.</li>
    <li><b>Marketing / Kreatif</b> Kalender konten bulanan.</li>
    <li><b>R&amp;D</b> Matriks penilaian kandidat bahan baku dengan bobot.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Kalkulator kebutuhan bahan dari rencana jumlah produksi.</li>
    <li><b>Quality Control</b> Checklist inspeksi per shift.</li>
    <li><b>Delivery &amp; ACS</b> Papan status pengiriman harian.</li>
    <li><b>IT</b> Halaman panduan mandiri untuk masalah umum pengguna.</li>
  </ul>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak menyebut "sebagai Artifact", jadi hasil panjang tetap muncul di chat biasa dan susah dipakai ulang.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Meminta Claude membuat ulang semuanya dari awal untuk revisi kecil, padahal cukup minta ubah bagian tertentu.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membagikan dashboard tanpa mengecek beberapa angkanya terhadap file asli lebih dulu.</p>
  </div>
</div>

## Bacaan Resmi

- [Apa itu artefak dan bagaimana cara menggunakannya?](https://support.claude.com/id/articles/17153992-apa-itu-artefak-dan-bagaimana-cara-menggunakannya) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Bagikan artefak](https://support.claude.com/id/articles/9547008) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Ketik:</p>
    <p class="tryout-prompt">Buatkan checklist interaktif untuk tugas rutin saya: [sebutkan tugas]. Tanya 3 hal dulu sebelum membuat.</p>
  </div>
</div>
