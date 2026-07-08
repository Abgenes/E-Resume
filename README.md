# E-Resume RS — Struktur File

Proyek ini sudah dipisah dari satu file HTML menjadi struktur berikut:

```
eresume/
├── index.html          -> markup halaman (form, tabel, modal, dsb)
├── css/
│   └── style.css        -> semua styling (dipindah dari <style> asli)
├── js/
│   └── script.js         -> semua logika aplikasi (dipindah dari <script> asli)
├── db/
│   ├── schema.sql         -> struktur tabel + data awal (import ke MySQL)
│   └── koneksi.php        -> file koneksi PDO ke database
├── api/
│   └── api.php             -> API PHP untuk CRUD pasien, resume, dokter, login
└── README.md
```

## Catatan penting

- **Saat ini `js/script.js` masih memakai `localStorage`** seperti versi
  aslinya (agar aplikasi tetap langsung jalan di browser tanpa server).
  Bagian yang perlu database (`loadData()`, `saveData()`, `handleLogin()`)
  sudah saya siapkan API PHP-nya di `api/api.php` — tinggal diarahkan
  memakai `fetch()` ke endpoint tersebut jika ingin menyimpan data ke MySQL.

- Contoh pemanggilan API dari JavaScript:
  ```js
  fetch('api/api.php?resource=patients')
    .then(r => r.json())
    .then(data => console.log(data));

  fetch('api/api.php?resource=login', {
    method: 'POST',
    body: JSON.stringify({ username: 'admin', password: 'admin123' })
  }).then(r => r.json()).then(console.log);
  ```

## Cara menjalankan

1. **Import database**
   - Buka phpMyAdmin / MySQL client.
   - Import `db/schema.sql` (otomatis membuat database `eresume_rs` beserta
     data contoh).
   - Buka `db/koneksi.php`, ganti `DB_USER` / `DB_PASS` sesuai server Anda.

2. **Set password admin**
   - Baris `INSERT INTO users` di `schema.sql` memakai hash placeholder.
     Jalankan PHP berikut sekali untuk membuat hash asli, lalu update
     kolom `password` di tabel `users`:
     ```php
     echo password_hash('admin123', PASSWORD_DEFAULT);
     ```

3. **Jalankan server PHP**
   ```bash
   php -S localhost:8000
   ```
   lalu buka `http://localhost:8000/index.html` di browser.

   Atau taruh folder `eresume/` di dalam `htdocs` (XAMPP) / `www` (Laragon).

4. **Login demo:** `admin` / `admin123`
