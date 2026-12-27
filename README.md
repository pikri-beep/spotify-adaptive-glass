<h1 align="center">Adaptive Glass · V6</h1>

<p align="center">
  Tema Spotify Desktop untuk Windows dengan panel kaca dan warna yang mengikuti sampul lagu.
</p>

<p align="center">
  <a href="#cara-pasang"><strong>Cara pasang</strong></a> ·
  <a href="#mode-lirik">Lihat mode lirik</a> ·
  <a href="#bantuan">Bantuan</a> ·
  <a href="#kembali-ke-spotify-bawaan">Hapus tema</a>
</p>

![Halaman artis NewJeans dengan panel antrean transparan, pemutar mengambang, dan tombol jendela merah, kuning, hijau](docs/artist.jpg)

> [!IMPORTANT]
> V6 hanya mendukung **Spotify dari Microsoft Store** dengan versi paket **`1.314.3042.0`** (versi desktop `1.3.14.3042`). Cek dulu lewat langkah pertama di bawah. Kamu tidak perlu memasang Spicetify.

## Cara pasang

### 1. Cek versi Spotify

Buka **Start**, ketik **Windows PowerShell**, lalu tekan **Enter**. Salin perintah ini, tempel di jendela PowerShell, lalu tekan **Enter**.

```powershell
(Get-AppxPackage -Name SpotifyAB.SpotifyMusic).Version
```

| Hasil yang muncul | Langkah berikutnya |
| --- | --- |
| `1.314.3042.0` | Cocok! Tutup PowerShell dan lanjut ke langkah 2. |
| Angka lain | Berhenti di sini. V6 belum mendukung versi itu. |
| Tidak ada angka | Windows tidak menemukan paket Spotify dari Microsoft Store. Versi dari situs Spotify belum didukung. |

### 2. Unduh dan ekstrak tema

1. **[Unduh Adaptive Glass V6 (.zip)](https://github.com/pikri-beep/spotify-adaptive-glass/archive/refs/heads/main.zip)**.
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
Exit Spotify completely, then open Adaptive Glass V6 on the Desktop.
```

### 4. Buka Spotify dengan tema

1. Kalau Spotify masih berjalan, klik panah **∧** di dekat jam Windows. Klik kanan ikon Spotify, lalu pilih **Quit / Keluar**.
2. Klik dua kali **Adaptive Glass V6** di Desktop.
3. Putar lagu dan coba ganti ke lagu dengan warna sampul berbeda. Warna di balik panel kaca akan ikut berubah.

> [!TIP]
> Gunakan pintasan **Adaptive Glass V6** setiap kali ingin memakai tema. Pintasan Spotify di Start tetap membuka tampilan bawaan setelah aplikasi ditutup sepenuhnya.

## Mode lirik

![Mode lirik dengan baris aktif berwarna putih, latar biru lembut, dan ikon mikrofon di bilah pemutar](docs/lyrics.jpg)

Klik **ikon mikrofon** di kanan bawah saat memutar lagu yang punya lirik. Pilih **layar penuh** dan diamkan mouse agar kontrol pemutar mengecil dan memudar. Gerakkan mouse untuk memunculkannya lagi.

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

Cek dulu pintasan **Adaptive Glass V6** di Desktop. Kalau ingin memasang ulang, keluar dari Spotify dan pindahkan pintasan serta folder tema lama ke lokasi cadangan sebelum mengulangi langkah 3. Lokasi folder ada di bagian berikutnya.

</details>

<details>
<summary><strong>Spotify masih terlihat biasa atau layar kosong setelah update</strong></summary>

Keluar sepenuhnya lewat ikon Spotify di dekat jam, lalu buka pintasan tema di Desktop. Kalau masih bermasalah, buka Spotify bawaan dan cek ulang versi paket di langkah 1. Pembaruan Spotify bisa mengubah bagian antarmuka yang dipakai tema.

</details>

## Kembali ke Spotify bawaan

Keluar sepenuhnya dari Spotify, lalu buka **Spotify** lewat **Start**. Kamu bisa berganti tampilan tanpa menghapus tema.

Untuk menghapus tema sepenuhnya, tutup Spotify, hapus pintasan **Adaptive Glass V6** dari Desktop, lalu tekan **Win + R**. Ketik `%LOCALAPPDATA%`, tekan **Enter**, dan hapus hanya folder **AdaptiveGlass-V6**.

---

<details>
<summary>Catatan teknis V6</summary>

Pemasang menggunakan `tar.exe` untuk menyalin antarmuka dari paket Spotify lokal ke `%LOCALAPPDATA%\AdaptiveGlass-V6`. Pemasang tidak mengunduh Spotify. Perintah `.\Install.ps1 -CheckOnly` membuat salinan uji di folder sementara dan menampilkan lokasinya tanpa membuat pintasan.

V6 mempertahankan gaya lirik V4, menghapus animasi latar berulang, dan mengganti pantulan berbasis canvas dengan kilau tepi panel melalui CSS. Saran pencarian memakai satu lapisan gelap. Performa tergantung perangkat. Kontrol jendela dan lirik bergantung pada fitur internal Spotify.

</details>

Terinspirasi oleh [Liquify](https://github.com/NMWplays/Liquify) untuk kontrol jendela dan [Spicetify](https://github.com/spicetify/cli) untuk pemetaan antarmuka. Proyek komunitas ini tidak berafiliasi dengan Spotify atau Apple.
