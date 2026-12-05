---
title: Mulai di Sini - Orientasi
stage: 0
version: 0.5 (hook pembuka, bagian "Dua cara memakai Claude" (claude.ai vs Cowork), tag peran di kartu departemen, kartu Finance diganti rekonsiliasi bank)
tanggal: 2026-12-05
---

<p class="guide-hook">Rekap mingguan yang selalu diketik manual, email yang ditulis ulang dari nol, laporan panjang yang harus diringkas sebelum rapat. Pekerjaan seperti ini menghabiskan jam kerja setiap hari. Bagian yang berulang itu bisa diserahkan ke Claude.</p>

<div class="chat-mockup">
  <div class="chat-avatar-row">
    <div class="icon-tile icon-tile--pink" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.6 3.2 1.4 5 2.6 6.2S18 10 20 12c-2 .8-4.2 1.6-5.4 2.8S13 18 12 22c-.6-3.2-1.4-5-2.6-6.2S6 14 4 12c2-.8 4.2-1.6 5.4-2.8S11 6 12 2Z"/></svg>
    </div>
    <span class="chat-label">Claude</span>
  </div>
  Hai, saya Claude — asisten AI buatan Anthropic. Anggap saya rekan kerja baru: lemparkan tugas, pertanyaan, atau ide yang masih setengah jadi, dan saya bantu teruskan dari situ. Saya bukan mesin pencari yang cuma kasih daftar link — saya coba memahami konteksnya dulu, lalu menjawab langsung dengan kata-kata saya sendiri.
</div>

## Apa itu Claude

Cara pakainya seperti chat biasa: tulis dalam bahasa sehari-hari, lalu lanjutkan dengan follow-up kalau jawabannya belum pas ("buatkan lebih singkat", "ubah jadi tabel"). Percakapannya tersimpan, jadi bisa dibuka lagi nanti dari perangkat lain selama masuk dengan akun yang sama.

<figure class="guide-figure">
  <img src="assets/img/orientasi-tampilan-chat.png" alt="Tampilan kotak chat Claude saat pertama dibuka, dengan kolom untuk mengetik permintaan">
  <figcaption class="guide-figure-caption">Tampilan chat Claude saat pertama dibuka — tinggal ketik permintaan di kotak yang tersedia.</figcaption>
</figure>

Dokumen kerja juga bisa diunggah langsung — Excel, PDF, Word, bahkan foto hasil scan. Claude membacanya, bukan cuma menyimpannya sebagai lampiran kosong. Hasil kerjanya pun bisa berupa file baru: tabel, ringkasan, atau draf dokumen yang tinggal diunduh atau disalin.

<figure class="guide-figure">
  <img src="assets/img/orientasi-file-masuk-keluar.png" alt="Diagram: file Excel, PDF, Word, dan gambar masuk ke Claude, lalu keluar sebagai tabel dan dokumen baru">
  <figcaption class="guide-figure-caption">Format yang bisa masuk (Excel, PDF, Word, gambar) dan jenis file yang bisa dihasilkan Claude.</figcaption>
</figure>

Satu hal penting: Claude tidak otomatis mengetahui data atau proses internal Massindo. Dia menguasai pengetahuan umum, dan baru memahami pekerjaan tertentu setelah diberi tahu atau diunggahkan filenya langsung — makin jelas konteks yang diberikan, makin baik jawabannya.

## Dua cara memakai Claude

**Claude Cowork** adalah mode kerja di aplikasi Claude Desktop yang sudah terpasang di laptop kerja Massindo. Fitur utamanya, yaitu memberi Claude akses ke folder di laptop, hanya bisa dipakai lewat **aplikasi desktop** ini. Tidak ada langkah instalasi tambahan — tinggal buka, lalu mulai chat seperti contoh di panduan Tahap 1.

Tidak semua laptop bisa menjalankan Cowork. Kalau begitu, Claude tetap bisa dipakai lewat browser di **claude.ai** (situs web Claude). Bedanya:

<table class="versus-table">
  <thead><tr><th></th><th>claude.ai (browser)</th><th>Claude Cowork (aplikasi desktop)</th></tr></thead>
  <tbody>
    <tr><td>Tempat dipakai</td><td>Browser apa saja, termasuk di ponsel</td><td>Paling lengkap di aplikasi desktop (laptop yang mendukung); akses folder hanya bisa dari sini</td></tr>
    <tr><td>Cara file masuk</td><td>Diunggah satu per satu ke chat, ada batas unggahan</td><td>Claude diberi akses ke folder, lalu membaca dan mengedit file langsung</td></tr>
    <tr><td>Cara kerja</td><td>Tanya-jawab; langkah berikutnya dikerjakan sendiri</td><td>Claude menyusun rencana dan menjalankan tugas bertahap sendiri</td></tr>
  </tbody>
</table>

Sebagian besar panduan di situs ini bisa diikuti di keduanya. Untuk pekerjaan yang melibatkan banyak file, Cowork lebih disarankan — penjelasannya ada di modul [Memakai Claude Cowork](guide.html?g=memakai-claude-cowork).

## Peran apa saja yang bisa dia ambil

Beberapa peran yang bisa langsung didelegasikan ke Claude:

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <div class="icon-tile icon-tile--blue" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L18.5 9.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z"/><path d="M13 6l3 3"/></svg>
    </div>
    <strong>Penulis draf pertama</strong>
    <span class="desc">Email, pengumuman, balasan komplain — tinggal dibaca dan disunting.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <div class="icon-tile icon-tile--yellow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg>
    </div>
    <strong>Teman brainstorming</strong>
    <span class="desc">Lemparkan ide mentah, Claude membantu mengembangkan atau memberi sudut pandang lain.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <div class="icon-tile icon-tile--green" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V9M12 19V5M19 19v-7"/></svg>
    </div>
    <strong>Analis cepat</strong>
    <span class="desc">Membaca file Excel atau PDF panjang, lalu menarik intinya dalam hitungan detik.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <div class="icon-tile icon-tile--pink" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5c3-1.5 6-1.5 8 0v14c-2-1.5-5-1.5-8 0V5Z"/><path d="M20 5c-3-1.5-6-1.5-8 0v14c2-1.5 5-1.5 8 0V5Z"/></svg>
    </div>
    <strong>Asisten riset</strong>
    <span class="desc">Mencari info terbaru di internet, dengan sumber yang bisa dicek sendiri.</span>
  </div>
</div>

<figure class="guide-figure">
  <img src="assets/img/orientasi-contoh-analisis.png" alt="Contoh: data penjualan Excel ditambah satu tujuan yang jelas, menghasilkan ringkasan produk terlaris siap pakai">
  <figcaption class="guide-figure-caption">Contoh "analis cepat": data penjualan + tujuan yang jelas → ringkasan siap dipakai.</figcaption>
</figure>

## Kenapa Massindo menyediakan ini

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Hemat waktu kerja berulang</strong>
    <span class="desc">Tugas admin yang biasanya makan waktu lama, bisa selesai dalam hitungan menit.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Waktu untuk hal yang lebih penting</strong>
    <span class="desc">Bukan untuk mengurangi orang, tapi supaya waktu bisa dipakai untuk kerjaan yang butuh pemikiran manusia.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Tingkatkan kualitas dan konsistensi hasil kerja</strong>
    <span class="desc">Mengurangi human error, dan membuat hasil kerja lebih konsisten siapa pun yang mengerjakannya.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Membangun kemampuan AI di seluruh perusahaan</strong>
    <span class="desc">Investasi jangka panjang: makin banyak orang terbiasa pakai Claude, makin siap tim menghadapi kebutuhan berikutnya.</span>
  </div>
</div>

## Contoh penggunaan per departemen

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
      <span class="usecase-dept">Finance & Accounting</span>
      <p class="usecase-scenario">Rekonsiliasi bank: unggah rekening koran dan buku besar (data contoh), minta Claude mencocokkan dan menandai transaksi yang tidak cocok.</p>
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
      <span class="usecase-dept">Internal Audit</span>
      <p class="usecase-scenario">Ringkas laporan panjang menjadi poin-poin temuan utama untuk atasan.</p>
      <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
  </div>
  <div class="usecase-card">
    <div class="usecase-body">
      <span class="usecase-dept">Operasional / PPIC</span>
      <p class="usecase-scenario">Bandingkan dua jadwal produksi, minta Claude menandai bagian yang berbeda.</p>
      <span class="role-tag role-tag--analis">Analis cepat</span>
    </div>
  </div>
</div>

## Langkah selanjutnya

Lanjutkan ke **Tahap 1**, dimulai dari cara menulis permintaan yang jelas ke Claude.

<p><a class="btn btn-primary" href="guide.html?g=menulis-prompt-terstruktur">Mulai Tahap 1: Menulis Prompt Terstruktur →</a></p>
