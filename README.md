# Adaptive Glass V6

Tema komunitas untuk Spotify Desktop di Windows. Warna latar mengikuti sampul lagu. Kontrol pemutar memudar dan mengecil saat lirik memenuhi layar. Gaya teks lirik mengikuti V4.

## Kompatibilitas

Khusus Spotify Microsoft Store versi paket 1.314.3042.0 (desktop 1.3.14.3042). Versi lain belum didukung karena nama kelas dan API internal bisa berubah. Tidak perlu Spicetify. Proyek ini tidak berafiliasi dengan Spotify atau Apple.

## Cara pasang

1. [Unduh ZIP tema](https://github.com/pikri-beep/spotify-adaptive-glass/archive/refs/heads/main.zip), ekstrak, lalu baca `Install.ps1` sebelum menjalankan.
2. Buka Windows PowerShell di folder hasil ekstraksi. Jalankan `.\Install.ps1` sebagai pengguna biasa. Jika kebijakan perangkat memblokir skrip, ikuti aturan perangkat.
3. Keluar sepenuhnya dari Spotify, termasuk ikon di system tray. Buka **Adaptive Glass V6** di Desktop.

Installer memakai tar.exe untuk menyalin antarmuka dari paket lokal ke `%LOCALAPPDATA%\AdaptiveGlass-V6`. Hanya salinan yang dimodifikasi. Installer tidak mengunduh Spotify dan tidak menyertakan berkas aplikasi atau data akun. Pilihan `-CheckOnly` menyiapkan salinan uji di folder sementara dan mencetak lokasinya tanpa membuat pintasan.

## Penggunaan dan batasan

Klik mikrofon untuk lirik, lalu ikon layar penuh. Gerakkan mouse untuk memunculkan kontrol. Tombol tiga titik menampilkan kontrol Windows sementara. Tombol warna dan tampilan lirik bergantung pada API internal serta ketersediaan lirik lagu. V6 menghilangkan animasi latar berulang dan pantulan kursor berbasis canvas. Kilau di tepi panel mengikuti kursor melalui CSS. Panel saran pencarian menggunakan satu lapisan gelap. Performa bergantung pada perangkat dan versi Spotify.

## Kembali ke tampilan bawaan

Keluar sepenuhnya, lalu buka Spotify dari Start. Untuk menghapus tema, hapus pintasan **Adaptive Glass V6** dan folder `%LOCALAPPDATA%\AdaptiveGlass-V6`. Setelah pembaruan Spotify, gunakan pintasan asli jika tema berhenti bekerja.

## Kredit

Terinspirasi oleh [Liquify](https://github.com/NMWplays/Liquify) untuk pendekatan kontrol jendela dan [Spicetify](https://github.com/spicetify/cli) untuk pemetaan tampilan. Jangan masukkan folder xpui, login, atau profil akun ke dalam repositori.
