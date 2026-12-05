---
title: Menggunakan Claude sebagai Konsultan
stage: 2
version: 0.2 (hook pembuka, tag peran di kartu departemen)
tanggal: 2026-12-05
---

<p class="guide-hook">Rencana yang disusun sendiri biasanya terasa sudah matang, sampai atasan menemukan celahnya di tengah rapat. Rekan kerja pun kadang sungkan memberi kritik yang jujur. Claude bisa diminta menjadi peninjau luar yang tugasnya justru mencari kelemahan, sebelum rencana itu dipresentasikan.</p>

## Apa bedanya dari sekadar bertanya

Selama ini Claude biasanya dipakai untuk menjawab pertanyaan atau mengerjakan sesuatu sesuai arahan. Ada cara pakai lain: memintanya meninjau rencana atau dokumen kerja **sebagai pihak luar**, yang tugasnya mencari kelemahan, bukan ikut membenarkan.

<div class="concept-grid">
  <div class="concept-card concept-card--blue">
    <span class="concept-num">TANYA JAWAB BIASA</span>
    <strong>Minta jawaban</strong>
    <span class="desc">Claude menjawab sesuai arah yang sudah diambil, dan cenderung sependapat kalau tidak diminta lain.</span>
  </div>
  <div class="concept-card concept-card--green">
    <span class="concept-num">MODE KONSULTAN</span>
    <strong>Minta pendapat jujur</strong>
    <span class="desc">Claude diberi peran sebagai peninjau independen, diminta mencari risiko dan asumsi yang lemah.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa perlu diminta tegas</span>
    <p>Tanpa diberi peran yang jelas, Claude cenderung mengikuti arah yang sudah dibawa dalam prompt. Supaya benar-benar kritis, perannya perlu dinyatakan eksplisit — misalnya "anggap kamu konsultan independen" — bukan diasumsikan dengan sendirinya.</p>
  </div>
</div>

## Contoh

<div class="chat-mockup">
  <span class="chat-label">Prompt</span>
  <span class="hl-blue">Ini draf rencana kerja tim fiktif untuk mempercepat proses klaim garansi (terlampir, nama dan angka rekaan).</span>
  <span class="hl-yellow">Anggap kamu konsultan independen yang diminta meninjau rencana ini, bukan anggota tim yang menyusunnya.</span>
  <span class="hl-green">Cari tiga risiko atau asumsi paling lemah di rencana ini, dan jelaskan kenapa masing-masing berisiko.</span>
</div>

## Langkah-langkah

1. Siapkan dokumen atau rencana yang mau ditinjau. Ganti data rahasia dengan data contoh dulu, sesuai aturan data internal Massindo. [Tangkapan layar: tombol unggah file di kotak chat]
2. Tulis prompt seperti contoh di atas: lampirkan dokumennya, beri Claude peran peninjau independen, lalu minta ia mencari kelemahan atau risiko tertentu. [Tangkapan layar: file terunggah dan prompt sedang diketik]
3. Baca tanggapannya. Kalau terasa masih terlalu menyetujui, minta lebih tegas: "jangan basa-basi, anggap rencana ini belum tentu disetujui." [Tangkapan layar: jawaban Claude berisi daftar risiko/kelemahan]
4. Tanggapi tiap poin satu per satu — setuju, bantah, atau minta penjelasan lebih lanjut, sama seperti berdiskusi dengan orang lain. [Tangkapan layar: percakapan lanjutan membahas satu poin risiko]
5. Keputusan akhir tetap diambil sendiri. Pendapat Claude adalah bahan pertimbangan tambahan, bukan pengganti persetujuan atasan atau proses yang berlaku. [Tangkapan layar: catatan keputusan akhir]

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Hanya bertanya "bagaimana menurutmu?" tanpa memberi peran — jawabannya cenderung terlalu menyetujui.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menerima kritiknya begitu saja sebagai keputusan final, padahal itu baru satu sudut pandang tambahan.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Melampirkan dokumen berisi data rahasia asli, padahal seharusnya pakai data contoh dulu.</p>
  </div>
</div>

## Bacaan Resmi

[Memahami fitur personalisasi Claude](https://support.claude.com/id/articles/10185728-memahami-fitur-personalisasi-claude) — artikel Claude Help Center (Bahasa Indonesia), bagian tentang menentukan peran atau perspektif yang diadopsi Claude.

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Business Process</span>
        <p class="usecase-scenario">Sebelum mengusulkan proses baru ke pimpinan, minta Claude mencari celah di alurnya sebagai peninjau luar.</p>
        <span class="role-tag role-tag--brainstorming">Teman brainstorming</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Quality Control</span>
        <p class="usecase-scenario">Minta Claude menilai draf SOP inspeksi secara kritis, bukan hanya merapikan bahasanya.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Sales - Direct</span>
        <p class="usecase-scenario">Sebelum presentasi ke pimpinan, minta Claude memeriksa rencana promosi showroom dan menunjukkan asumsi yang lemah.</p>
        <span class="role-tag role-tag--brainstorming">Teman brainstorming</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">R&D</span>
        <p class="usecase-scenario">Minta Claude mempertanyakan rencana pengembangan produk baru dari sisi biaya dan risiko produksi.</p>
        <span class="role-tag role-tag--brainstorming">Teman brainstorming</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Sebelum negosiasi dengan supplier, minta Claude menilai draf kontrak dan menandai klausul yang berisiko.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Finance MI</span>
        <p class="usecase-scenario">Minta Claude meninjau asumsi di balik proyeksi arus kas sebelum dibawa ke rapat direksi.</p>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
  </div>
</div>
