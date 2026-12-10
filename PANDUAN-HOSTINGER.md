# Panduan Memasang ULLYA di Hostinger

Panduan ini untuk pemasangan pada hosting yang mendukung PHP 8.1+ dan MySQL/MariaDB. Tidak perlu memasang XAMPP.

## Sebelum mulai
Siapkan:
- Hosting Hostinger aktif dan domain sudah diarahkan ke hosting.
- Akses hPanel.
- Alamat email bisnis dan nomor WhatsApp resmi ULLYA.
- Username administrator dan PIN baru yang hanya diketahui pengelola.

Jangan mengirimkan kata sandi hosting, database, atau PIN administrator melalui percakapan.

## 1. Buat database
1. Masuk ke hPanel Hostinger.
2. Buka bagian **Databases / MySQL Databases**.
3. Buat database dan pengguna database.
4. Simpan nama database, nama pengguna, kata sandi, dan host database yang ditampilkan hPanel.
5. Buka phpMyAdmin dari hPanel, pilih database yang baru dibuat, lalu pilih **Import**.
6. Unggah file `database/install.sql` dari folder proyek ULLYA dan jalankan import.
7. Pastikan tabel `cms_users`, `cms_items`, `cms_settings`, `cms_login_attempts`, dan `cms_leads` terbentuk.

Jika database lama sudah pernah dibuat sebelum fitur Client Logo dan Inquiry Inbox ditambahkan, impor ulang file SQL terbaru. File tersebut menggunakan `CREATE TABLE IF NOT EXISTS` dan migrasi enum untuk menambahkan tipe konten client.

## 2. Upload website
1. Di hPanel buka **Files → File Manager**.
2. Masuk ke folder website, biasanya `public_html`.
3. Upload isi proyek ULLYA ke folder tersebut.
4. Jangan upload folder `.git`, `.github`, `tests`, atau file `README.md`.
5. Folder `database` hanya diperlukan untuk import SQL. Setelah selesai, boleh tidak diunggah karena file SQL bukan bagian website publik.
6. Pastikan folder berikut ada di `public_html`: halaman HTML, `assets`, `api`, `private`, dan `uploads`.
7. Pastikan file `.htaccess` ikut diunggah.

## 3. Buat konfigurasi rahasia
1. Buka folder `private` melalui File Manager.
2. Salin `config.example.php` menjadi `config.php`.
3. Edit `config.php` dan isi:
   - `db_host`: host database yang ditampilkan hPanel.
   - `db_name`: nama database.
   - `db_user`: pengguna database.
   - `db_pass`: kata sandi database.
   - `setup_key`: buat string acak panjang, minimal 32 karakter.
4. Simpan file. Jangan menaruh `config.php` di folder publik selain `private`, jangan mengunggahnya ke GitHub, dan jangan membagikan isinya.
5. Jangan mengubah `base_url` jika website dipasang langsung di domain utama.

## 4. Aktifkan keamanan dan admin
1. Aktifkan SSL/HTTPS di hPanel dan pastikan domain dapat dibuka melalui `https://`.
2. Buka `https://DOMAIN-ANDA/admin.html`.
3. Tekan **Periksa kesiapan server & database**. Semua pemeriksaan harus hijau.
4. Pilih **Aktivasi admin pertama kali**.
5. Masukkan nilai `setup_key` dari `private/config.php`, lalu buat username dan PIN administrator baru.
6. Setelah masuk, buka **Keamanan akun administrator** dan ganti kredensial awal bila perlu.
7. Logout lalu login kembali untuk memastikan akses admin berfungsi.

## 5. Uji sebelum mengumumkan website
- Ubah headline di Informasi Website, simpan, lalu periksa halaman depan.
- Buat satu layanan sebagai draft, lalu publikasikan dan periksa halaman publik.
- Upload foto uji, gunakan pada portfolio, dan periksa Media Library.
- Tambahkan logo klien hanya jika benar-benar pernah ditangani dan sudah mendapat izin publikasi.
- Kirim satu inquiry uji dari halaman Contact, lalu pastikan masuk ke menu Permintaan Masuk.
- Ubah status inquiry dari Baru menjadi Sudah dihubungi.
- Uji tampilan ponsel, tautan navigasi, formulir, SSL, dan kecepatan halaman.
- Hapus konten uji dan inquiry uji sebelum website diumumkan.

## Catatan operasional
- CMS, upload gambar, login admin, dan penyimpanan inquiry memerlukan PHP + MySQL pada hosting. Fitur ini tidak dapat bekerja di GitHub Pages.
- Inquiry tersimpan di dashboard admin. Versi ini belum mengirim notifikasi email otomatis.
- Tidak ada biaya API, plugin CMS, atau langganan penerjemah. Biaya yang tetap diperlukan adalah hosting/domain yang dipilih pemilik website.
- Simpan backup database dan folder `uploads` secara berkala.
