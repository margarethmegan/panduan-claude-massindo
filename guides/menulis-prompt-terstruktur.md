---
title: Menulis Prompt Terstruktur
stage: 1
version: 0.7 (hook pembuka; disusun ulang jadi resep inti Konteks-Tujuan-Format + bonus Peran, contoh hasil, batasan tegas; langkah-langkah dihapus; kartu departemen berisi contoh prompt)
tanggal: 2026-12-05
---

<p class="guide-hook">Pernah mencoba Claude, membaca hasilnya, lalu merasa "ternyata tidak sepintar itu"? Sering kali masalahnya ada di permintaannya, bukan di Claude. Bayangkan Claude sebagai anak buah baru yang pintar, tapi belum tahu apa-apa soal pekerjaan di sini: dia perlu diberi tahu situasinya, apa yang diminta, dan hasilnya mau seperti apa.</p>

## Resep inti: Konteks, Tujuan, Format

**Prompt** adalah pesan yang diketik ke Claude. Prompt yang jelas berisi 3 bagian ini:

<div class="flow-grid">
  <div class="flow-step flow-step--yellow">
    <span class="flow-num">01</span>
    <strong>Konteks</strong>
    <span class="flow-desc">Situasinya apa? Contoh: "Ini data penjualan Oktober toko fiktif Kasur Makmur."</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--green">
    <span class="flow-num">02</span>
    <strong>Tujuan</strong>
    <span class="flow-desc">Maunya apa? Contoh: "Tunjukkan 3 produk paling laku."</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step flow-step--pink">
    <span class="flow-num">03</span>
    <strong>Format</strong>
    <span class="flow-desc">Hasilnya seperti apa? Contoh: "Buat tabel singkat, maksimal 5 baris."</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Kenapa ini berpengaruh</span>
    <p>Claude hanya mengetahui apa yang ada di percakapan. Dia tidak bisa menebak konteks yang belum disampaikan, atau membaca file yang belum diberikan. Makin lengkap 3 bagian di atas, makin kecil kemungkinan dia harus menebak.</p>
  </div>
</div>

## Prompt kurang jelas vs lebih jelas

<div class="chat-mockup">
  <span class="chat-label">Kurang jelas</span>
  "Buatkan email ke toko soal pesanan telat."
  <br><br>
  <span class="chat-label">Lebih jelas</span>
  <span class="hl-yellow">Toko fiktif "Kasur Sejahtera" komplain: pesanan kasur queen minggu lalu telat 3 hari karena ekspedisi. Barang sampai 2 hari lagi.</span>
  <span class="hl-green">Buatkan balasan yang meminta maaf dan menjelaskan alasannya.</span>
  <span class="hl-pink">Tulis sebagai email yang sopan, maksimal 120 kata.</span>
</div>

<div class="chat-mockup">
  <span class="chat-label">Kurang jelas</span>
  "Analisa data ini."
  <br><br>
  <span class="chat-label">Lebih jelas</span>
  <span class="hl-yellow">Terlampir data penjualan bulan lalu toko fiktif "Kasur Makmur" (data contoh).</span>
  <span class="hl-green">Tunjukkan 3 produk paling laku dan 3 paling lambat.</span>
  <span class="hl-pink">Buat tabel singkat: Produk | Unit Terjual | Keterangan.</span>
</div>

Warna di atas hanya penanda bagian. Tidak perlu menulis kata "konteks" atau "format" secara harfiah, cukup isi kalimatnya. Hasilnya belum pas? Balas singkat saja ("lebih singkat", "lebih formal"), tidak perlu mengulang dari awal.

<div class="compare-grid">
  <div class="compare-card compare-card--before">
    <span class="compare-label">Tanpa resep inti</span>
    <ul class="compare-list">
      <li><span class="compare-x">×</span> Claude menebak-nebak konteksnya</li>
      <li><span class="compare-x">×</span> Hasilnya sering meleset</li>
      <li><span class="compare-x">×</span> Bolak-balik revisi, jadi lebih lama</li>
    </ul>
  </div>
  <div class="compare-card compare-card--after">
    <span class="compare-label">Dengan resep inti</span>
    <ul class="compare-list">
      <li><span class="compare-check">✓</span> Claude langsung memahami maksudnya</li>
      <li><span class="compare-check">✓</span> Hasilnya lebih sesuai sejak awal</li>
      <li><span class="compare-check">✓</span> Tinggal diperiksa, bukan diulang dari nol</li>
    </ul>
  </div>
</div>
<p class="compare-caption">Satu menit menyusun prompt, menghemat banyak waktu di akhir.</p>

## Bonus: supaya hasilnya lebih bagus lagi

Resep inti sudah cukup untuk sebagian besar tugas. Tiga tambahan ini membuat hasilnya lebih tajam:

<div class="concept-grid">
  <div class="concept-card concept-card--neutral">
    <strong>Peran</strong>
    <span class="desc">Tentukan Claude jadi siapa, misalnya "Kamu staf admin penjualan yang teliti." Istilah dan nada jawabannya ikut menyesuaikan.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Beri contoh hasil yang diinginkan</strong>
    <span class="desc">Unggah file contoh, atau tulis contohnya langsung di prompt. Claude meniru gaya dan strukturnya, bukan menebak.</span>
  </div>
  <div class="concept-card concept-card--neutral">
    <strong>Tetapkan batasan yang tegas</strong>
    <span class="desc">"Jawab hanya dari file yang saya berikan. Kalau ada data yang kurang atau tidak jelas, tanyakan dulu." Claude jadi lebih jarang mengarang.</span>
  </div>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung ke tujuan, lupa konteks — Claude jadi menebak.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menerima jawaban pertama begitu saja, padahal satu kalimat perbaikan bisa jauh lebih baik.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa menyebut format — hasilnya jadi bentuk yang salah.</p>
  </div>
</div>

## Bacaan Resmi

[Prompt saya tidak memberikan jawaban yang membantu](https://support.claude.com/id/articles/7996857-prompt-saya-tidak-memberikan-jawaban-yang-membantu) — artikel Claude Help Center (Bahasa Indonesia).

<div class="usecase-section">
  <span class="usecase-heading">Contoh penggunaan per departemen</span>
  <div class="usecase-grid">
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">HR</span>
        <p class="usecase-scenario">Pengumuman cuti bersama untuk semua karyawan.</p>
        <span class="usecase-prompt-text">"<span class="hl-yellow">Kantor libur cuti bersama 24–26 Desember, layanan pelanggan tetap buka lewat WhatsApp.</span> <span class="hl-green">Buatkan pengumuman untuk semua karyawan dengan nada ramah tapi jelas.</span> <span class="hl-pink">Maksimal 100 kata, dibagi tiga paragraf pendek.</span>"</span>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Purchasing</span>
        <p class="usecase-scenario">Membandingkan dua penawaran supplier busa.</p>
        <span class="usecase-prompt-text">"<span class="hl-yellow">Terlampir dua penawaran busa dari supplier fiktif PT Busa Jaya dan CV Empuk Abadi.</span> <span class="hl-green">Bandingkan harga, termin pembayaran, dan waktu kirim, lalu sarankan mana yang lebih menguntungkan.</span> <span class="hl-pink">Buat tabel, ditutup satu kalimat rekomendasi.</span>"</span>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Marketing / Kreatif</span>
        <p class="usecase-scenario">Mencari judul promo akhir tahun.</p>
        <span class="usecase-prompt-text">"<span class="hl-yellow">Promo akhir tahun di showroom fiktif Kasur Nyaman: diskon 20% kasur queen, target pasangan muda.</span> <span class="hl-green">Usulkan judul promo yang singkat dan mudah diingat.</span> <span class="hl-pink">Beri 5 pilihan, masing-masing maksimal 6 kata, plus satu alasan singkat.</span>"</span>
        <span class="role-tag role-tag--brainstorming">Teman brainstorming</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Internal Audit</span>
        <p class="usecase-scenario">Meringkas catatan temuan untuk atasan.</p>
        <span class="usecase-prompt-text">"<span class="hl-yellow">Ini catatan temuan audit stok gudang cabang fiktif Bandung bulan Oktober.</span> <span class="hl-green">Ringkas temuan utama dan risikonya untuk atasan.</span> <span class="hl-pink">Buat tabel Temuan | Risiko | Saran Tindak Lanjut, maksimal 5 baris.</span>"</span>
        <span class="role-tag role-tag--analis">Analis cepat</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Tax</span>
        <p class="usecase-scenario">Memastikan aturan pajak terbaru sebelum menulis panduan internal.</p>
        <span class="usecase-prompt-text">"<span class="hl-yellow">Tim Tax sedang menyusun panduan internal soal PPN penjualan kasur ke toko.</span> <span class="hl-green">Cari aturan tarif PPN yang berlaku tahun ini dari situs resmi pemerintah.</span> <span class="hl-pink">Ringkas dalam 3 poin, cantumkan tautan sumber di setiap poin.</span>"</span>
        <span class="role-tag role-tag--riset">Asisten riset</span>
      </div>
    </div>
    <div class="usecase-card">
      <div class="usecase-body">
        <span class="usecase-dept">Operasional / PPIC</span>
        <p class="usecase-scenario">Instruksi kerja singkat untuk ditempel di area produksi.</p>
        <span class="usecase-prompt-text">"<span class="hl-yellow">Operator lini jahit cover kasur sering salah urutan saat ganti ukuran produk. Urutan yang benar ada di catatan SOP terlampir (data contoh).</span> <span class="hl-green">Buatkan instruksi kerja singkat untuk proses ganti ukuran.</span> <span class="hl-pink">Maksimal 6 langkah bernomor, kalimat pendek, muat di satu halaman A4.</span>"</span>
        <span class="role-tag role-tag--penulis">Penulis draf pertama</span>
      </div>
    </div>
  </div>
</div>
