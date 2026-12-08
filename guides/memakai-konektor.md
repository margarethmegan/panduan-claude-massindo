---
title: Memakai Konektor
stage: 4
version: 0.5 (logo di kartu konektor)
tanggal: 2026-12-08
inti-untuk: Bekerja langsung dengan Google Drive, Gmail, dan Sheets
inti-hasil: Tanpa download dan upload bolak-balik
inti-butuh: Konektor yang sudah ditambahkan admin, dan login akun kerja
---

<p class="guide-hook">File kerja tim sudah tersimpan rapi di Google Drive atau Sheets, tapi untuk minta bantuan Claude, file itu harus di-download lalu di-upload lagi, dan hasilnya disalin balik secara manual. Langkah bolak-balik ini terasa sepele, sampai harus diulang setiap hari. Konektor menghubungkan Claude langsung ke tempat file itu berada.</p>

## Apa itu Konektor

**Konektor** menghubungkan Claude ke aplikasi lain, seperti Google Drive, Gmail, atau Google Sheets, supaya Claude bisa mencari dan membaca isinya langsung, dan untuk beberapa aplikasi, ikut mengubahnya.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">TANPA KONEKTOR</span>
    <strong>Upload manual tiap kali</strong>
    <span class="desc">File harus di-download lalu di-upload ulang, dan hasilnya tidak otomatis tersimpan balik ke sumbernya.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">DENGAN KONEKTOR</span>
    <strong>Baca langsung dari sumbernya</strong>
    <span class="desc">Claude mencari dan membuka file dari tempat aslinya, dan bisa menyiapkan perubahan di sana.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Yang perlu diketahui</span>
    <p>Setiap orang login dengan akunnya sendiri, jadi Claude hanya bisa membuka file yang memang bisa dibuka akun itu. Secara default, Claude meminta persetujuan sebelum mengirim email atau membagikan, memindahkan, dan menghapus file.</p>
  </div>
</div>

## Konektor yang sering dipakai

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <span class="connector-logos"><img src="assets/img/logos/google-drive.svg" alt="" width="30" height="30"></span>
    <strong>Google Drive</strong>
    <span class="desc">Mencari dan membaca dokumen, PDF, dan spreadsheet di Drive.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <span class="connector-logos"><img src="assets/img/logos/gmail.svg" alt="" width="30" height="30"><img src="assets/img/logos/google-calendar.svg" alt="" width="30" height="30"></span>
    <strong>Gmail dan Google Calendar</strong>
    <span class="desc">Mencari email, menyiapkan draf balasan, melihat dan membuat jadwal.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <span class="connector-logos"><img src="assets/img/logos/google-sheets.svg" alt="" width="30" height="30"><img src="assets/img/logos/google-docs.svg" alt="" width="30" height="30"></span>
    <strong>Google Sheets dan Docs</strong>
    <span class="desc">Menulis rumus, menambah baris atau tab, dan memperbarui isi file langsung.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <span class="connector-logos"><img src="assets/img/logos/apify.svg" alt="" width="30" height="30"><img src="assets/img/logos/canva.svg" alt="" width="30" height="30"></span>
    <strong>Apify dan Canva</strong>
    <span class="desc">Apify mengumpulkan data dari web publik (berbayar sesuai pemakaian). Canva untuk mencari dan menyesuaikan desain.</span>
  </div>
</div>

## Contoh: menandai tagihan jatuh tempo langsung di Sheets

<div class="chat-mockup">
  <span class="chat-label">Prompt (konektor Google Sheets aktif)</span>
  <span class="hl-yellow">Buka Google Sheets "Rekap Tagihan Desember (contoh)".</span>
  <span class="hl-green">Cari tagihan yang jatuh tempo minggu ini dan yang sudah lewat jatuh tempo.</span>
  <span class="hl-pink">Tandai statusnya langsung di sheet, lalu ringkas totalnya di chat.</span>
</div>

Perubahannya terlihat langsung di panel samping chat, dan tandanya langsung muncul di spreadsheet asli. Tidak perlu download, edit manual, lalu upload ulang.

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Google Sheets: tandai tagihan jatuh tempo minggu ini.</li>
    <li><b>Corporate Finance</b> Apify: kumpulkan listing tanah atau sewa pembanding per lokasi ke Sheets.</li>
    <li><b>Accounting</b> Google Sheets: pantau status checklist closing tiap cabang.</li>
    <li><b>Tax</b> Google Drive: cari dokumen pendukung untuk satu periode pemeriksaan.</li>
    <li><b>Internal Audit</b> Google Drive + Sheets: kumpulkan bukti tindak lanjut dan perbarui status temuan.</li>
    <li><b>Purchasing</b> Apify (Google Maps): cari calon supplier per wilayah beserta kontak bisnisnya.</li>
    <li><b>HR</b> Google Calendar + Gmail: cari jadwal wawancara dan siapkan draf undangan.</li>
    <li><b>Sales</b> Apify: pantau harga dan rating produk kompetitor di marketplace.</li>
    <li><b>Marketing / Kreatif</b> Apify untuk memantau konten kompetitor; Canva untuk mencari dan menyesuaikan desain.</li>
    <li><b>R&amp;D</b> Apify: kumpulkan ulasan pembeli produk kompetitor, lalu rangkum keluhan utama.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Google Sheets: tandai jadwal produksi yang melebihi kapasitas.</li>
    <li><b>Quality Control</b> Apify: ambil ulasan bintang 1-3 dan kelompokkan masalah mutunya.</li>
    <li><b>Delivery &amp; ACS</b> Gmail + Sheets: ringkas email komplain dan catat statusnya.</li>
    <li><b>IT</b> Google Drive: cari dan rangkum dokumentasi sistem.</li>
  </ul>
</div>

## Langkah-langkah

1. Di chat baru, klik tombol **+** di kotak chat, lalu arahkan ke **Connectors** (Konektor) untuk melihat dan menambah konektor.
2. Cari konektor yang dibutuhkan, misalnya Google Drive, lalu klik **Connect** (Hubungkan).
3. Login dengan akun Google kerja dan setujui izin yang diminta.
4. Kembali ke chat. Lewat tombol **+** → **Connectors**, pastikan konektor tersebut aktif untuk chat ini. Konektor bisa dinyalakan dan dimatikan per chat. Matikan konektor yang tidak dibutuhkan, karena konektor yang aktif ikut menghabiskan batas pemakaian.
5. Tulis prompt yang menyebut nama file atau topiknya, misalnya: "Cari file terbaru tentang retur di Drive dan ringkas dalam 5 poin."
6. Kalau Claude meminta persetujuan untuk mengubah, mengirim, atau membagikan sesuatu, baca dulu isinya sebelum menyetujui.

**Cara lain:** konektor juga bisa diatur dari menu **Customize → Connectors** (claude.ai/customize/connectors). Kalau konektor yang dicari tidak muncul atau tidak bisa disambungkan, kemungkinan admin belum menambahkannya untuk organisasi. Di akun Team, admin (Owner) menambahkan konektor lebih dulu, baru setiap orang login dengan akunnya masing-masing.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menyetujui permintaan edit atau kirim tanpa membaca isinya, karena mengira semuanya sudah benar.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak menyebut nama file atau topik yang jelas, jadi Claude mencari di tempat yang salah.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa menyalakan konektor di chat yang sedang dipakai, lalu mengira konektornya rusak.</p>
  </div>
</div>

## Bacaan Resmi

- [Gunakan konektor untuk memperluas kemampuan Claude](https://support.claude.com/id/articles/11176164-use-connectors) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Gunakan konektor Google Workspace](https://support.claude.com/id/articles/10166901) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Hubungkan Google Drive, lalu ketik:</p>
    <p class="tryout-prompt">Cari file terbaru tentang [topik] dan ringkas dalam 5 poin, sebutkan nama filenya.</p>
  </div>
  <p class="raw-table-note">Catatan: Apify berbayar sesuai pemakaian dan hanya melihat data publik (bukan omzet atau data penjual).</p>
</div>
