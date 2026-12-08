---
title: Membuat Claude Skill
stage: 5
version: 0.6 (penjadwalan dipindah ke modul Membuat Scheduled Task; kartu keuntungan digabung ke peta SOP; tips nama Skill)
tanggal: 2026-12-08
inti-untuk: Tugas yang caranya selalu sama setiap kali
inti-hasil: Cara kerja tersimpan, dipanggil dengan "/" atau satu kalimat pendek
inti-butuh: Satu tugas yang sudah berhasil dikerjakan di chat
---

<p class="guide-hook">Ada tugas yang caranya selalu sama setiap bulan, tapi tetap harus dijelaskan ulang setiap kali: urutan pengecekannya, format laporannya, istilah yang dipakai. Kalau orang yang biasa mengerjakannya sedang cuti, yang lain terpaksa menebak caranya. Skill menyimpan cara kerja itu sebagai instruksi standar yang bisa dipakai siapa saja.</p>

## Apa itu Claude Skill

**Skill** adalah SOP untuk Claude: cara kerja standar untuk satu tugas yang caranya selalu sama, misalnya format laporan tertentu atau urutan pengecekan. Sekali Skill dibuat, Claude mengikuti langkah yang sama setiap kali Skill itu dipakai, tanpa perlu dijelaskan ulang.

Cara paling mudah memahaminya: membuat Skill sama seperti melatih anak buah baru.

<div class="sop-map">
  <div class="sop-map-head">
    <span class="sop-map-side"><span class="sop-map-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg></span>Melatih anak buah baru</span>
    <span class="sop-map-gap" aria-hidden="true"></span>
    <span class="sop-map-side sop-map-side--claude"><span class="sop-map-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg></span>Membuat Skill di Claude</span>
  </div>
  <div class="sop-map-row">
    <div><strong>Diajari sekali</strong>Caranya dijelaskan, lalu ditulis jadi SOP.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>Dikerjakan sekali di chat</strong>Begitu hasilnya pas, Claude diminta menyimpan caranya jadi Skill.</div>
  </div>
  <div class="sop-map-row">
    <div><strong>Mengikuti SOP</strong>Setiap ada tugas yang sama, SOP-nya dibuka dan diikuti.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>Memakai Skill otomatis</strong>Setiap tugas yang sama diminta, Claude biasanya langsung memakai Skill itu.</div>
  </div>
  <div class="sop-map-row">
    <div><strong>Dikoreksi, makin jago</strong>Kesalahan cukup ditegur sekali, lalu tidak terulang.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>Diperbarui, makin pas</strong>Koreksi cukup satu kalimat, lalu Skill diperbarui untuk pemakaian berikutnya.</div>
  </div>
  <div class="sop-map-row">
    <div><strong>Bisa digantikan</strong>Saat cuti, SOP diserahkan ke rekan dan pekerjaan tetap jalan.</div>
    <span class="sop-map-arrow" aria-hidden="true">→</span>
    <div><strong>Bisa dibagikan</strong>Skill dibagikan ke rekan, jadi hasilnya sama siapa pun yang menjalankan.</div>
  </div>
</div>

Bedanya, Skill tidak lupa dan tidak perlu diajari ulang. Makin sering dikoreksi, makin pas hasilnya:

<div class="skill-growth">
  <span class="skill-growth-label">Contoh: Skill ringkasan retur dari minggu ke minggu</span>
  <div class="skill-growth-steps">
    <div class="growth-step">
      <div class="growth-bar"><span>Minggu 1</span></div>
      <strong>Versi pertama</strong>
      <p>Hasilnya sudah benar, tapi ada kasus yang belum diatur, misalnya alasan retur kosong.</p>
    </div>
    <span class="growth-arrow" aria-hidden="true">→</span>
    <div class="growth-step">
      <div class="growth-bar"><span>Minggu 2</span></div>
      <strong>Dikoreksi</strong>
      <p>Cukup satu kalimat: "kalau alasan kosong, tulis 'tidak disebut'." Setelah klik Update, Skill langsung diperbarui.</p>
    </div>
    <span class="growth-arrow" aria-hidden="true">→</span>
    <div class="growth-step">
      <div class="growth-bar"><span>Minggu 3+</span></div>
      <strong>Stabil</strong>
      <p>Kasus-kasus aneh sudah tertangani. Tinggal upload file, hasilnya cukup diperiksa sekilas.</p>
    </div>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Beda Skill dan Project</span>
    <p>Project (Tahap 3) menyimpan konteks umum untuk satu area kerja: gaya bahasa, file acuan, dan seterusnya. Skill lebih sempit: satu resep langkah demi langkah untuk satu tugas spesifik, supaya hasilnya sama siapa pun yang memakainya. Skill juga bisa dipakai di chat mana saja, tidak terikat satu Project.</p>
  </div>
</div>

## Contoh: Skill untuk ringkasan retur mingguan

<div class="chat-mockup">
  <span class="chat-label">Isi Skill</span>
  Setiap diminta "ringkasan retur mingguan": kelompokkan data retur per toko, hitung total unit dan alasan retur terbanyak, lalu tampilkan sebagai tabel singkat.
  <br><br>
  <span class="chat-label">Cara memakainya</span>
  Ringkasan retur mingguan dari data retur toko fiktif "Kasur Makmur" dan "Sumber Rejeki" (terlampir).
</div>

Claude langsung mengikuti urutan yang sama setiap kali diminta, tanpa perlu dijelaskan ulang cara menyusunnya.

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Cek harga faktur terhadap daftar harga dan program diskon.</li>
    <li><b>Corporate Finance</b> Rekap royalti atau poin dengan aturan yang sama tiap periode.</li>
    <li><b>Accounting</b> Rekonsiliasi: cocokkan transaksi, pisahkan yang belum cocok beserta alasannya.</li>
    <li><b>Tax</b> Cek selisih faktur penjualan vs faktur pajak.</li>
    <li><b>Internal Audit</b> Ubah data mentah temuan jadi laporan ringkas dan laporan detail.</li>
    <li><b>Purchasing</b> Ubah penawaran supplier apa pun ke tabel standar.</li>
    <li><b>HR</b> Rapikan notulen atau surat sesuai format perusahaan.</li>
    <li><b>Sales</b> Hitung insentif toko atau komisi sesuai tingkat target.</li>
    <li><b>Marketing / Kreatif</b> Cek draf konten terhadap panduan brand.</li>
    <li><b>R&amp;D</b> Susun lembar spesifikasi produk dengan format standar.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Buat laporan harian stok kritis dari ekspor data.</li>
    <li><b>Quality Control</b> Buat laporan inspeksi dan cacat dengan kategori yang sama.</li>
    <li><b>Delivery &amp; ACS</b> Klasifikasikan komplain dan siapkan draf balasan.</li>
    <li><b>IT</b> Ubah catatan gangguan jadi tiket dan solusi terdokumentasi.</li>
  </ul>
</div>

## Langkah-langkah

Cara paling mudah: kerjakan tugasnya dulu di chat biasa sampai hasilnya pas, lalu minta Claude menjadikannya Skill.

<ol class="step-list">
  <li>
    Kerjakan tugasnya di chat biasa: upload file, jelaskan caranya (1), dan perbaiki sampai hasilnya sesuai.
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-tugas-di-chat.webp" alt="Chat berisi file data retur minggu 1 dan prompt ringkasan retur mingguan, dilingkari merah, dengan tabel ringkasan dari Claude di bawahnya." loading="lazy"></figure>
  </li>
  <li>
    Di chat yang sama, ketik: "Jadikan cara kerja tadi sebuah Skill. Tanyakan aturan yang belum jelas." (1) Template atau contoh hasil yang bagus boleh ikut dilampirkan. Lalu pilih jawaban untuk pertanyaan pilihan ganda dari Claude (2).
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-jadikan-skill.webp" alt="Pesan Jadikan cara kerja tadi sebuah Skill (1) dan pertanyaan pilihan ganda dari Claude (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Claude menyusun Skill-nya dan menampilkan kartu <strong>Save plugin</strong> (Skill disimpan sebagai plugin). Isinya bisa dibaca dulu lewat <strong>Content</strong>, lalu klik <strong>Save</strong> (1). Pastikan namanya jelas dan menggambarkan satu tugas, misalnya <em>ringkasan-retur-mingguan</em>, supaya mudah dicari saat mengetik "/".
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-simpan-skill.webp" alt="Kartu Save plugin untuk skill /ringkasan-retur-mingguan, dengan tombol Save dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Uji di chat baru dengan data lain. Upload file-nya dan minta tugasnya seperti biasa (1). Biasanya Claude otomatis memakai Skill yang cocok, tanpa perlu dijelaskan lagi caranya.
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-uji-skill.webp" alt="Chat baru dengan file data retur minggu 2 dan prompt ringkasan retur mingguan, dilingkari merah." loading="lazy"></figure>
    <div class="slash-demo">
      <span class="slash-demo-label">Cara lebih cepat: panggil Skill dengan "/"</span>
      <p>Ketik <kbd>/</kbd> di kotak chat, pilih Skill-nya, lampirkan file, lalu kirim. Cara ini memastikan Claude memakai Skill yang tepat.</p>
      <div class="slash-mock" aria-hidden="true">
        <div class="slash-menu">
          <div class="slash-item"><b>/ringkasan-retur-mingguan</b><span>Ringkas file retur mingguan per toko: total unit, alasan terbanyak, catatan temuan.</span></div>
        </div>
        <div class="slash-input">
          <span class="slash-file">data retur minggu 4.xlsx</span>
          <span class="slash-typed">/ringkasan-retur-mingguan<span class="slash-caret"></span></span>
        </div>
      </div>
    </div>
  </li>
  <li>
    Uji minimal di 3 data yang berbeda. Kalau ada yang meleset, minta Claude memperbaiki Skill-nya, misalnya "Perbarui Skill ini: kalau alasan retur kosong, tulis 'tidak disebut'." (1). Claude menampilkan kartu <strong>Update plugin</strong>; klik <strong>Update</strong> (2).
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-perbarui-skill.webp" alt="Pesan Perbarui Skill ini (1) dan kartu Update plugin dengan tombol Update (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Semua Skill yang sudah disimpan ada di menu <strong>Plugins</strong> di sidebar (1). Buka tab <strong>Skills</strong>, dan Skill yang baru dibuat muncul di daftar (2). Di sebagian tampilan, menu ini ada di dalam <strong>Customize</strong>.
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-skill-tersimpan.webp" alt="Menu Plugins di sidebar (1) dan Skill Ringkasan retur mingguan di daftar (2), dilingkari merah. Skill dan chat lain diburamkan." loading="lazy"></figure>
  </li>
  <li>
    Kalau sudah stabil, bagikan ke rekan: klik <strong>···</strong> di samping Skill, pilih <strong>Share</strong>, lalu tambahkan nama atau email rekan (1), atau salin link-nya (2).
    <figure class="guide-figure step-figure"><img src="assets/img/skill/langkah-share-skill.webp" alt="Jendela Share Ringkasan retur mingguan: kolom tambah orang (1) dan tombol Copy link (2), dilingkari merah. Nama dan email pemilik diburamkan." loading="lazy"></figure>
  </li>
</ol>

**Cara lain:** Skill yang sudah disiapkan orang lain bisa di-upload sebagai file ZIP lewat **Plugins** → **Add**.

<div class="try-callout">
  <span class="try-badge">LANJUT</span>
  <p><strong>Skill yang sudah stabil bisa dijadwalkan.</strong> Misalnya ringkasan retur berjalan sendiri setiap Senin pagi. Caranya ada di modul <a href="guide.html?g=membuat-scheduled-task">Membuat Scheduled Task</a>.</p>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membuat Skill untuk tugas yang caranya masih sering berubah. Skill cocok untuk cara kerja yang sudah stabil.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Satu Skill dipakai untuk beberapa tugas berbeda sekaligus. Lebih baik satu Skill untuk satu tugas, dengan nama yang jelas.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung membagikan Skill ke tim sebelum diuji di beberapa data yang berbeda.</p>
  </div>
</div>

## Bacaan Resmi

- [Gunakan keterampilan di Claude](https://support.claude.com/id/articles/12512180-gunakan-keterampilan-di-claude) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Cara membuat keterampilan khusus](https://support.claude.com/id/articles/12512198-how-to-create-custom-skills) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Setelah satu tugas berhasil dikerjakan di chat, ketik kalimat di bawah, lalu uji Skill-nya di 3 kasus.</p>
    <p class="tryout-prompt">Jadikan cara kerja tadi sebuah Skill. Tanyakan aturan yang belum jelas.</p>
  </div>
</div>
