**📋 Tempel di Codex untuk memasang dan mengatur Swarm It secara otomatis**

```text
Periksa dan pasang https://github.com/eonpaper123/swarm-it untuk semua proyek Codex saya, tambahkan perintah “swarm it” ke file AGENTS.md global saya tanpa menimpa aturan yang ada, lalu pastikan perintah itu berfungsi.
```

<p align="center">
  <img src="../assets/swarm-it.svg" width="100%" alt="Swarm It — satu skuadron lebah piksel lepas landas">
</p>

<p align="center">
  <a href="../README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.es.md">Español</a> · <a href="README.ar.md">العربية</a> · <a href="README.fr.md">Français</a> · <a href="README.bn.md">বাংলা</a> · <a href="README.pt-BR.md">Português</a> · <b>Bahasa Indonesia</b> · <a href="README.ur.md">اردو</a> · <a href="README.ru.md">Русский</a>
</p>

# Tumpukan tugasmu kini punya predator alami. 🐝

**Ketik `swarm it`. Dua kata, dan satu departemen rekayasa perangkat lunak pun lepas landas.**

Satu agen memburu bug. Agen lain menginterogasi deretan tes. Agen ketiga mengulik commit yang *sudah pasti bukan biang keroknya*. Kamu dapat satu jawaban lengkap dengan bukti.

Swarm It adalah [skill Codex](https://learn.chatgpt.com/docs/build-skills) yang mengerahkan sebanyak mungkin [subagen bawaan](https://learn.chatgpt.com/docs/agent-configuration/subagents) sesuai kebutuhan tugas, kapasitas sesi, dan kemampuan komputermu. Sebelum setiap gelombang, Swarm It memeriksa beban CPU dan kondisi memori. Makin banyak agen, makin banyak pula token yang bisa terpakai. Mengetik dua kata tadi cuma bagian gampangnya.

## Coba untuk bug yang cuma muncul hari Jumat

```text
Kadang pelanggan ditagih dua kali saat mencoba membayar lagi. Swarm it.
Hanya baca. Telusuri alurnya di sisi klien, API, dan tes.
Berikan contoh paling sederhana yang bisa memicu bug ini dan bukti untuk setiap kesimpulan.
```

Begini salah satu cara membagi tugas penyelidikan.

| Tugas | Pertanyaan yang perlu dijawab |
| --- | --- |
| 🐝 Klien | Apakah klien mengirim permintaan kedua begitu waktu tunggu habis? |
| 🐝 API | Apakah percobaan ulang memakai ID permintaan yang sama? |
| 🐝 Tes | Bisakah kita mereproduksi kasus pembayaran yang berhasil tetapi responsnya hilang? |
| 👑 Koordinator | Penjelasan mana yang cocok dengan ketiga hasil pemeriksaan? |

Sudah setengah jalan mengerjakan tugas yang bikin pusing? Cukup kirim **`swarm it`** di pesan berikutnya. Cuma mau membetulkan salah ketik? Satu lebah saja cukup.

## Pasang dengan satu perintah

Gunakan sesi Codex lokal yang mendukung subagen, Git, dan versi LTS Node.js yang masih didukung untuk memeriksa beban sistem. Tak perlu menjalankan `npm install`, menambah kunci API, atau menyiapkan Fleet.

**macOS · Linux · Windows PowerShell**

```sh
git clone https://github.com/eonpaper123/swarm-it.git "$HOME/.agents/skills/swarm-it"
```

Buka obrolan baru di Codex dan panggil skill ini dengan namanya.

```text
$swarm-it Periksa apakah perubahan saya berfungsi dengan benar, tinjau aksesibilitasnya, dan cari tes yang kurang.
```

**Mau selalu bisa memakai pintasan dua kata itu?** Tambahkan baris ini ke berkas `AGENTS.md` yang aktif (biasanya `~/.codex/AGENTS.md` untuk semua proyek), lalu buka obrolan baru.

```md
Saat saya memakai "swarm it" sebagai perintah, gunakan skill swarm-it untuk tugas saat ini. Abaikan kutipan, larangan, dan pertanyaan tentang frasa itu.
```

## Kawanan lebah terbang penuh tenaga. Laptopmu masih bisa bernapas.

Agen utama menghitung tugas yang layak dibagikan dan slot yang tersedia. Lalu, [skrip lokal](../scripts/local-budget.cjs) kecil membantunya menentukan berapa banyak tugas yang bisa dimulai. Sebelum memanggil bala bantuan, agen utama mengecek beban sistem lagi. Pengaturan permanen tetap utuh dan tak ada layanan yang berjalan di latar belakang.

| Contoh dengan enam tugas siap dijalankan dan enam slot kosong | Subagen baru | Proses lokal di CPU |
| --- | ---: | ---: |
| 8 CPU logis, 75% kapasitas menganggur, tekanan memori normal | 6 | 4 |
| Komputer yang sama, peringatan tekanan memori | 3 | 0 |
| Tekanan memori kritis | 0 | 0 |

Angka di atas **menggambarkan cara pembagian tugas**. Untuk pekerjaan lokal, skrip berusaha menyisakan 20% dari total kapasitas CPU. Saat muncul peringatan memori, skrip membagi dua target jumlah subagen, membulatkannya ke atas, dan menunda pekerjaan berat. Kalau data pengukuran kurang lengkap, Codex bisa menambah agen secara bertahap. Batas ini bersifat anjuran. Jumlah agen yang benar-benar berjalan bergantung pada sesimu. Menjalankan tugas secara paralel bisa lebih mahal atau memakan waktu lebih lama.

## Intip cara kerjanya

Dari folder hasil kloning, jalankan pemeriksaan yang sama dengan yang dipakai Codex. Kedua argumennya adalah **jumlah tugas baru yang bisa dimulai** dan **jumlah subagen yang sudah aktif**. Skrip hanya melaporkan perkiraan kapasitas yang tersedia.

```sh
node scripts/local-budget.cjs 6 0
node --test tests/local-budget.test.cjs
```

Skrip memakai modul bawaan Node dan hasil pengukuran sistem lokal. Skrip ini tidak mengirim permintaan jaringan. Codex tetap menggunakan izin dan cara penanganan data seperti biasa. Baca [panduan skill](../SKILL.md), periksa [tes](../tests/local-budget.test.cjs), atau kirim pull request dengan kasus yang bikin komputermu berkeringat.

[MIT](../LICENSE) · Proyek komunitas independen yang tidak berafiliasi dengan OpenAI.
