---
title: Membuat Scheduled Task
stage: 6
version: 0.3 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Rekap piutang setiap Senin, ringkasan inspeksi setiap sore, pengecekan pembayaran setiap akhir pekan. Tugasnya sama, promptnya sama, tapi tetap harus diingat dan dijalankan sendiri, dan gampang terlewat saat sedang sibuk. Scheduled Task membuat Claude mengerjakannya otomatis sesuai jadwal.</p>

## Apa itu Scheduled Task

**Scheduled Task** adalah instruksi yang disimpan untuk berjalan otomatis sesuai jadwal — harian, mingguan, atau bulanan — tanpa perlu dibuka dan diketik ulang setiap kali.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">MANUAL</span>
    <strong>Harus diingat dan dijalankan sendiri</strong>
    <span class="desc">Prompt yang sama diketik ulang tiap minggu, dan mudah terlewat kalau sedang sibuk.</span>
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
    <span class="theory-label">Yang perlu diketahui</span>
    <p>Scheduled Task paling cocok untuk instruksi yang sudah terbukti bekerja baik — misalnya Skill yang sudah diuji di Tahap 5. Karena berjalan tanpa diawasi langsung, hasilnya tetap perlu diperiksa secara berkala, terutama kalau datanya berubah dari waktu ke waktu.</p>
  </div>
</div>

## Jenis tugas yang cocok dijadwalkan

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Laporan rutin</strong>
    <span class="desc">Ringkasan otomatis yang selalu dibutuhkan di waktu yang sama tiap periode.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Pengingat</strong>
    <span class="desc">Follow-up rutin yang sering lupa dikerjakan kalau tidak ada yang mengingatkan.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Pengecekan rutin</strong>
    <span class="desc">Pengecekan data atau status tertentu secara berkala, tanpa harus dicek manual tiap hari.</span>
  </div>
</div>

## Contoh: ringkasan retur mingguan otomatis

<div class="chat-mockup">
  <span class="chat-label">Prompt untuk tugas terjadwal</span>
  Tiap Senin pagi, buatkan ringkasan retur minggu lalu dari data toko fiktif "Kasur Makmur" dan "Sumber Rejeki": total unit, alasan terbanyak, dan toko dengan retur tertinggi. Kirim sebagai tabel singkat.
</div>

Ringkasan yang sama langsung tersedia tiap Senin pagi, tanpa perlu diminta ulang satu per satu.

## Langkah-langkah

*Bagian ini diisi setelah fitur dicoba langsung, supaya langkah dan tangkapan layarnya sesuai tampilan asli.*

1. ... [Tangkapan layar: ...]
2. ... [Tangkapan layar: ...]
3. ... [Tangkapan layar: ...]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menjadwalkan instruksi yang belum pernah dicoba manual — uji dulu beberapa kali sebelum dijadwalkan.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak pernah memeriksa hasilnya karena merasa sudah berjalan otomatis.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menjadwalkan tugas yang sebenarnya hanya perlu dikerjakan sekali, bukan benar-benar berulang.</p>
  </div>
</div>

## Bacaan Resmi

[Jadwalkan tugas berulang di Claude Cowork](https://support.claude.com/id/articles/13854387-jadwalkan-tugas-berulang-di-claude-cowork) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Finance MI</span>
        <p class="usecase-scenario">Jadwalkan rekap piutang jatuh tempo tiap Senin pagi, siap sebelum rapat mingguan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Finance MKP</span>
        <p class="usecase-scenario">Jadwalkan pengecekan status pembayaran ke supplier tiap akhir pekan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Quality Control</span>
        <p class="usecase-scenario">Jadwalkan ringkasan hasil inspeksi harian tiap sore, sebelum laporan ke atasan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">R&D</span>
        <p class="usecase-scenario">Jadwalkan pengingat mingguan untuk meninjau progres pengujian bahan baku baru.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Delivery</span>
        <p class="usecase-scenario">Jadwalkan ringkasan status pengiriman yang telat, terkirim otomatis tiap pagi.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Business Process</span>
        <p class="usecase-scenario">Jadwalkan pengingat bulanan untuk meninjau SOP yang sudah lama tidak diperbarui.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
  </div>
</div>
