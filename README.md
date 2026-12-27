<h1 align="center">Adaptive Glass · V6.3.1</h1>

<p align="center">
  Tema Liquid Glass untuk Spotify Desktop di Windows dengan animasi fluida organik, cahaya kaca dinamis, dan warna adaptif yang mengalir dari sampul lagu.
</p>

<p align="center">
  <a href="#pasang-dengan-agen-ai"><strong>Pasang dengan agen AI</strong></a> ·
  <a href="#cara-pasang">Pasang manual</a> ·
  <a href="#yang-baru-di-v631">Yang baru di V6.3.1</a> ·
  <a href="#mode-lirik">Lihat mode lirik</a> ·
  <a href="#bantuan">Bantuan</a> ·
  <a href="#kembali-ke-spotify-bawaan">Hapus tema</a>
</p>

![Halaman artis NewJeans dengan panel antrean transparan, pemutar mengambang, dan tombol jendela merah, kuning, hijau](docs/artist.jpg)

> [!IMPORTANT]
> V6.3.1 hanya mendukung **Spotify dari Microsoft Store** dengan versi paket **`1.314.3042.0`** (versi desktop `1.3.14.3042`). Cek dulu lewat langkah pertama di bawah. Kamu tidak perlu memasang Spicetify.

## Yang baru di V6.3.1

- **Liquid Glass Fluid Morph & Home anti-jitter**: Buka-tutup Library memakai fisika *coupled spring-damper* kaca cair — sisi tengah meluncur dan menggembung lembut lalu surut tenang saat dibuka, dan tersedot cekung saat ditutup, dengan pembalikan arah mulus di tengah gerak; panel Home di tengah tetap stabil tanpa goyang (*jitter*) saat kolom kartu menyesuaikan ulang.
- **Hover Liquid Frosted Glass yang lebih cair**: Saat kursor diarahkan ke baris Library, antrean Queue, pintasan & kartu Home, baris tracklist, chip, atau menu, muncul lensa kaca cair yang lebih blur dan jenuh dari latar belakang (`blur(30px)`) lengkap dengan kilau *caustic* melingkar yang meluncur mengikuti kursor serta tepi Fresnel atas-putih/bawah-aqua — tampil hanya saat `:hover` sehingga tampilan diam tetap 100% sama.
- **Mikro-animasi cahaya kaca**: Cahaya tepi Fresnel tumbuh lembut dari puncak lengkungan lalu menyapu ke atas-bawah menyatu sempurna dengan rim diam (tanpa kedip), ditemani *hover spotlight micro-glide* yang meluncur halus mengikuti kursor serta sapuan rim pada mode Library lebar.
- **Liquid Origin Ripple saat ganti lagu**: Warna sampul album baru memancar keluar secara radial organik dari posisi sampul lagu di kiri-bawah dock, diikuti cincin refraksi kaca tipis, sapuan kilau rim beruntun antar panel, dan *droplet morph* pada sampul mini.
- **Lyrics + Queue langsung pas & bebas kilatan gelap**: Saat panel Queue/antrean terbuka, tampilan Lyrics langsung pas di samping Queue sejak frame pertama, latar belakang kaca blur tetap aktif di semua mode (Queue, Expand, Fullscreen), dan transisi kembali dari Lyrics ke Home kini bebas efek layar kaca menumpuk gelap.
- **Lebih ringan & kursor tetap responsif**: Latar belakang blur di-*pre-render* ke canvas GPU hemat memori, buffer animasi tetap tanpa realokasi VRAM saat buka-tutup cepat, *backdrop-filter* hover otomatis nonaktif saat transisi aktif, dan lapisan View Transition tidak memblokir kursor maupun hover.

## Pasang dengan agen AI

Klik ikon salin di kanan atas kotak ini, lalu tempel ke agen AI yang bisa menjalankan perintah di PC Windows kamu. Kalau AI kamu hanya bisa mengobrol, gunakan [panduan manual](#cara-pasang) sambil mengikuti arahannya.

```text
Tolong pasang Adaptive Glass V6.3.1 untuk Spotify di PC Windows saya.
Gunakan repo https://github.com/pikri-beep/spotify-adaptive-glass
Jelaskan hasilnya dalam bahasa Indonesia yang mudah dipahami.

1. Cek versi Spotify di Windows PowerShell dengan perintah ini.
   (Get-AppxPackage -Name SpotifyAB.SpotifyMusic).Version
   Lanjutkan hanya jika hasilnya 1.314.3042.0. Kalau kosong atau berbeda,
   berhenti dan jelaskan alasannya. Jangan ganti versi Spotify saya.

2. Unduh dan ekstrak ZIP dari cabang main repo tersebut ke folder baru.
   Periksa README.md, Install.ps1, glass.js, dan glass.css sebelum memasang.
   Jika folder tema atau pintasan Adaptive Glass V6.3.1 sudah ada, jangan
   menimpanya. Periksa dulu apakah tema sudah terpasang dan laporkan.

3. Dari folder berisi Install.ps1, jalankan .\Install.ps1 di Windows
   PowerShell sebagai pengguna biasa. Jangan ubah file Spotify asli
   atau pengaturan keamanan Windows. Kalau gagal, berhenti dan jelaskan
   pesan kesalahan serta langkah yang bisa saya ambil.

4. Pastikan pintasan Adaptive Glass V6.3.1 di Desktop mengarah ke Spotify
   dengan --app-directory yang menunjuk ke %LOCALAPPDATA%\AdaptiveGlass-V6.3.1.
   Cek juga bahwa glass.css dan glass.js ada di subfolder xpui.
   Beri tahu saya apa yang berhasil diverifikasi, cara membuka tema,
   dan cara kembali ke Spotify bawaan. Jangan tutup Spotify tanpa izin.

Kalau kamu tidak bisa mengakses PC saya, pandu saya satu langkah
setiap kali dan tunggu hasilnya sebelum melanjutkan.
```

## Cara pasang

### 1. Cek versi Spotify

Buka **Start**, ketik **Windows PowerShell**, lalu tekan **Enter**. Salin perintah ini, tempel di jendela PowerShell, lalu tekan **Enter**.

```powershell
(Get-AppxPackage -Name SpotifyAB.SpotifyMusic).Version
```

| Hasil yang muncul | Langkah berikutnya |
| --- | --- |
| `1.314.3042.0` | Cocok! Tutup PowerShell dan lanjut ke langkah 2. |
| Angka lain | Berhenti di sini. V6.3.1 belum mendukung versi itu. |
| Tidak ada angka | Windows tidak menemukan paket Spotify dari Microsoft Store. Versi dari situs Spotify belum didukung. |

### 2. Unduh dan ekstrak tema

1. **[Unduh Adaptive Glass V6.3.1 (.zip)](https://github.com/pikri-beep/spotify-adaptive-glass/archive/refs/heads/main.zip)**.
2. Buka folder **Downloads**. Klik kanan file ZIP tadi, pilih **Extract All / Ekstrak Semua**, lalu klik **Extract**.
3. Buka folder hasil ekstraksi sampai kamu melihat `Install.ps1`, `glass.css`, dan `glass.js` dalam satu folder. Kalau ekstensi file disembunyikan, `Install.ps1` terlihat sebagai **Install**.

### 3. Jalankan pemasang

Baca [isi Install.ps1](Install.ps1) sebelum menjalankannya. Pemasang membuat salinan antarmuka di komputer kamu. File Spotify asli tetap utuh.

1. Di folder yang berisi **Install**, tekan **Ctrl + L** untuk memilih bilah alamat di bagian atas File Explorer.
2. Ketik `powershell`, lalu tekan **Enter**. Jendela PowerShell akan terbuka langsung di folder itu. Tidak perlu memilih **Run as administrator**.
3. Salin perintah berikut ke PowerShell, lalu tekan **Enter**.

```powershell
.\Install.ps1
```

Kalau berhasil, kamu akan melihat pesan ini dan pintasan baru di Desktop.

```text
Exit Spotify completely, then open Adaptive Glass V6.3.1 on the Desktop.
```

### 4. Buka Spotify dengan tema

1. Kalau Spotify masih berjalan, klik panah **∧** di dekat jam Windows. Klik kanan ikon Spotify, lalu pilih **Quit / Keluar**.
2. Klik dua kali **Adaptive Glass V6.3.1** di Desktop.
3. Putar lagu dan coba ganti ke lagu dengan warna sampul berbeda — warna cairannya akan menyebar dari sampul lagu di kiri-bawah ke seluruh panel kaca.

> [!TIP]
> Gunakan pintasan **Adaptive Glass V6.3.1** setiap kali ingin memakai tema. Pintasan Spotify di Start tetap membuka tampilan bawaan setelah aplikasi ditutup sepenuhnya.

## Mode lirik

![Mode lirik dengan baris aktif berwarna putih, latar biru lembut, dan ikon mikrofon di bilah pemutar](docs/lyrics.jpg)

Klik **ikon mikrofon** di kanan bawah saat memutar lagu yang punya lirik. Pilih **layar penuh** dan diamkan mouse agar kontrol pemutar mengecil dan memudar. Gerakkan mouse untuk memunculkannya lagi. Jika panel **Queue** sedang terbuka, tampilan lirik otomatis langsung menyesuaikan di sebelahnya.

Untuk menampilkan tombol jendela Windows sementara, klik **tiga titik** di kiri atas.

## Bantuan

<details>
<summary><strong>PowerShell menampilkan “not recognized” atau tidak menemukan Install.ps1</strong></summary>

Pastikan kamu sudah mengekstrak ZIP. Buka folder yang berisi file Install, lalu ulangi langkah 3. Sertakan titik dan garis miring terbalik di awal perintah `.\Install.ps1`.

</details>

<details>
<summary><strong>Windows memblokir skrip atau muncul “running scripts is disabled”</strong></summary>

Tutup PowerShell. Kalau pesan menyebut file tidak ditandatangani, klik kanan ZIP asli dan buka **Properties / Properti**. Hanya jika kamu sudah memeriksa dan memercayai isinya, pilih **Unblock / Buka blokir** jika tersedia, lalu ekstrak ulang ke folder baru. Jika kebijakan perangkat melarang skrip, jangan ubah pengaturan keamanan. Hubungi pengelola perangkat.

</details>

<details>
<summary><strong>Muncul “Installation already exists”</strong></summary>

Cek dulu pintasan **Adaptive Glass V6.3.1** di Desktop. Kalau ingin memasang ulang, keluar dari Spotify dan pindahkan pintasan serta folder tema lama ke lokasi cadangan sebelum mengulangi langkah 3. Lokasi folder ada di bagian berikutnya.

</details>

<details>
<summary><strong>Spotify masih terlihat biasa atau layar kosong setelah update</strong></summary>

Keluar sepenuhnya lewat ikon Spotify di dekat jam, lalu buka pintasan tema di Desktop. Kalau masih bermasalah, buka Spotify bawaan dan cek ulang versi paket di langkah 1. Pembaruan Spotify bisa mengubah bagian antarmuka yang dipakai tema.

</details>

## Kembali ke Spotify bawaan

Keluar sepenuhnya dari Spotify, lalu buka **Spotify** lewat **Start**. Kamu bisa berganti tampilan tanpa menghapus tema.

Untuk menghapus tema sepenuhnya, tutup Spotify, hapus pintasan **Adaptive Glass V6.3.1** dari Desktop, lalu tekan **Win + R**. Ketik `%LOCALAPPDATA%`, tekan **Enter**, dan hapus hanya folder **AdaptiveGlass-V6.3.1**.

---

<details>
<summary>Catatan teknis V6.3.1</summary>

Pemasang menggunakan `tar.exe` untuk menyalin antarmuka dari paket Spotify lokal ke `%LOCALAPPDATA%\AdaptiveGlass-V6.3.1`. Pemasang tidak mengunduh Spotify. Perintah `.\Install.ps1 -CheckOnly` membuat salinan uji di folder sementara dan menampilkan lokasinya tanpa membuat pintasan.

V6.3.1 mempertahankan seluruh tampilan diam dan tipografi lirik tanpa perubahan, mengganti filter blur CSS layar penuh dengan canvas *quarter-res* pra-blur satu pass, menambahkan fisika *coupled spring-damper* kaca cair pada Library, *Liquid Origin Ripple* saat pergantian lagu, penyesuaian instan Lyrics + Queue sejak frame 0, serta dukungan penuh `prefers-reduced-motion`. Performa tergantung perangkat. Kontrol jendela dan lirik bergantung pada fitur internal Spotify.

</details>

Terinspirasi oleh [Liquify](https://github.com/NMWplays/Liquify) untuk kontrol jendela dan [Spicetify](https://github.com/spicetify/cli) untuk pemetaan antarmuka. Proyek komunitas ini tidak berafiliasi dengan Spotify atau Apple.
