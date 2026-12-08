---
title: Mulai: Akses dan Tampilan
stage: 0
version: 0.1 (modul baru: login, pilihan aplikasi, tombol di kotak chat, instruksi pribadi)
tanggal: 2026-12-08
inti-untuk: Login ke akun Massindo, memilih aplikasi, dan mengenal tombol di kotak chat
inti-hasil: Claude siap dipakai dan sudah diatur sesuai kebiasaan kerja
inti-butuh: Email kerja dan undangan dari admin
---

<p class="guide-hook">Undangan sudah masuk ke email, tapi masih ada beberapa pertanyaan kecil sebelum mulai: login lewat mana, aplikasi mana yang dipasang, dan tombol-tombol di bawah kotak chat itu untuk apa. Modul ini menjawab semuanya dalam satu halaman.</p>

## Masuk ke akun Claude Massindo

<ol class="step-list">
  <li>Buka email undangan dari Claude di email kerja, lalu klik link undangannya. Undangan tidak ada? Cek folder spam atau promosi, lalu minta admin mengirim ulang.</li>
  <li>Login dengan <strong>email kerja</strong>. Pilih <strong>Continue with Google</strong>, atau <strong>Continue with email</strong> lalu masukkan kode yang dikirim ke email. Tidak ada password yang perlu diingat.</li>
  <li>Pastikan yang aktif adalah akun Massindo: klik nama atau inisial di kiri bawah, lalu pilih organisasi Massindo. Akun yang aktif diberi tanda centang.</li>
</ol>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa perlu dicek</span>
    <p>Siapa pun bisa membuat akun Claude pribadi (gratis) dengan email lain. Chat di akun pribadi tidak tersimpan di akun Massindo, tidak memakai fitur dan batas pemakaian akun Massindo, dan tidak bisa memakai Project tim. Selalu cek nama organisasi di kiri bawah.</p>
  </div>
</div>

## Pilih tempat memakai Claude

Semua chat tersinkron, jadi chat yang dimulai di laptop bisa dilanjutkan di HP.

<div class="concept-grid concept-grid--3">
  <div class="concept-card concept-card--neutral">
    <strong>Browser: claude.ai</strong>
    <span class="desc">Tanpa instalasi, dari laptop mana saja. Cukup untuk chat, upload file, Project, dan Artifact.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Aplikasi desktop</strong>
    <span class="desc">Untuk dipasang di laptop. Dibutuhkan untuk <a href="guide.html?g=memakai-claude-cowork">Claude Cowork</a> dengan akses folder di laptop.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Aplikasi HP</strong>
    <span class="desc">Cari <b>Claude by Anthropic</b> di App Store atau Google Play. Cocok untuk pertanyaan cepat dan foto dokumen.</span>
  </div>
</div>

Aplikasi desktop belum ada di laptop? Download dari [claude.com/download](https://claude.com/download), pilih versi Mac atau Windows, jalankan installer-nya, lalu login dengan email kerja.

## Mengenal kotak chat

<figure class="guide-figure">
  <img src="assets/img/mulai/kotak-chat.webp" alt="Kotak chat Claude dengan empat bagian dilingkari merah: tombol + (1), Project (2), pilihan model dan effort (3), dan tombol mikrofon (4).">
</figure>

<ol class="step-list">
  <li><strong>Tombol +</strong>: upload file atau foto, menyalakan web search, memakai konektor, dan fitur tambahan lain.</li>
  <li><strong>Project</strong>: memilih Project, supaya chat langsung memakai instruksi dan file-nya. Penjelasannya ada di <a href="guide.html?g=membuat-project">Membuat Project</a>.</li>
  <li><strong>Model dan effort</strong>, misalnya "Opus 5.5 Medium". Model adalah versi Claude yang dipakai. Effort (Low, Medium, High, dan seterusnya) menentukan seberapa dalam Claude berpikir sebelum menjawab. Untuk pekerjaan sehari-hari, biarkan pengaturan bawaannya.</li>
  <li><strong>Mikrofon</strong>: mendikte permintaan dengan suara, lalu teksnya muncul di kotak chat.</li>
</ol>

<div class="try-callout">
  <span class="try-badge">TIPS</span>
  <p><strong>Effort lebih tinggi tidak selalu lebih baik.</strong> Hasilnya lebih teliti, tapi lebih lambat dan lebih cepat menghabiskan batas pemakaian. Naikkan hanya untuk analisis yang rumit. Kalau di samping pilihan model ada pengaturan lain, seperti "Auto", biarkan sesuai bawaan.</p>
</div>

## Atur sekali, berlaku di semua chat

Kebiasaan yang selalu sama, seperti bahasa jawaban atau gaya penulisan, tidak perlu ditulis di setiap chat. Tulis sekali di instruksi pribadi:

<ol class="step-list">
  <li>Klik nama di kiri bawah, lalu buka <strong>Settings</strong>.</li>
  <li>Buka bagian <strong>Your Claude</strong> (di tampilan lama: <strong>Account</strong>), lalu cari kolom <strong>Instructions for Claude</strong>.</li>
  <li>Tulis instruksinya, misalnya seperti di bagian Coba ini di bawah, lalu simpan.</li>
</ol>

Pengaturan memori juga ada di **Your Claude** (di tampilan lama: **Memory**): Claude bisa mencari chat lama dan mengingat hal yang sering dibahas. Keduanya bisa dicek, dimatikan, atau dihapus kapan saja.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Login dengan email pribadi, jadi masuk ke akun gratis, bukan akun Massindo.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menaikkan effort ke paling tinggi untuk semua tugas, lalu batas pemakaian cepat habis.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menulis "jawab dalam Bahasa Indonesia, singkat" di setiap chat, padahal cukup diatur sekali di Settings.</p>
  </div>
</div>

Pertanyaan lain soal akun, data, dan batas pemakaian ada di [Pertanyaan Umum](guide.html?g=pertanyaan-umum).

## Bacaan Resmi

- [Login ke akun Claude](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account) — *artikel Claude Help Center (Bahasa Inggris)*
- [Install Claude Desktop](https://support.claude.com/en/articles/10065433-install-claude-desktop) — *artikel Claude Help Center (Bahasa Inggris)*
- [Memahami fitur personalisasi Claude](https://support.claude.com/id/articles/10185728-memahami-fitur-personalisasi-claude) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Salin kalimat ini ke <strong>Instructions for Claude</strong>, ganti bagian dalam kurung, simpan, lalu buka chat baru dan beri satu tugas kecil.</p>
    <p class="tryout-prompt">Saya bekerja di bagian [nama departemen] di perusahaan kasur. Selalu jawab dalam Bahasa Indonesia, singkat, dan dalam bentuk poin. Kalau informasinya kurang, tanyakan dulu sebelum menjawab.</p>
  </div>
</div>
