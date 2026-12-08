---
title: Upload, Rapikan, dan Analisis Data
stage: 2
version: 0.8 (langkah Analisis: screenshot dua file + contoh hasil Claude; langkah Visualkan: screenshot prompt; data ditarik dari sistem; ikon per jenis file; ilustrasi "satu file, banyak hasil" menggantikan alur berpanah; screenshot langkah + perbandingan sebelum/sesudah)
tanggal: 2026-12-08
inti-untuk: Merapikan, menganalisis, dan memvisualkan file mentah
inti-hasil: File Excel rapi, temuan utama, atau slide
inti-butuh: File Excel, PDF, atau Word (pakai data contoh untuk latihan)
---

<p class="guide-hook">File Excel yang ditarik dari sistem jarang langsung rapi: ribuan baris, format tanggal campur aduk, nama produk ditulis tiga cara berbeda. Dilihat sekilas saja sudah bikin pusing, apalagi dianalisis. File mentah seperti ini justru bisa langsung diberikan ke Claude, apa adanya.</p>

## File apa saja yang bisa dibawa ke Claude

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <span class="concept-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.5h16M4 14.5h16M10 4v16"/></svg></span>
    <strong>Spreadsheet</strong>
    <span class="desc">Excel (.xlsx) dan CSV, termasuk ekspor mentah dari sistem.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <span class="concept-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg></span>
    <strong>Dokumen</strong>
    <span class="desc">PDF, Word (.docx), dan file teks (.txt).</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <span class="concept-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-9 8"/></svg></span>
    <strong>Gambar</strong>
    <span class="desc">Foto, hasil scan, atau screenshot (JPG, PNG, WebP).</span>
  </div>
</div>

Satu chat bisa menerima sampai 20 file sekaligus. Untuk file Excel, Claude memakai fitur *Create and edit files*: fitur yang membuat Claude bisa membaca dan membuat file Excel, Word, dan PowerPoint. Di akun Massindo biasanya sudah aktif.

Dari satu file mentah, Claude bisa mengerjakan banyak hal. Tiga yang paling sering dipakai:

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/upload/satu-file-banyak-hasil.webp" alt="Ilustrasi: Claude memasukkan data mentah ke mesin konverter, keluar tiga hasil terpisah: data yang rapi, temuan, dan grafik." loading="lazy">
  <figcaption class="guide-figure-caption">Satu file mentah, beberapa hasil berbeda.</figcaption>
</figure>

**Ini bukan urutan wajib, dan bukan cuma tiga.** Pilih yang dibutuhkan saja, langsung dari file mentah, dalam urutan apa pun. Beberapa permintaan lain yang juga bisa:

<div class="idea-chips">
  <span>Gabungkan beberapa file</span>
  <span>Cari data dobel</span>
  <span>Hitung ulang total</span>
  <span>Bandingkan dengan bulan lalu</span>
  <span>Buat ringkasan untuk atasan</span>
  <span>Tulis rumus Excel-nya</span>
  <span>Ubah jadi format laporan</span>
  <span>…dan banyak lagi</span>
</div>

## Contoh: satu file mentah, tiga hasil berbeda

Misalnya file `penjualan_showroom_okt.xlsx` (data contoh): rekap penjualan Oktober dari 8 showroom yang ditarik dari sistem, dengan isian yang berbeda-beda tiap showroom. Beberapa baris pertamanya seperti ini:

<div class="raw-table-wrap">
<table class="raw-table">
  <thead><tr><th>tanggal</th><th>showroom</th><th>produk</th><th>qty</th><th>total</th></tr></thead>
  <tbody>
    <tr><td class="bad">01.10.2026</td><td>Denpasar</td><td>Kasur Queen Ortho</td><td class="bad">1 pcs</td><td class="bad">5980000</td></tr>
    <tr><td>01/10/2026</td><td>Jakarta Barat</td><td class="bad">SINGLE SPRING 90</td><td>1</td><td>2.660.000</td></tr>
    <tr><td class="bad">01 Oktober 2026</td><td class="bad">MKS</td><td>Kasur Single Spring</td><td>1</td><td class="bad">Rp. 2.660.000,-</td></tr>
    <tr><td class="bad">01-10-2026</td><td>Surabaya</td><td class="bad">Ortho Q</td><td>1</td><td class="bad">Rp 6.305.000</td></tr>
    <tr><td>01/10/2026</td><td class="bad">JAKSEL</td><td>Kasur King Latex</td><td>1</td><td class="bad">8188000</td></tr>
    <tr><td class="bad">2026-10-01</td><td class="bad">SMG</td><td class="bad">Dipan Queen</td><td>2</td><td class="bad">6400000</td></tr>
  </tbody>
</table>
</div>
<p class="raw-table-note"><span class="swatch"></span>Contoh masalah yang biasa terlewat: format tanggal dan angka campur, nama showroom disingkat (MKS, JAKSEL, SMG), nama produk tidak seragam, qty tertulis "1 pcs".</p>

Dari file yang sama, tiga prompt pendek ini menghasilkan tiga hasil berbeda. Kolom tidak perlu disebut satu per satu. Resepnya tetap [Konteks, Tujuan, Format](guide.html?g=menulis-prompt-terstruktur).

<div class="chat-mockup">
  <span class="chat-label">Contoh 1 · Rapikan</span>
  <span class="hl-yellow">Terlampir data penjualan Oktober dari 8 showroom (data contoh). Formatnya berantakan.</span>
  <span class="hl-green">Rapikan datanya. Baris yang janggal jangan dihapus, cukup ditandai.</span>
  <span class="hl-pink">Berikan file Excel baru yang rapi, plus daftar perubahan yang dilakukan.</span>
</div>

<div class="chat-mockup">
  <span class="chat-label">Contoh 2 · Analisis</span>
  <span class="hl-yellow">Terlampir data penjualan Oktober dari 8 showroom dan target tiap showroom (data contoh).</span>
  <span class="hl-green">Bandingkan pencapaian tiap showroom dengan targetnya, dan cari angka yang tidak wajar.</span>
  <span class="hl-pink">Tulis 5 temuan utama, plus daftar angka yang janggal beserta kemungkinan penyebabnya.</span>
</div>

<div class="chat-mockup">
  <span class="chat-label">Contoh 3 · Visualkan</span>
  <span class="hl-yellow">Terlampir data penjualan Oktober dari 8 showroom dan targetnya (data contoh), untuk rapat sales bulanan.</span>
  <span class="hl-green">Buat grafik omzet per showroom dibandingkan target.</span>
  <span class="hl-pink">Jadikan slide PowerPoint.</span>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Tips: Claude sering menemukan yang terlewat</span>
    <p>Saat menganalisis, minta Claude secara khusus mencari <strong>anomali</strong>: angka yang terlalu tinggi atau terlalu rendah, tanggal di masa depan, diskon di luar kebiasaan, atau satu showroom yang polanya berbeda sendiri. Hal seperti ini mudah terlewat saat data dibaca manual ribuan baris.</p>
    <p><strong>Belum yakin harus minta apa?</strong> Minta Claude menjelaskan isi file dulu. Kalau file punya beberapa sheet, sebutkan nama sheet yang dimaksud.</p>
  </div>
</div>

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Upload daftar tagihan, minta dikelompokkan per umur piutang atau jatuh tempo.</li>
    <li><b>Corporate Finance</b> Upload data tagihan kartu kredit, minta dikelompokkan per jenis biaya dan perusahaan.</li>
    <li><b>Accounting</b> Upload mutasi bank dan buku besar contoh, minta daftar transaksi yang belum cocok.</li>
    <li><b>Tax</b> Upload data faktur penjualan dan faktur pajak, minta daftar selisih dan kemungkinan sebabnya.</li>
    <li><b>Internal Audit</b> Upload data akun sementara, minta ditandai saldo yang terbuka lebih dari 1 tahun.</li>
    <li><b>Purchasing</b> Upload 2-3 penawaran supplier (PDF), minta tabel harga, termin, dan waktu kirim.</li>
    <li><b>HR</b> Upload data absensi tanpa nama, minta pola telat per cabang.</li>
    <li><b>Sales</b> Upload data penjualan, minta nama produk diseragamkan, lalu tampilkan produk terlaris dan paling lambat.</li>
    <li><b>Marketing / Kreatif</b> Upload hasil iklan bulan lalu, minta konten terbaik dan terburuk beserta alasannya.</li>
    <li><b>R&amp;D</b> Upload dua spesifikasi bahan, minta tabel perbedaannya.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Upload data stok, minta ditandai barang di bawah minimum atau di atas maksimum.</li>
    <li><b>Quality Control</b> Upload catatan cacat sebulan, minta 3 jenis cacat terbanyak per lini.</li>
    <li><b>Delivery &amp; ACS</b> Upload daftar komplain, minta dikelompokkan per penyebab dan yang lewat target waktu.</li>
    <li><b>IT</b> Upload daftar akun pengguna contoh, minta ditandai akun ganda atau tidak aktif.</li>
  </ul>
</div>

## Langkah-langkah

### 1. Rapikan

<ol class="step-list">
  <li>
    Buka chat baru di claude.ai, klik tombol <strong>+</strong> di kotak chat, lalu pilih <strong>Upload or add files</strong>. File juga bisa langsung di-drag ke kotak chat.
    <figure class="guide-figure step-figure"><img src="assets/img/upload/langkah-upload-file.webp" alt="Tombol + di kotak chat dan menu Upload or add files, dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Setelah file muncul di kotak chat, ketik prompt Rapikan di atas, lalu klik tombol kirim.
    <figure class="guide-figure step-figure"><img src="assets/img/upload/langkah-rapikan-prompt.webp" alt="File penjualan_showroom_okt.xlsx terlampir, prompt sudah diketik, dan tombol kirim, dilingkari merah dan diberi nomor 1 sampai 3." loading="lazy"></figure>
  </li>
  <li>
    Klik tombol <strong>Download</strong> pada file hasil, buka, lalu baca daftar perubahan yang ditulis Claude.
    <figure class="guide-figure step-figure"><img src="assets/img/upload/langkah-rapikan-download.webp" alt="File hasil Penjualan showroom okt rapi dengan tombol Download dilingkari merah." loading="lazy"></figure>
  </li>
</ol>

<div class="before-after">
  <figure class="ba-side ba-side--before">
    <span class="ba-label">Sebelum · data mentah dari sistem</span>
    <a href="assets/img/upload/data-sebelum.webp" target="_blank" rel="noopener" title="Klik untuk memperbesar"><img src="assets/img/upload/data-sebelum.webp" alt="Data mentah: format tanggal berbeda-beda, nama showroom disingkat, angka total dengan format campur." loading="lazy"></a>
    <figcaption>Tanggal, nama showroom, dan format angka campur aduk.</figcaption>
  </figure>
  <span class="ba-arrow" aria-hidden="true">→</span>
  <figure class="ba-side ba-side--after">
    <span class="ba-label">Sesudah · dirapikan Claude</span>
    <a href="assets/img/upload/data-sesudah.webp" target="_blank" rel="noopener" title="Klik untuk memperbesar"><img src="assets/img/upload/data-sesudah.webp" alt="Data rapi: nama showroom dan produk seragam, angka dalam satu format, ditambah kolom harga satuan dan status." loading="lazy"></a>
    <figcaption>Nama seragam, angka satu format, plus kolom harga satuan dan status cek.</figcaption>
  </figure>
</div>
<p class="compare-caption">Klik gambar untuk memperbesar.</p>

### 2. Analisis

<ol class="step-list">
  <li>Buka chat baru, lalu upload <strong>kedua</strong> file: data mentah dan file targetnya.</li>
  <li>
    Ketik prompt Analisis di atas, lalu kirim.
    <figure class="guide-figure step-figure"><img src="assets/img/upload/langkah-analisis-prompt.webp" alt="File penjualan_showroom_okt.xlsx dan target_showroom_okt.xlsx terlampir (1), dan prompt analisis yang sudah dikirim (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Tunggu Claude selesai membersihkan data dan menghitung. Hasilnya berupa ringkasan angka, tabel per showroom, temuan utama, dan daftar angka janggal, seperti contoh di bawah.
  </li>
  <li>Ambil beberapa angka dari hasilnya, lalu cocokkan dengan file asli sebelum dibagikan.</li>
</ol>

**Contoh hasil dari Claude**

<div class="claude-result">
  <span class="claude-result-label">Jawaban Claude · data contoh</span>
  <p><strong>Total pencapaian Oktober sekitar 92,8% dari target (Rp 21,93 M dari Rp 23,64 M).</strong> Hanya 4 dari 8 showroom yang mencapai target. Sebelum menghitung, Claude sudah merapikan data: 3 baris "test" dihapus dan 4 transaksi bernilai 10x lipat dikoreksi.</p>

  <div class="raw-table-wrap">
  <table class="raw-table result-table">
    <thead><tr><th>Showroom</th><th>Target (jt)</th><th>Realisasi (jt)</th><th>%</th><th>Kalau duplikat dibuang</th></tr></thead>
    <tbody>
      <tr><td>Surabaya</td><td>2.795</td><td>3.116</td><td><b>111,5%</b></td><td>108,1%</td></tr>
      <tr><td>Jakarta Barat</td><td>3.470</td><td>3.675</td><td><b>105,9%</b></td><td>102,7%</td></tr>
      <tr><td>Makassar</td><td>2.145</td><td>2.234</td><td><b>104,1%</b></td><td>100,8%</td></tr>
      <tr><td>Medan</td><td>2.280</td><td>2.256</td><td>98,9%</td><td>95,3%</td></tr>
      <tr><td>Jakarta Selatan</td><td>3.670</td><td>3.405</td><td>92,8%</td><td>89,2%</td></tr>
      <tr><td>Semarang</td><td>2.605</td><td>2.261</td><td>86,8%</td><td>82,2%</td></tr>
      <tr><td>Bandung</td><td>3.620</td><td>2.833</td><td>78,3%</td><td>77,0%</td></tr>
      <tr><td class="bad">Denpasar</td><td class="bad">3.055</td><td class="bad">2.149</td><td class="bad"><b>70,4%</b></td><td class="bad">69,1%</td></tr>
    </tbody>
  </table>
  </div>

  <p class="result-heading">5 temuan utama</p>
  <ol>
    <li><strong>Denpasar dan Bandung paling jauh dari target.</strong> Denpasar kurang ~Rp 906 jt dan Bandung ~Rp 787 jt. Transaksi Denpasar paling sedikit (478), padahal targetnya termasuk tinggi.</li>
    <li><strong>Makassar lolos target karena satu hari saja.</strong> Tanggal 24 Okt tercatat Rp 414 jt dari 81 transaksi, sedangkan hari biasa hanya ~Rp 60 jt. Tanpa lonjakan itu, Makassar sekitar 88%.</li>
    <li><strong>Data Medan hampir kosong tanggal 9–15 Okt.</strong> Seminggu hanya 6 transaksi. Kalau datanya memang hilang, Medan kemungkinan sudah lewat target.</li>
    <li><strong>Ada sekitar 149 baris kembar (duplikat persis) senilai ~Rp 700 jt.</strong> Kalau semuanya salah input, 3 showroom turun beberapa poin. Jakarta Selatan paling banyak (29 baris).</li>
    <li><strong>Pola harga dan diskon tiap showroom sehat dan seragam.</strong> Selisih pencapaian lebih karena <strong>volume transaksi</strong>, bukan harga atau produk.</li>
  </ol>

  <details class="result-more">
    <summary>Lihat daftar angka janggal dan kemungkinan penyebabnya</summary>
    <ul>
      <li><strong>Nilai 10x lipat (kelebihan satu nol).</strong> Penyebab: salah ketik nol. Contoh: Medan 17/10, Queen Ortho Rp 65 jt (seharusnya 6,5 jt).</li>
      <li><strong>Harga 50% dari normal.</strong> Penyebab: diskon khusus tanpa catatan, atau salah input. Contoh: Semarang 6/10, Queen Ortho Rp 3,25 jt.</li>
      <li><strong>Baris "test" bernilai Rp 0</strong> (Bandung, Denpasar, Medan). Penyebab: uji coba sistem yang tidak dihapus.</li>
      <li><strong>Qty negatif tapi nilai positif (6 baris), dan qty 0 tapi ada nilai (3 baris).</strong> Penyebab: retur dicatat tidak konsisten, atau salah ketik qty.</li>
      <li><strong>Tanggal di luar Oktober.</strong> 30 Sep (2 baris), November (3 baris), dan tahun 2027 (2 baris).</li>
      <li><strong>5 baris tanpa nama showroom (~Rp 29 jt)</strong> dan <strong>7 baris qty atau nilai kosong.</strong> Penyebab: kolom lupa diisi.</li>
      <li><strong>Nama dan format tidak seragam.</strong> Satu showroom ditulis sampai 4 cara, ada 60-an variasi nama untuk 12 produk, 8 format tanggal, dan 6 format Rupiah.</li>
    </ul>
  </details>

  <p class="result-assume"><strong>Asumsi Claude:</strong> "Bali" dianggap Denpasar. Harga list = harga tertinggi tiap produk. Duplikat <strong>tidak</strong> dibuang dari angka utama, karena bisa saja memang ada 2 penjualan yang sama di hari yang sama.</p>
</div>
<p class="compare-caption">Perhatikan bagian "Asumsi". Claude menjelaskan apa yang ia putuskan sendiri, jadi mudah dikoreksi kalau ternyata tidak sesuai.</p>

### 3. Visualkan

<ol class="step-list">
  <li>Buka chat baru, lalu upload file data mentah dan file targetnya.</li>
  <li>
    Ketik prompt Visualkan di atas, lalu kirim.
    <figure class="guide-figure step-figure"><img src="assets/img/upload/langkah-visualkan-prompt.webp" alt="File penjualan_showroom_okt.xlsx dan target_showroom_okt.xlsx terlampir (1), dan prompt visualkan yang sudah dikirim (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>Download file PowerPoint-nya, cek angka di grafik dengan file asli, lalu rapikan judul slide kalau perlu.</li>
</ol>

**Contoh hasil dari Claude.** Geser untuk melihat slide yang dibuat dari prompt di atas. Semua angka fiktif.

<div class="slideshow">
  <figure class="slide">
    <a class="slide-img" href="assets/img/upload/slide-omzet-s1.webp" target="_blank" rel="noopener"><img src="assets/img/upload/slide-omzet-s1.webp" alt="Slide 1: grafik batang omzet vs target per showroom, dengan kartu total omzet, showroom tertinggi (Surabaya 108%), dan terendah (Denpasar 69%)" loading="lazy"></a>
    <figcaption><strong>Grafik omzet vs target</strong><p>Judul slide sudah berupa kesimpulan, lengkap dengan tiga angka kunci di sisi kanan.</p></figcaption>
  </figure>
  <figure class="slide">
    <a class="slide-img" href="assets/img/upload/slide-omzet-s2.webp" target="_blank" rel="noopener"><img src="assets/img/upload/slide-omzet-s2.webp" alt="Slide 2: tabel target, omzet, selisih, dan capaian per showroom, dengan catatan pembersihan data di sebelah kanan" loading="lazy"></a>
    <figcaption><strong>Tabel detail dan catatan data</strong><p>Claude mencatat apa saja yang dirapikan atau dibuang, supaya audiens rapat tahu dasar angkanya.</p></figcaption>
  </figure>
</div>

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Angka bisa berbeda antar hasil</span>
    <p>Pada slide ini Claude membuang 149 baris duplikat, sedangkan pada contoh Analisis duplikat dibiarkan. Karena itu total omzetnya berbeda (Rp 21,37 M vs Rp 21,93 M). Selalu tanyakan dan cek perlakuan data seperti ini sebelum angkanya dibawa ke rapat.</p>
  </div>
</div>

Perlu mengolah banyak file sekaligus, atau satu folder penuh? Daripada upload satu per satu, lihat modul berikutnya: [Memakai Claude Cowork](guide.html?g=memakai-claude-cowork).

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung memakai angka hasil Claude tanpa menghitung ulang satu angka pun sendiri.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menumpuk banyak permintaan yang tidak berhubungan dalam satu prompt. Pisahkan supaya tiap hasil lebih mudah dicek.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membiarkan Claude menghapus baris yang janggal. Minta ditandai saja, supaya keputusannya tetap di tangan sendiri.</p>
  </div>
</div>

## Pertanyaan umum

<div class="faq-list">
  <details class="faq-item">
    <summary>Berapa banyak dan seberapa besar file yang bisa di-upload?</summary>
    <div class="faq-answer"><p>Sampai 20 file per chat, dengan ukuran maksimal 500 MB per file. File yang di-upload ke Project dibatasi 30 MB per file.</p></div>
  </details>
  <details class="faq-item">
    <summary>File Excel tidak bisa di-upload. Kenapa?</summary>
    <div class="faq-answer"><p>Kemungkinan fitur <em>Create and edit files</em> belum aktif di akun. Kirim pertanyaan lewat tombol "Tanya cepat" di bawah supaya bisa dicek admin.</p></div>
  </details>
</div>

## Bacaan Resmi

- [Unggah file ke Claude](https://support.claude.com/id/articles/8241126-unggah-file-ke-claude) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Buat dan edit file dengan Claude](https://support.claude.com/id/articles/12111783) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Upload satu file Excel yang sering dikerjakan (pakai data contoh), lalu ketik:</p>
    <p class="tryout-prompt">Jelaskan isi file ini, sebutkan data yang berantakan, dan usulkan cara merapikannya. Jangan ubah dulu.</p>
  </div>
</div>
