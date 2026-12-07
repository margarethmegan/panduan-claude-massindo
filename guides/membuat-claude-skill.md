---
title: Membuat Claude Skill
stage: 5
version: 0.4 (langkah-langkah ditulis; modul Scheduled Task digabung sebagai lanjutan "Jadwalkan Skill"; bagian Coba ini per departemen)
tanggal: 2026-12-06
---

<p class="guide-hook">Ada tugas yang caranya selalu sama setiap bulan, tapi tetap harus dijelaskan ulang setiap kali: urutan pengecekannya, format laporannya, istilah yang dipakai. Kalau orang yang biasa mengerjakannya sedang cuti, yang lain terpaksa menebak caranya. Skill menyimpan cara kerja itu sebagai instruksi standar yang bisa dipakai siapa saja, dan bahkan bisa dijadwalkan supaya berjalan sendiri.</p>

## Apa itu Claude Skill

**Skill** adalah instruksi standar yang disimpan untuk satu tugas yang caranya selalu sama, misalnya format laporan tertentu atau urutan pengecekan. Sekali dibuat, Claude mengikuti langkah yang sama setiap kali Skill itu dipakai, tanpa perlu dijelaskan ulang.

<div class="flow-grid">
  <div class="flow-step">
    <span class="flow-num">01</span>
    <strong>Buat</strong>
    <span class="flow-desc">Ubah cara kerja yang sudah berhasil di chat menjadi Skill.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step">
    <span class="flow-num">02</span>
    <strong>Uji dan perbaiki</strong>
    <span class="flow-desc">Coba di minimal 3 kasus, perbaiki sampai hasilnya konsisten.</span>
  </div>
  <span class="flow-arrow flow-arrow-h" aria-hidden="true">→</span>
  <span class="flow-arrow flow-arrow-v" aria-hidden="true">↓</span>
  <div class="flow-step">
    <span class="flow-num">03</span>
    <strong>Jadwalkan (opsional)</strong>
    <span class="flow-desc">Kalau tugasnya rutin, atur supaya berjalan otomatis.</span>
  </div>
</div>

<div class="theory-box">
  <span class="theory-icon">i</span>
  <div>
    <span class="theory-label">Beda Skill dan Project</span>
    <p>Project (Tahap 3) menyimpan konteks umum untuk satu area kerja: gaya bahasa, file acuan, dan seterusnya. Skill lebih sempit: satu resep langkah demi langkah untuk satu tugas spesifik, supaya hasilnya sama siapa pun yang memakainya. Skill juga bisa dipakai di chat mana saja, tidak terikat satu Project.</p>
  </div>
</div>

## Contoh: Skill untuk ringkasan retur mingguan

<div class="chat-mockup">
  <span class="chat-label">Isi Skill</span>
  Setiap diminta "ringkasan retur mingguan": kelompokkan data retur per toko, hitung total unit dan alasan retur terbanyak, lalu tampilkan sebagai tabel singkat.
  <br><br>
  <span class="chat-label">Cara memakainya</span>
  Ringkasan retur mingguan dari data retur toko fiktif "Kasur Makmur" dan "Sumber Rejeki" (terlampir).
</div>

Claude langsung mengikuti urutan yang sama setiap kali diminta, tanpa perlu dijelaskan ulang cara menyusunnya.

<div class="dept-ideas">
  <span class="dept-ideas-label">Ide lain sesuai departemen</span>
  <p class="dept-ideas-sub">Pilih departemen untuk melihat contoh pemakaian yang lebih dekat dengan pekerjaan sehari-hari.</p>
  <ul class="tryout-depts">
    <li><b>AR &amp; AP</b> Cek harga faktur terhadap daftar harga dan program diskon.</li>
    <li><b>Corporate Finance</b> Rekap royalti atau poin dengan aturan yang sama tiap periode.</li>
    <li><b>Accounting</b> Rekonsiliasi: cocokkan transaksi, pisahkan yang belum cocok beserta alasannya.</li>
    <li><b>Tax</b> Cek selisih faktur penjualan vs faktur pajak.</li>
    <li><b>Internal Audit</b> Ubah data mentah temuan jadi laporan ringkas dan laporan detail.</li>
    <li><b>Purchasing</b> Ubah penawaran supplier apa pun ke tabel standar.</li>
    <li><b>HR</b> Rapikan notulen atau surat sesuai format perusahaan.</li>
    <li><b>Sales</b> Hitung insentif toko atau komisi sesuai tingkat target.</li>
    <li><b>Marketing / Kreatif</b> Cek draf konten terhadap panduan brand.</li>
    <li><b>R&amp;D</b> Susun lembar spesifikasi produk dengan format standar.</li>
    <li><b>PPIC &amp; Bahan Baku</b> Buat laporan harian stok kritis dari ekspor data.</li>
    <li><b>Quality Control</b> Buat laporan inspeksi dan cacat dengan kategori yang sama.</li>
    <li><b>Delivery &amp; ACS</b> Klasifikasikan komplain dan siapkan draf balasan.</li>
    <li><b>IT</b> Ubah catatan gangguan jadi tiket dan solusi terdokumentasi.</li>
  </ul>
</div>

## Langkah-langkah

Cara paling mudah: kerjakan tugasnya dulu di chat biasa sampai hasilnya pas, lalu minta Claude menjadikannya Skill.

1. Di chat yang hasilnya sudah sesuai, ketik: "Jadikan cara kerja tadi sebuah Skill. Tanyakan aturan yang belum jelas." Template atau contoh hasil yang bagus boleh ikut dilampirkan.
2. Jawab pertanyaan Claude soal aturan dan pengecualian. Claude lalu menyusun Skill-nya.
3. Simpan Skill yang sudah jadi dengan tombol yang muncul di jawaban Claude. Skill itu akan tercantum di menu **Customize → Plugins** (dulu bernama Skills).
4. Uji di chat baru: minta tugasnya seperti biasa, misalnya "ringkasan retur mingguan dari file ini". Claude otomatis memakai Skill yang cocok. Kalau tidak terpakai, sebut nama Skill-nya di prompt.
5. Coba di minimal 3 kasus. Kalau ada yang meleset, minta Claude memperbaiki Skill-nya: "Perbarui Skill ini: kalau alasan retur kosong, tulis 'tidak disebut'."
6. Kalau sudah stabil, Skill bisa dibagikan ke rekan lewat menu titik tiga pada Skill, lalu **Share**.

**Cara lain:** Skill juga bisa di-upload sebagai file ZIP lewat menu **Customize → Plugins** (dulu Skills), lalu pilih opsi untuk upload skill. Cara ini biasanya dipakai kalau Skill-nya dibuat orang lain atau sudah disiapkan tim. Pembuatan dan pemakaian Skill butuh fitur *Create and edit files* yang aktif; di akun Team biasanya sudah aktif dari admin.

## Langkah berikutnya: jadwalkan Skill

Kalau Skill dipakai untuk tugas yang waktunya tetap, misalnya rekap setiap Senin pagi, Skill itu bisa dijadikan **Scheduled Task**: tugas yang berjalan otomatis sesuai jadwal, tanpa perlu diketik ulang.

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

<div class="chat-mockup">
  <span class="chat-label">Instruksi tugas terjadwal</span>
  Setiap Senin jam 7 pagi, jalankan Skill "ringkasan retur mingguan" untuk data retur minggu lalu di folder Google Drive "Retur 2026". Tampilkan hasilnya sebagai tabel singkat.
</div>

1. Klik **Scheduled** (Terjadwal) di sidebar kiri aplikasi Claude.
2. Klik **New task**, lalu **Create with Claude**.
3. Jelaskan tugasnya dan jadwalnya, lalu jawab pertanyaan pilihan ganda dari Claude.
4. Periksa nama, jadwal, dan instruksinya, lalu klik **Schedule**.

Contoh di atas membaca Google Drive, jadi perlu konektor (lihat [Memakai Konektor](guide.html?g=memakai-konektor)). Jadwal bisa diatur per jam, harian, mingguan, hanya hari kerja, atau dijalankan manual. Tugas berjalan di cloud, jadi tetap jalan walau laptop tertutup. Pengecualiannya: kalau tugas memakai folder di laptop, laptop harus menyala dan aplikasi Claude Desktop terbuka. Cara lain: pilih **Set up manually** di langkah 2 untuk mengisi nama, instruksi, dan jadwal sendiri tanpa tanya-jawab. Di tampilan Claude terbaru, tugas dan jadwalnya juga cukup dijelaskan langsung di chat.

## Kesalahan Umum

<div class="mistake-grid">
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Membuat Skill untuk tugas yang caranya masih sering berubah. Skill cocok untuk cara kerja yang sudah stabil.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Langsung menjadwalkan Skill yang belum diuji, jadi kesalahannya baru ketahuan setelah berulang kali terkirim.</p>
  </div>
  <div class="mistake-card">
    <span class="mistake-x">×</span>
    <p>Tidak pernah memeriksa hasil tugas terjadwal karena merasa sudah berjalan otomatis.</p>
  </div>
</div>

## Bacaan Resmi

- [Gunakan keterampilan di Claude](https://support.claude.com/id/articles/12512180-gunakan-keterampilan-di-claude) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Cara membuat keterampilan khusus](https://support.claude.com/id/articles/12512198-how-to-create-custom-skills) — *artikel Claude Help Center (Bahasa Indonesia)*
- [Jadwalkan tugas berulang di Claude Cowork](https://support.claude.com/id/articles/13854387-jadwalkan-tugas-berulang-di-claude-cowork) — *artikel Claude Help Center (Bahasa Indonesia)*

<div class="tryout">
  <span class="tryout-heading">Coba ini</span>
  <div class="tryout-start">
    <span class="tryout-label">Mulai dari sini</span>
    <p>Setelah satu tugas berhasil dikerjakan di chat, ketik kalimat di bawah, lalu uji Skill-nya di 3 kasus.</p>
    <p class="tryout-prompt">Jadikan cara kerja tadi sebuah Skill. Tanyakan aturan yang belum jelas.</p>
  </div>
</div>
