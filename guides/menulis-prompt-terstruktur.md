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
    <span class="desc">Upload file contoh, atau tulis contohnya langsung di prompt. Claude meniru gaya dan strukturnya, bukan menebak.</span>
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

- [Prompt saya tidak memberikan jawaban yang membantu](https://support.claude.com/id/articles/7996857-prompt-saya-tidak-memberikan-jawaban-yang-membantu) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Balas satu email atau WhatsApp kerja dengan resep Konteks, Tujuan, Format. Ganti bagian dalam [kurung] dengan isi sebenarnya.</p>
  </div>
  <div class="prompt-list">
    <div class="prompt-item"><strong>Balas email atau WhatsApp kerja</strong><p class="tryout-prompt">Ini pesan dari [siapa] soal [apa]: [tempel pesan]. Buatkan balasan yang [menyetujui/menolak/minta data]. Sopan, maksimal 80 kata.</p></div>
    <div class="prompt-item"><strong>Rapikan catatan rapat</strong><p class="tryout-prompt">Ini catatan kasar rapat [topik]: [tempel]. Susun notulen. Format: keputusan, tindak lanjut (PIC, tenggat), hal yang belum diputuskan.</p></div>
    <div class="prompt-item"><strong>Jelaskan istilah</strong><p class="tryout-prompt">Saya bekerja di bagian [X] dan belum paham [istilah]. Jelaskan dengan bahasa sehari-hari, beri 1 contoh.</p></div>
    <div class="prompt-item"><strong>Ringkas teks panjang</strong><p class="tryout-prompt">Ini [dokumen] yang harus saya laporkan ke atasan: [tempel]. Ringkas jadi 5 poin: isi utama, risiko, dan yang perlu diputuskan.</p></div>
    <div class="prompt-item"><strong>Ubah nada tulisan</strong><p class="tryout-prompt">Ini draf saya untuk [penerima]: [tempel]. Buat lebih formal dan singkat tanpa mengubah maksud.</p></div>
    <div class="prompt-item"><strong>Susun prioritas kerja</strong><p class="tryout-prompt">Ini daftar tugas saya minggu ini beserta tenggatnya: [tempel]. Urutkan berdasarkan mendesak dan penting, dalam tabel.</p></div>
    <div class="prompt-item"><strong>Siapkan rapat</strong><p class="tryout-prompt">Besok saya rapat dengan [siapa] soal [topik], tujuannya [...]. Buatkan agenda 30 menit dan 5 pertanyaan yang perlu saya ajukan.</p></div>
  </div>
</div>
