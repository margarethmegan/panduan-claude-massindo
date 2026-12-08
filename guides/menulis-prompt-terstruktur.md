---
title: Menulis Prompt Terstruktur
stage: 1
version: 0.8 (ilustrasi pembuka; bagian Bonus didesain ulang dengan contoh prompt terpisah; bagian baru soal iterasi: jangan berhenti di jawaban pertama)
tanggal: 2026-12-07
inti-untuk: Menulis permintaan yang jelas ke Claude
inti-hasil: Jawaban yang langsung bisa dipakai, tanpa bolak-balik
inti-butuh: Tidak ada, cukup chat biasa
---

<p class="guide-hook">Pernah mencoba Claude, membaca hasilnya, lalu merasa "ternyata tidak sepintar itu"? Sering kali masalahnya ada di permintaannya, bukan di Claude. Bayangkan Claude sebagai anak buah baru yang pintar, tapi belum tahu apa-apa soal pekerjaan di sini: dia perlu diberi tahu situasinya, apa yang diminta, dan hasilnya mau seperti apa.</p>

<figure class="guide-figure guide-figure--illustration">
  <img src="assets/img/prompt/permintaan-kurang-jelas.webp" alt="Ilustrasi: atasan berkata 'Tolong cek uang muka.' Claude bingung: file yang mana, periode kapan, cek jumlah atau cari selisih, tabel atau ringkasan?" loading="lazy">
  <figcaption class="guide-figure-caption">Permintaan yang terlalu singkat membuat Claude harus menebak banyak hal sekaligus.</figcaption>
</figure>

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

Warna di atas hanya penanda bagian. Tidak perlu menulis kata "konteks" atau "format" secara harfiah, cukup isi kalimatnya. Satu atau dua kalimat per bagian sudah cukup.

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

## Bonus: tiga trik supaya hasilnya lebih tajam

<div class="bonus-panel">
  <div class="bonus-head">
    <span class="bonus-badge">★ Bonus</span>
    <p>Resep inti sudah cukup untuk sebagian besar tugas. Kalau ingin hasil yang lebih tepat, tambahkan salah satu trik ini.</p>
  </div>
  <div class="bonus-grid">
    <div class="bonus-card">
      <span class="bonus-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/></svg></span>
      <strong>Beri peran</strong>
      <p>Tentukan peran Claude. Istilah dan nada jawabannya ikut menyesuaikan.</p>
      <div class="bonus-example"><span class="bonus-example-label">Tambahkan</span>"Kamu staf admin penjualan yang teliti."</div>
    </div>
    <div class="bonus-card">
      <span class="bonus-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg></span>
      <strong>Beri contoh hasil</strong>
      <p>Upload file contoh, atau tulis contohnya langsung. Claude meniru gaya dan strukturnya.</p>
      <div class="bonus-example"><span class="bonus-example-label">Tambahkan</span>"Ikuti format laporan terlampir."</div>
    </div>
    <div class="bonus-card">
      <span class="bonus-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z"/><path d="M9 12h6"/></svg></span>
      <strong>Beri batasan tegas</strong>
      <p>Batasi sumber jawabannya, supaya Claude lebih jarang mengarang.</p>
      <div class="bonus-example"><span class="bonus-example-label">Tambahkan</span>"Jawab hanya dari file ini. Kalau ada yang kurang jelas, tanya dulu."</div>
    </div>
  </div>
</div>

## Jangan berhenti di jawaban pertama

Jawaban pertama Claude adalah draf, bukan hasil akhir. Kalau ada yang kurang pas, jangan menyerah dan jangan mulai dari nol. Balas di chat yang sama: bilang bagian mana yang kurang, dan bagaimana seharusnya. Claude akan memperbaikinya.

<div class="iterate-loop">
  <div class="iterate-step"><span class="iterate-num">1</span><strong>Kirim prompt</strong><span>Pakai resep inti.</span></div>
  <span class="iterate-arrow" aria-hidden="true">→</span>
  <div class="iterate-step"><span class="iterate-num">2</span><strong>Baca hasilnya</strong><span>Mana yang sudah pas, mana yang belum?</span></div>
  <span class="iterate-arrow" aria-hidden="true">→</span>
  <div class="iterate-step iterate-step--key"><span class="iterate-num">3</span><strong>Bilang yang kurang</strong><span>Plus cara memperbaikinya.</span></div>
  <div class="iterate-back" aria-hidden="true">↺ ulangi langkah 2 dan 3 sampai hasilnya pas</div>
</div>

<div class="chat-thread">
  <div class="bubble bubble--user"><span class="bubble-who">Prompt</span>Toko fiktif "Kasur Sejahtera" komplain pesanannya telat 3 hari. Buatkan email balasan yang sopan.</div>
  <div class="bubble bubble--claude"><span class="bubble-who">Claude</span><em>Menulis email 4 paragraf yang sangat formal.</em></div>
  <div class="bubble bubble--user bubble--fix"><span class="bubble-who">Perbaikan</span>Terlalu panjang dan kaku. Ringkas jadi 3 kalimat, nadanya lebih ramah, dan sebutkan barangnya sampai hari Kamis.</div>
  <div class="bubble bubble--claude"><span class="bubble-who">Claude</span><em>Menulis ulang: singkat, ramah, dengan hari tiba yang jelas.</em></div>
</div>

Contoh kalimat perbaikan yang bisa langsung dipakai:

<div class="feedback-chips">
  <span>"Terlalu panjang, ringkas jadi 5 poin."</span>
  <span>"Nadanya terlalu kaku, buat lebih santai."</span>
  <span>"Angka di baris 3 salah, seharusnya 120."</span>
  <span>"Bagus, tambahkan satu kolom: tanggal."</span>
  <span>"Pakai bahasa yang lebih sederhana."</span>
  <span>"Bagian kedua belum menjawab pertanyaan saya."</span>
</div>

Hindari balasan seperti "kurang bagus" saja, karena Claude akan menebak lagi.

<div class="tip-box">
  <span class="tip-icon">✓</span>
  <div>
    <span class="tip-label">Tips: kapan edit pesan, kapan buka chat baru</span>
    <p><strong>Prompt awalnya kurang lengkap?</strong> Arahkan kursor ke pesan tadi, klik ikon pensil (Edit), lengkapi, lalu kirim. <strong>Hasilnya hanya perlu disesuaikan?</strong> Cukup balas dengan kalimat perbaikan seperti di atas.</p>
    <p><strong>Ganti topik, ganti chat.</strong> Chat yang sangat panjang lebih cepat menghabiskan batas pemakaian. Untuk tugas yang tidak berhubungan, buka chat baru.</p>
  </div>
</div>

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung ke tujuan, lupa konteks, jadi Claude menebak.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Menyerah setelah jawaban pertama, atau membuka chat baru dari nol. Satu kalimat perbaikan di chat yang sama biasanya sudah cukup.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Lupa menyebut format, jadi hasilnya muncul dalam bentuk yang salah.</p>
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
    <div class="prompt-item"><strong>Ringkas teks panjang</strong><p class="tryout-prompt">Ini [dokumen] yang harus saya laporkan ke atasan: [tempel]. Ringkas jadi poin singkat: isi utama, risiko, dan yang perlu diputuskan.</p></div>
    <div class="prompt-item"><strong>Ubah nada tulisan</strong><p class="tryout-prompt">Ini draf saya untuk [penerima]: [tempel]. Buat lebih formal dan singkat tanpa mengubah maksud.</p></div>
    <div class="prompt-item"><strong>Susun prioritas kerja</strong><p class="tryout-prompt">Ini daftar tugas saya minggu ini beserta tenggatnya: [tempel]. Urutkan berdasarkan mendesak dan penting, dalam tabel.</p></div>
    <div class="prompt-item"><strong>Siapkan rapat</strong><p class="tryout-prompt">Besok saya rapat dengan [siapa] soal [topik], tujuannya [...]. Buatkan agenda 30 menit dan 5 pertanyaan yang perlu saya ajukan.</p></div>
  </div>
</div>
