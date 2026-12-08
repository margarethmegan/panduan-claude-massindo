---
title: Membuat Project
stage: 3
version: 0.5 (screenshot di setiap langkah; cara lain menghubungkan chat ke Project)
tanggal: 2026-12-08
inti-untuk: Tugas berulang yang konteksnya selalu sama
inti-hasil: Chat baru langsung memakai SOP dan format tim
inti-butuh: Instruksi singkat dan 1-2 file acuan
---

<p class="guide-hook">Setiap kali chat baru dibuka, konteks yang sama harus dijelaskan lagi: formatnya begini, istilahnya begitu, SOP-nya yang ini. Rasanya seperti menjelaskan ulang pekerjaan ke orang yang sama setiap pagi. Project menyimpan semua itu sekali, supaya Claude langsung siap bekerja.</p>

## Kenapa memakai Project

**Project** menyimpan instruksi dan file referensi, supaya konteks yang sama tidak perlu dijelaskan ulang tiap kali chat. Cocok untuk tugas yang diulang tiap minggu atau bulan.

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/project/ilustrasi-project.webp" alt="Ilustrasi: Claude menunjuk folder Project Retur Barang yang berisi SOP Retur dan instruksi 'Jawab dalam poin', yang dipakai oleh Chat Senin dan Chat Kamis." loading="lazy">
  <figcaption class="guide-figure-caption">Satu Project menyimpan SOP dan instruksi sekali, lalu dipakai ulang oleh setiap chat di dalamnya.</figcaption>
</figure>

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Instruksi Project</strong>
    <span class="desc">Aturan tetap: gaya bahasa, format jawaban, hal yang wajib diperhatikan.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>File referensi</strong>
    <span class="desc">SOP, template, atau laporan lama yang jadi acuan. Di-upload sekali, dipakai berkali-kali.</span>
  </div>
</div>

Begitu dua hal ini ada, setiap chat baru di dalam Project otomatis sudah "mengetahui" konteksnya. Tinggal memberi tugas.

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Instruksi Project</span>
  <span class="hl-blue">Kamu membantu tim admin gudang toko fiktif "Kasur Sentosa". Selalu jawab dalam Bahasa Indonesia, singkat, dan dalam bentuk poin.</span>
  <span class="chat-label">File yang di-upload</span>
  <span class="hl-yellow">SOP Retur Barang (contoh).pdf</span>
  <span class="chat-label">Prompt di chat baru</span>
  <span class="hl-green">Ada retur kasur queen dari toko fiktif "Sumber Rejeki", alasannya cacat produksi. Buatkan draf balasan sesuai SOP yang sudah di-upload.</span>
</div>

Claude langsung memakai SOP dan gaya bahasa dari Project. SOP-nya tidak perlu ditempel ulang tiap kali bertanya.

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> "Asisten AR/AP": aturan pembayaran, format rekap, contoh email penagihan.</li>
    <li><b>Corporate Finance</b> "Dokumen antar perusahaan": template perjanjian, metode tarif, kalender tagihan.</li>
    <li><b>Accounting</b> "Closing bulanan": checklist, jadwal, daftar akun.</li>
    <li><b>Tax</b> "Tanya pajak": ringkasan aturan resmi dan SOP internal.</li>
    <li><b>Internal Audit</b> "Laporan audit": template temuan, skala risiko, contoh laporan.</li>
    <li><b>Purchasing</b> "Negosiasi supplier": spesifikasi bahan, syarat standar, riwayat penawaran.</li>
    <li><b>HR</b> "Tanya HR": peraturan perusahaan, kebijakan cuti, template surat.</li>
    <li><b>Sales</b> "Product knowledge": katalog, keunggulan tiap brand, jawaban atas keberatan umum.</li>
    <li><b>Marketing / Kreatif</b> "Konten brand": panduan gaya per brand, contoh caption yang disetujui.</li>
    <li><b>R&amp;D</b> "Pengembangan produk": riset bahan, hasil uji, catatan supplier.</li>
    <li><b>PPIC &amp; Bahan Baku</b> "Perencanaan produksi": aturan min-max, kapasitas, daftar produk terlaris.</li>
    <li><b>Quality Control</b> "Standar mutu": SOP inspeksi, dokumen ISO, contoh laporan.</li>
    <li><b>Delivery &amp; ACS</b> "Balasan pelanggan": alur komplain, template balasan, kebijakan garansi.</li>
    <li><b>IT</b> "Helpdesk": solusi masalah yang sering muncul.</li>
  </ul>
</div>

## Langkah-langkah

<ol class="step-list">
  <li>
    Klik <strong>Projects</strong> di sidebar kiri.
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-buka-projects.webp" alt="Sidebar Claude dengan menu Projects dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Klik <strong>New project</strong> di kanan atas.
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-new-project.webp" alt="Halaman Projects dengan tombol New project dilingkari merah. Daftar project lain diburamkan." loading="lazy"></figure>
  </li>
  <li>
    Isi nama project yang jelas, misalnya nama tugas atau tim (1), lalu buat project-nya dengan tombol di bagian bawah jendela.
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-nama-project.webp" alt="Jendela Create a project dengan nama Admin Gudang Kasur Sentosa diisi di kolom What are you working on, dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Di halaman project, klik <strong>Add</strong> di baris <strong>Instructions</strong> (1 pada gambar pertama). Tulis cara Claude harus menjawab di project ini, misalnya seperti Instruksi Project di contoh atas (1 pada gambar kedua), lalu klik <strong>Save instructions</strong> (2).
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-instruksi-files.webp" alt="Halaman project dengan baris Instructions (1) dan Files (2) dilingkari merah di panel kanan." loading="lazy"></figure>
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-isi-instruksi.webp" alt="Jendela Set project instructions berisi instruksi contoh (1) dan tombol Save instructions (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Kembali ke halaman project, lalu klik <strong>Add</strong> di baris <strong>Files</strong> (2 pada gambar pertama langkah 4). Di jendela Files, klik <strong>Add</strong> (1) dan upload file referensi: SOP, template, atau contoh laporan. File yang sudah masuk muncul di daftar (2).
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-upload-file.webp" alt="Jendela Files dengan tombol Add (1) dan file SOP Retur Barang contoh yang sudah di-upload (2), dilingkari merah." loading="lazy"></figure>
  </li>
  <li>
    Tulis tugas di kotak chat pada halaman project, seperti contoh di atas, lalu kirim. Claude otomatis memakai instruksi dan file project.
    <figure class="guide-figure step-figure"><img src="assets/img/project/langkah-chat-project.webp" alt="Kotak chat di halaman project berisi prompt draf balasan retur, dilingkari merah." loading="lazy"></figure>
  </li>
  <li>Prompt yang hasilnya bagus bisa disimpan, misalnya di catatan pribadi, supaya tinggal diubah sedikit tiap minggu atau bulan.</li>
</ol>

**Cara lain menghubungkan chat ke Project:**

- **Dari halaman utama.** Tidak perlu membuka halaman project dulu. Klik **Project** di bawah kotak chat (1), pilih project-nya (2), lalu tulis tugas seperti biasa.

<figure class="guide-figure step-figure"><img src="assets/img/project/cara-lain-pilih-project.webp" alt="Halaman utama Claude: tombol Project di bawah kotak chat (1) terbuka, dengan project Admin Gudang Kasur Sentosa (2) dilingkari merah." loading="lazy"></figure>

- **Memindahkan chat yang sudah ada.** Chat yang terlanjur dibuat di luar project bisa dimasukkan belakangan: klik **···** di samping nama chat, pilih **Add to project**, lalu pilih project-nya. Chat itu pindah ke dalam project dan bisa dilanjutkan dari sana.

<div class="try-callout">
  <span class="try-badge">COBA</span>
  <p><strong>Buat satu Project untuk setiap area kerja rutin.</strong> Daftar dulu pekerjaan yang berulang (misalnya penagihan, balasan komplain, laporan bulanan), lalu buatkan masing-masing satu Project dengan instruksi dan file acuannya sendiri.</p>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa memperbarui file referensi saat SOP atau template berubah, jadi Claude tetap memakai versi lama.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Instruksi project ditulis terlalu umum, jadi Claude tetap menebak-nebak konteksnya.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membuat project baru untuk tiap tugas kecil, padahal cukup satu project untuk satu jenis tugas berulang.</p>
  </div>
</div>

## Pertanyaan umum

<div class="faq-list">
  <details class="faq-item">
    <summary>Siapa yang bisa melihat Project saya?</summary>
    <div class="faq-answer"><p>Saat membuat Project, visibilitasnya bisa dipilih: <strong>Private</strong> (hanya orang yang diundang) atau <strong>Public</strong> (seluruh organisasi). Lewat tombol <strong>Share</strong>, rekan bisa ditambahkan dengan izin <strong>Can view</strong> (melihat instruksi dan file, serta bisa chat di dalam Project, tanpa mengubah isinya) atau <strong>Can edit</strong> (ikut mengubah instruksi dan file).</p></div>
  </details>
  <details class="faq-item">
    <summary>Kalau Project dibagikan, apakah chat saya ikut terlihat?</summary>
    <div class="faq-answer"><p>Tidak. Rekan bisa memakai instruksi dan file Project yang sama, tapi chat setiap orang tetap pribadi.</p></div>
  </details>
</div>

## Bacaan Resmi

- [Bagaimana cara membuat dan mengelola proyek?](https://support.claude.com/id/articles/9519177-bagaimana-cara-membuat-dan-mengelola-proyek) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Pikirkan satu tugas mingguan. Buat Project, upload 1 SOP atau contoh hasil yang bagus, lalu tulis instruksi:</p>
    <p class="tryout-prompt">Ikuti format file contoh. Tanya kalau data kurang.</p>
  </div>
</div>
