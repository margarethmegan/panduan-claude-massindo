---
title: Mulai di Sini: Orientasi
stage: 0
version: 0.9 (Cara kerjanya dan Dua cara dipersingkat; link ke modul Mulai dan Pertanyaan Umum; ilustrasi peran diganti visual HTML minimalis; urutan baru: coba sekarang setelah peran; perbaikan klaim; peran Claude 2x2 dengan ilustrasi, dipindah ke atas; "Kenapa Massindo" lebih visual; peta perjalanan per tahap; tugas pertama yang bisa langsung dicoba)
tanggal: 2026-12-08
inti-untuk: Kenalan dengan Claude dan apa yang bisa dibantunya
inti-hasil: Satu tugas kerja sudah dicoba bersama Claude
inti-butuh: Akun Claude Massindo
---

<p class="guide-hook">Rekap mingguan yang diketik manual. Email yang ditulis ulang dari nol. Laporan puluhan halaman yang harus diringkas sebelum rapat pagi. Pekerjaan seperti ini menghabiskan jam kerja setiap hari, padahal sebagian besar bisa dipercepat dengan bantuan Claude. Panduan ini menunjukkan caranya, mulai dari chat pertama.</p>

<div class="chat-mockup">
  <div class="chat-avatar-row">
    <div class="icon-tile icon-tile--pink" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.6 3.2 1.4 5 2.6 6.2S18 10 20 12c-2 .8-4.2 1.6-5.4 2.8S13 18 12 22c-.6-3.2-1.4-5-2.6-6.2S6 14 4 12c2-.8 4.2-1.6 5.4-2.8S11 6 12 2Z"/></svg>
    </div>
    <span class="chat-label">Claude</span>
  </div>
  Hai, saya Claude, asisten AI buatan Anthropic. Anggap saya rekan kerja baru: berikan tugas, pertanyaan, atau ide yang masih setengah jadi, dan saya bantu lanjutkan. Saya bukan mesin pencari yang hanya memberi daftar link. Saya memahami konteksnya dulu, lalu menjawab langsung.
</div>

## Empat peran yang bisa langsung diambil Claude

Tidak perlu belajar hal teknis dulu. Keempat peran ini sudah bisa dipakai hari ini, cukup dengan mengetik permintaan dalam bahasa sehari-hari.

<div class="role-grid">
  <div class="role-card role-card--penulis">
    <div class="role-card-head">
      <div class="icon-tile icon-tile--blue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L18.5 9.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z"/><path d="M13 6l3 3"/></svg></div>
      <strong>Penulis draf pertama</strong>
    </div>
    <p class="role-card-desc">Email, pengumuman, balasan komplain. Drafnya jadi dalam hitungan detik, tinggal dibaca dan diedit.</p>
    <p class="role-card-ask"><span>Contoh permintaan</span>"Buatkan balasan yang sopan untuk pelanggan yang kasurnya belum sampai."</p>
    <div class="role-result" aria-label="Contoh hasil: draf balasan email">
      <span class="role-result-label">Hasil dari Claude</span>
      <div class="rr-doc">
        <span class="rr-doc-head">Draf balasan</span>
        <p>Maaf atas keterlambatannya, Bu. Boleh minta nomor pesanannya supaya kami bisa cek posisi pengirimannya?</p>
        <span class="rr-line"></span><span class="rr-line rr-line--short"></span>
      </div>
      <span class="rr-foot">Tinggal dibaca, diedit, lalu dikirim</span>
    </div>
  </div>
  <div class="role-card role-card--brainstorming">
    <div class="role-card-head">
      <div class="icon-tile icon-tile--yellow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg></div>
      <strong>Teman brainstorming</strong>
    </div>
    <p class="role-card-desc">Lemparkan ide mentah. Claude mengembangkannya, memberi sudut pandang lain, atau menawarkan beberapa pilihan.</p>
    <p class="role-card-ask"><span>Contoh permintaan</span>"Beri 3 ide supaya pelanggan lebih mudah memilih kasur di showroom."</p>
    <div class="role-result" aria-label="Contoh hasil: tiga ide">
      <span class="role-result-label">Hasil dari Claude</span>
      <ol class="rr-ideas">
        <li><b>Kuis tidur singkat</b> posisi tidur dan keluhan, lalu rekomendasi</li>
        <li><b>Kartu perbandingan</b> di setiap kasur: empuk, pegas, garansi</li>
        <li><b>Pojok coba kasur</b> dengan bantal sesuai posisi tidur</li>
      </ol>
    </div>
  </div>
  <div class="role-card role-card--analis">
    <div class="role-card-head">
      <div class="icon-tile icon-tile--green" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V9M12 19V5M19 19v-7"/></svg></div>
      <strong>Analis cepat</strong>
    </div>
    <p class="role-card-desc">Membaca file Excel atau PDF yang panjang, lalu langsung menarik intinya: angka penting, pola, dan anomali.</p>
    <p class="role-card-ask"><span>Contoh permintaan</span>"Dari file pengiriman ini, area mana yang paling sering terlambat?"</p>
    <div class="role-result" aria-label="Contoh hasil: Area Barat paling sering terlambat">
      <span class="role-result-label">Hasil dari Claude</span>
      <div class="rr-bars">
        <div class="rr-bar rr-bar--top"><span>Barat</span><i style="width:100%"></i><b>6</b></div>
        <div class="rr-bar"><span>Timur</span><i style="width:17%"></i><b>1</b></div>
        <div class="rr-bar"><span>Utara</span><i style="width:17%"></i><b>1</b></div>
      </div>
      <span class="rr-foot">6 dari 8 pengiriman terlambat ada di Area Barat (data contoh)</span>
    </div>
  </div>
  <div class="role-card role-card--riset">
    <div class="role-card-head">
      <div class="icon-tile icon-tile--pink" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c3-1.5 6-1.5 8 0v14c-2-1.5-5-1.5-8 0V5Z"/><path d="M20 5c-3-1.5-6-1.5-8 0v14c2-1.5 5-1.5 8 0V5Z"/></svg></div>
      <strong>Asisten riset</strong>
    </div>
    <p class="role-card-desc">Mencari info terbaru di internet dan merangkumnya, lengkap dengan sumber yang bisa dicek sendiri. Pastikan web search sudah dinyalakan.</p>
    <p class="role-card-ask"><span>Contoh permintaan</span>"Kapan pameran furnitur IFEX berikutnya? Sertakan sumbernya."</p>
    <div class="role-result" aria-label="Contoh hasil: jawaban singkat dengan sumber">
      <span class="role-result-label">Hasil dari Claude</span>
      <div class="rr-doc">
        <span class="rr-line"></span><span class="rr-line"></span><span class="rr-line rr-line--short"></span>
        <div class="rr-sources"><span>[1] Situs resmi pameran</span><span>[2] Berita industri</span></div>
      </div>
      <span class="rr-foot">Setiap fakta ada sumbernya, bisa diklik dan dicek</span>
    </div>
  </div>
</div>

Keempatnya juga bisa digabung dalam satu chat: cari datanya, analisis, lalu tulis laporannya.

<div class="tryout">
  <span class="tryout-heading">Coba sekarang, sebelum lanjut membaca</span>
  <div class="tryout-start">
    <span class="tryout-label">Tugas pertama</span>
    <p>Buka claude.ai atau aplikasi Claude, salin kalimat di bawah, ganti bagian dalam kurung, lalu kirim. Claude akan memilih satu pekerjaan dan langsung menunjukkan caranya.</p>
    <p class="tryout-prompt">Saya bekerja di bagian [nama departemen] di perusahaan kasur. Tugas rutin saya antara lain [sebutkan 2-3 tugas]. Pilih satu yang paling bisa kamu bantu, lalu tunjukkan caranya dengan contoh.</p>
  </div>
</div>

## Contoh penggunaan per departemen

Setiap departemen punya pekerjaan berulang yang bisa dibantu. Beberapa contoh, dengan peran Claude yang dipakai:

<div class="usecase-grid">
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">Sales</span>
      <p class="usecase-scenario">Siapkan draf proposal dan daftar FAQ sebelum bertemu calon mitra toko.</p>
      <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
    </div>
  </div>
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">Accounting</span>
      <p class="usecase-scenario">Rekonsiliasi bank: upload rekening koran dan buku besar (data contoh), minta Claude mencocokkan dan menandai transaksi yang tidak cocok.</p>
      <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
  </div>
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">HR</span>
      <p class="usecase-scenario">Siapkan draf pengumuman internal dalam beberapa nada berbeda untuk dipilih.</p>
      <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
    </div>
  </div>
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">Marketing / Kreatif</span>
      <p class="usecase-scenario">Brainstorm 10 ide caption promo, lalu persempit ke 3 yang paling sesuai.</p>
      <span class="role-tag role-tag--brainstorming">Teman brainstorming</span>
    </div>
  </div>
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">Purchasing</span>
      <p class="usecase-scenario">Cari kisaran harga pasar bahan baku busa dan pegas dari beberapa supplier, lengkap dengan sumbernya.</p>
      <span class="role-tag role-tag--riset">Asisten riset</span>
    </div>
  </div>
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">PPIC &amp; Bahan Baku</span>
      <p class="usecase-scenario">Bandingkan dua jadwal produksi, minta Claude menandai bagian yang berbeda.</p>
      <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
  </div>
</div>

## Cara kerjanya

Cara pakainya seperti chat biasa: tulis permintaan dalam bahasa sehari-hari, lalu perbaiki lewat follow-up ("buatkan lebih singkat", "ubah jadi tabel"). File Excel, PDF, Word, atau foto juga bisa di-upload, dan hasilnya bisa berupa file baru. Satu hal penting: Claude tidak otomatis mengetahui data atau proses internal Massindo, jadi makin jelas konteks yang diberikan, makin baik jawabannya. Cara login dan fungsi setiap tombol ada di [Mulai: Akses dan Tampilan](guide.html?g=mulai-akses-dan-tampilan).

## Kenapa Massindo menyediakan ini

<div class="time-shift">
  <span class="time-shift-label">Satu hari kerja, sebelum dan sesudah</span>
  <div class="time-shift-row">
    <span class="time-shift-name">Sekarang</span>
    <div class="time-shift-bar">
      <span class="ts-seg ts-seg--repeat" style="flex: 64">Rekap, ketik ulang, cari file, rapikan data</span>
      <span class="ts-seg ts-seg--think" style="flex: 36">Analisis, ide, pelanggan</span>
    </div>
  </div>
  <div class="time-shift-row">
    <span class="time-shift-name">Dengan Claude</span>
    <div class="time-shift-bar">
      <span class="ts-seg ts-seg--repeat ts-seg--claude" style="flex: 24">Dibantu Claude, lalu dicek</span>
      <span class="ts-seg ts-seg--think" style="flex: 76">Analisis, ide, pelanggan, keputusan</span>
    </div>
  </div>
  <p class="time-shift-note">Gambaran, bukan angka resmi. Pekerjaan berulangnya tetap ada, tapi Claude mengerjakan draf awalnya, sehingga tinggal diperiksa. Waktu yang tersisa bisa dipakai untuk pekerjaan yang butuh pemikiran.</p>
</div>

<blockquote class="pull-quote">
  <p>Tujuannya sederhana: waktu tim dipakai untuk pekerjaan yang butuh pemikiran manusia, bukan untuk mengetik ulang hal yang sama.</p>
</blockquote>

<div class="why-grid">
  <div class="why-card">
    <div class="icon-tile icon-tile--blue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg></div>
    <strong>Hemat waktu kerja berulang</strong>
    <p>Tugas admin yang biasanya makan waktu lama bisa selesai dalam hitungan menit.</p>
  </div>
  <div class="why-card">
    <div class="icon-tile icon-tile--green" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>
    <strong>Hasil lebih rapi dan konsisten</strong>
    <p>Format yang sama siapa pun yang mengerjakan, dan lebih sedikit salah ketik. Angka penting tetap dicek ulang.</p>
  </div>
  <div class="why-card">
    <div class="icon-tile icon-tile--yellow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l5-5 4 3 7-8"/><path d="M15 8h5v5"/></svg></div>
    <strong>Tim yang siap ke depan</strong>
    <p>Makin banyak orang terbiasa memakai AI, makin cepat tim beradaptasi dengan kebutuhan berikutnya.</p>
  </div>
</div>

## Yang bisa dikerjakan setelah menyelesaikan kelima tahap

Panduan ini dibagi menjadi lima tahap. Setiap tahap membuka satu kemampuan baru:

<div class="journey">
  <a class="journey-stop" href="guide.html?g=menulis-prompt-terstruktur">
    <span class="journey-num">1</span>
    <div class="journey-body">
      <span class="journey-level">Tahap 1 · Beginner</span>
      <strong>Menulis permintaan yang jelas</strong>
      <p>Jawaban yang langsung bisa dipakai, cara mengecek hasilnya, dan cara meminta saran saat stuck.</p>
      <span class="journey-link">Menulis Prompt Terstruktur →</span>
    </div>
  </a>
  <a class="journey-stop" href="guide.html?g=mengunggah-dan-menganalisis-file">
    <span class="journey-num">2</span>
    <div class="journey-body">
      <span class="journey-level">Tahap 2 · Beginner</span>
      <strong>Bekerja dengan file</strong>
      <p>Excel berantakan jadi tabel rapi dan ringkasan, dalam satu chat.</p>
      <span class="journey-link">Upload, Rapikan, dan Analisis Data →</span>
    </div>
  </a>
  <a class="journey-stop" href="guide.html?g=membuat-project">
    <span class="journey-num">3</span>
    <div class="journey-body">
      <span class="journey-level">Tahap 3 · Intermediate</span>
      <strong>Project, Skill, dan riset</strong>
      <p>Claude mengingat SOP dan format tim, menjalankan laporan rutin sendiri setiap Senin pagi, dan mencari info terbaru lengkap dengan sumbernya.</p>
      <span class="journey-link">Membuat Project →</span>
    </div>
  </a>
  <a class="journey-stop" href="guide.html?g=memakai-konektor">
    <span class="journey-num">4</span>
    <div class="journey-body">
      <span class="journey-level">Tahap 4 · Advanced</span>
      <strong>Konektor dan browser</strong>
      <p>Claude membaca file langsung dari Drive dan Gmail, dan membuka halaman web di Chrome.</p>
      <span class="journey-link">Memakai Konektor →</span>
    </div>
  </a>
  <a class="journey-stop" href="guide.html?g=membuat-artifact">
    <span class="journey-num">5</span>
    <div class="journey-body">
      <span class="journey-level">Tahap 5 · Advanced</span>
      <strong>Artifact</strong>
      <p>Dashboard interaktif dari data mentah, siap dibagikan ke tim.</p>
      <span class="journey-link">Membuat Artifact →</span>
    </div>
  </a>
</div>

## Di mana memakai Claude

Claude bisa dipakai di browser (claude.ai), aplikasi desktop, dan HP, dan semua chat tersinkron. Untuk mengolah folder di laptop secara langsung, pakai **Claude Cowork** di aplikasi desktop. Lihat [Memakai Claude Cowork](guide.html?g=memakai-claude-cowork).

## Langkah selanjutnya

Lanjutkan ke **Mulai: Akses dan Tampilan** untuk login dan mengenal tombol-tombol di kotak chat, lalu masuk ke Tahap 1. Ada pertanyaan soal data, akun, atau batas pemakaian? Jawabannya ada di [Pertanyaan Umum](guide.html?g=pertanyaan-umum).

<p><a class="btn btn-primary" href="guide.html?g=mulai-akses-dan-tampilan">Lanjut ke Mulai: Akses dan Tampilan →</a></p>
