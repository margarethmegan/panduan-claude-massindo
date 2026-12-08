---
title: Membuat Scheduled Task
stage: 5
version: 0.3 (modul dipisah dari Membuat Claude Skill; langkah sesuai Help Center Desember 2026)
tanggal: 2026-12-08
inti-untuk: Tugas yang dikerjakan di waktu yang tetap
inti-hasil: Laporan rutin sudah siap tanpa perlu diminta ulang
inti-butuh: Instruksi atau Skill yang sudah diuji, dan konektor kalau datanya di Google Drive
---

<p class="guide-hook">Setiap Senin pagi, pekerjaan pertama selalu sama: menyusun rekap minggu lalu dengan cara yang sama. Saat sedang cuti atau ada rapat pagi, rekapnya terlambat. Scheduled Task membuat Claude menjalankan tugas itu sendiri sesuai jadwal, jadi hasilnya sudah siap saat jam kerja dimulai.</p>

## Apa itu Scheduled Task

**Scheduled Task** (tugas terjadwal) adalah instruksi yang disimpan untuk berjalan otomatis sesuai jadwal: setiap jam, setiap hari, setiap minggu, atau hanya di hari kerja.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">MANUAL</span>
    <strong>Harus diingat dan dijalankan sendiri</strong>
    <span class="desc">Prompt yang sama diketik ulang tiap minggu, dan mudah terlewat saat sedang sibuk.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">TERJADWAL</span>
    <strong>Jalan sendiri sesuai jadwal</strong>
    <span class="desc">Claude menjalankan instruksi yang sama otomatis, tinggal diperiksa hasilnya.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Tetap jalan walau laptop tertutup</span>
    <p>Tugas terjadwal berjalan di cloud, bukan di laptop. Pengecualiannya: tugas yang memakai folder di laptop hanya berjalan saat laptop menyala dan aplikasi Claude Desktop terbuka. Karena itu, data untuk tugas terjadwal sebaiknya diambil lewat konektor, misalnya dari Google Drive.</p>
  </div>
</div>

## Contoh: ringkasan retur setiap Senin pagi

<div class="chat-mockup">
  <span class="chat-label">Instruksi tugas terjadwal</span>
  Setiap Senin jam 7 pagi, jalankan Skill "ringkasan retur mingguan" untuk data retur minggu lalu di folder Google Drive "Retur 2026". Tampilkan hasilnya sebagai tabel singkat.
</div>

Instruksinya memakai Skill dari modul [Membuat Claude Skill](guide.html?g=membuat-claude-skill), jadi formatnya selalu sama. Datanya dibaca dari Google Drive, jadi konektornya harus aktif (lihat [Memakai Konektor](guide.html?g=memakai-konektor)).

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh tugas yang cocok dijadwalkan.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Setiap Senin pagi: daftar tagihan yang jatuh tempo minggu ini dan yang sudah lewat.</li>
    <li><b>Corporate Finance</b> Setiap Senin: ringkasan tagihan antar perusahaan yang belum dibayar.</li>
    <li><b>Accounting</b> Setiap hari kerja: daftar transaksi bank kemarin yang belum tercatat.</li>
    <li><b>Tax</b> Setiap Senin: pengingat dokumen pajak yang jatuh tempo dalam 2 minggu.</li>
    <li><b>Internal Audit</b> Setiap Jumat: ringkasan tindak lanjut temuan audit yang belum selesai.</li>
    <li><b>Purchasing</b> Setiap Senin: rekap penawaran supplier yang masuk minggu lalu.</li>
    <li><b>HR</b> Setiap Senin: daftar kontrak karyawan yang berakhir dalam 30 hari.</li>
    <li><b>Sales</b> Setiap Senin pagi: pencapaian target per toko minggu lalu.</li>
    <li><b>Marketing / Kreatif</b> Setiap Jumat: ringkasan berita kompetitor dan tren minggu ini.</li>
    <li><b>R&amp;D</b> Setiap minggu: rangkuman berita bahan baku dan teknologi kasur terbaru.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Setiap hari kerja: daftar stok di bawah minimum.</li>
    <li><b>Quality Control</b> Setiap sore: ringkasan hasil inspeksi hari itu.</li>
    <li><b>Delivery &amp; ACS</b> Setiap pagi: komplain yang belum dibalas lebih dari 2 hari.</li>
    <li><b>IT</b> Setiap Senin: masalah yang paling sering dilaporkan minggu lalu.</li>
  </ul>
</div>

## Langkah-langkah

<ol class="step-list">
  <li>Uji dulu instruksinya di chat biasa sampai hasilnya pas. Kalau tugasnya selalu sama, jadikan Skill.</li>
  <li>Klik <strong>Scheduled</strong> di sidebar kiri aplikasi Claude, lalu klik <strong>New task</strong> dan pilih <strong>Create with Claude</strong>.</li>
  <li>Jelaskan tugas dan jadwalnya, seperti contoh di atas, lalu jawab pertanyaan pilihan ganda dari Claude.</li>
  <li>Periksa nama, jadwal, dan instruksinya, lalu klik <strong>Schedule</strong>.</li>
  <li>Setelah tugas berjalan pertama kali, buka hasilnya dan cek beberapa angkanya dengan data asli.</li>
</ol>

**Cara lain:** pilih **Set up manually** di langkah 2 untuk mengisi nama, instruksi, dan jadwal sendiri tanpa tanya-jawab. Tugas juga bisa diatur untuk dijalankan manual saja, tanpa jadwal.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menjadwalkan instruksi yang belum pernah dicoba, jadi kesalahannya baru ketahuan setelah berulang kali berjalan.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak pernah memeriksa hasilnya karena merasa sudah berjalan otomatis.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Memakai folder di laptop untuk tugas pagi hari, padahal laptop masih tertutup saat jadwalnya tiba.</p>
  </div>
</div>

## Pertanyaan umum

<div class="faq-list">
  <details class="faq-item">
    <summary>Apakah harus memakai Skill?</summary>
    <div class="faq-answer"><p>Tidak. Instruksi biasa juga bisa dijadwalkan. Skill membuat formatnya selalu sama dari minggu ke minggu, jadi lebih mudah diperiksa.</p></div>
  </details>
  <details class="faq-item">
    <summary>Apakah tugas terjadwal menghabiskan batas pemakaian?</summary>
    <div class="faq-answer"><p>Ya. Setiap kali tugas berjalan, pemakaiannya dihitung seperti chat biasa. Tugas yang berjalan setiap jam lebih cepat menghabiskan batas daripada tugas mingguan.</p></div>
  </details>
</div>

## Bacaan Resmi

- [Jadwalkan tugas berulang di Claude Cowork](https://support.claude.com/id/articles/13854387-jadwalkan-tugas-berulang-di-claude-cowork) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Pilih satu laporan yang selalu dibuat di hari yang sama, lalu buat tugas terjadwal dengan instruksi ini:</p>
    <p class="tryout-prompt">Setiap [hari] jam [jam], [tugas yang selalu sama] dari [lokasi data]. Tampilkan hasilnya sebagai [format].</p>
  </div>
</div>
