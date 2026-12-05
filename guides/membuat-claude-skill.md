---
title: Membuat Claude Skill
stage: 5
version: 0.3 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Ada tugas yang caranya selalu sama setiap bulan, tapi tetap harus dijelaskan ulang setiap kali: urutan pengecekannya, format laporannya, istilah yang dipakai. Kalau orang yang biasa mengerjakannya sedang cuti, yang lain terpaksa menebak caranya. Skill menyimpan cara kerja itu sebagai instruksi standar yang bisa dipakai siapa saja.</p>

## Apa itu Claude Skill

**Skill** adalah instruksi standar yang disimpan untuk satu tugas yang caranya selalu sama — misalnya format laporan tertentu, atau rutinitas pengecekan. Sekali dibuat, Claude mengikuti langkah yang sama setiap kali Skill itu dipakai, tanpa perlu dijelaskan ulang dari awal.

<div class="flow-grid">
  <div class="flow-step flow-step--blue">
    <span class="flow-num">01</span>
    <strong>Buat</strong>
    <span class="flow-desc">Tulis instruksi standar untuk satu tugas yang berulang.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--yellow">
    <span class="flow-num">02</span>
    <strong>Uji di kasus nyata</strong>
    <span class="flow-desc">Coba minimal 3 kasus asli (data fiktif untuk latihan) sebelum dipakai rutin.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--green">
    <span class="flow-num">03</span>
    <strong>Perbaiki</strong>
    <span class="flow-desc">Sesuaikan instruksinya berdasarkan hasil pengujian, sampai hasilnya konsisten.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Beda Skill dan Project</span>
    <p>Project (Tahap 3) menyimpan konteks umum untuk satu area kerja — instruksi gaya bahasa, file acuan, dan seterusnya. Skill lebih sempit: satu resep langkah-demi-langkah untuk satu tugas spesifik yang caranya tidak berubah-ubah, supaya hasilnya konsisten siapa pun yang memakainya.</p>
  </div>
</div>

## Contoh: Skill untuk format ringkasan retur mingguan

<div class="chat-mockup">
  <span class="chat-label">Instruksi Skill</span>
  Setiap diminta "ringkasan retur mingguan", lakukan selalu dengan urutan ini: 1) kelompokkan data retur per toko, 2) hitung total unit dan alasan retur terbanyak, 3) tulis sebagai tabel: Toko | Total Unit | Alasan Terbanyak | Catatan.
  <span class="chat-label">Prompt pemakaian</span>
  Ringkasan retur mingguan dari data retur toko fiktif "Kasur Makmur" dan "Sumber Rejeki" (terlampir).
</div>

Claude langsung mengikuti urutan yang sama setiap kali diminta ringkasan retur — tidak perlu menjelaskan ulang cara menyusunnya.

## Langkah-langkah

*Bagian ini diisi setelah fitur dicoba langsung, supaya langkah dan tangkapan layarnya sesuai tampilan asli.*

1. ... [Tangkapan layar: ...]
2. ... [Tangkapan layar: ...]
3. ... [Tangkapan layar: ...]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membuat Skill untuk tugas yang caranya masih sering berubah — Skill cocok untuk yang sudah stabil.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung dipakai rutin tanpa diuji ke kasus nyata dulu, jadi kesalahannya baru ketahuan belakangan.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langkahnya tidak ditulis urut dan pasti, jadi hasilnya tetap berbeda-beda tergantung siapa yang memakai.</p>
  </div>
</div>

## Bacaan Resmi

[Cara membuat keterampilan khusus](https://support.claude.com/id/articles/12512198-how-to-create-custom-skills) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Accounting (MKP)</span>
        <p class="usecase-scenario">Skill untuk format rekonsiliasi cabang bulanan, supaya urutan pengecekannya selalu sama.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Raw Material</span>
        <p class="usecase-scenario">Skill untuk cek kelengkapan dokumen penerimaan bahan baku tiap kedatangan barang.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">IT (Plant Floor)</span>
        <p class="usecase-scenario">Skill untuk format laporan gangguan sistem harian, supaya formatnya konsisten antar shift.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Tax</span>
        <p class="usecase-scenario">Skill berupa checklist kelengkapan dokumen SPT bulanan, dipakai ulang tiap periode pelaporan.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Skill untuk format surat peringatan, supaya nada dan strukturnya konsisten tiap kasus.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Sales - Direct</span>
        <p class="usecase-scenario">Skill untuk format ringkasan kunjungan showroom mingguan, langsung siap dikirim ke atasan.</p>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
  </div>
</div>
