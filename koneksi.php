<?php
/**
 * File koneksi database - E-Resume RS
 * Menggunakan PDO agar aman dari SQL Injection (prepared statements)
 */

// ==== KONFIGURASI DATABASE ====
// Sesuaikan dengan pengaturan server/hosting Anda
define('DB_HOST', 'localhost');
define('DB_NAME', 'eresume_rs');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

/**
 * Membuat dan mengembalikan koneksi PDO.
 * Dipanggil di setiap file yang butuh akses database:
 *   require_once __DIR__ . '/koneksi.php';
 *   $pdo = getKoneksi();
 */
function getKoneksi() {
    static $pdo = null;

    if ($pdo === null) {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];

        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            http_response_code(500);
            die(json_encode([
                'success' => false,
                'message' => 'Koneksi database gagal: ' . $e->getMessage()
            ]));
        }
    }

    return $pdo;
}
