-- ============================================================
-- E-Resume RS - Database Schema
-- Universitas Esa Unggul
-- ============================================================

CREATE DATABASE IF NOT EXISTS eresume_rs CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE eresume_rs;

-- ------------------------------------------------------------
-- USERS (login)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,      -- simpan hash (password_hash), bukan plain text
  nama VARCHAR(100) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'Administrator',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- default admin/admin123 (hash dibuat dengan password_hash('admin123', PASSWORD_DEFAULT))
INSERT INTO users (username, password, nama, role)
VALUES ('admin', '$2y$10$tZk52T7P1PqC208.T.u4AupJtV77iFqZz.iS3x7Xn.Zc5/9xI38zC', 'Admin', 'Administrator')
ON DUPLICATE KEY UPDATE username = username;
-- NOTE: ganti hash di atas dengan hasil password_hash('admin123', PASSWORD_DEFAULT) sebelum produksi.

-- ------------------------------------------------------------
-- DOCTORS
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  sip VARCHAR(50) NOT NULL,
  poli VARCHAR(100) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- PATIENTS (Data Pasien / Pendaftaran)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS patients (
  rm VARCHAR(20) PRIMARY KEY,          -- No. Rekam Medis, mis. RM-2025-001
  nama VARCHAR(150) NOT NULL,
  nik VARCHAR(20) NOT NULL,
  tgl_lahir DATE NOT NULL,
  jk ENUM('Laki-laki','Perempuan') NOT NULL,
  pendidikan VARCHAR(30),
  nikah VARCHAR(30),
  pekerjaan VARCHAR(100),
  alamat TEXT,
  telp VARCHAR(20),
  tgl_masuk DATE NOT NULL,
  tgl_keluar DATE NULL,
  poli VARCHAR(100),
  dokter VARCHAR(150),
  bayar VARCHAR(50),
  ruang VARCHAR(50),
  status ENUM('Draft','Menunggu Verifikasi','Lengkap') NOT NULL DEFAULT 'Draft',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- RESUMES (Resume Medis) - satu-ke-satu dengan patients (per episode rawat)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resumes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rm VARCHAR(20) NOT NULL,
  tgl_masuk DATE NOT NULL,
  tgl_keluar DATE NULL,
  ruang VARCHAR(50),
  dpjp VARCHAR(150),
  rawat_bersama VARCHAR(10),
  cara_masuk VARCHAR(50),
  bayar VARCHAR(50),
  diag_masuk TEXT,                     -- JSON array string (mis. ["Nyeri kepala","Demam"])
  riwayat TEXT,
  fisik TEXT,
  td VARCHAR(30),
  nadi VARCHAR(30),
  suhu VARCHAR(30),
  rr VARCHAR(30),
  spo2 VARCHAR(30),
  lab TEXT,
  penunjang TEXT,
  diag_utama VARCHAR(255),
  diag_utama_icd VARCHAR(20),
  pengobatan TEXT,
  kondisi_pulang VARCHAR(100),
  cara_pulang VARCHAR(100),
  kondisi_pulang_desc TEXT,
  kontrol DATE NULL,
  tindak_lanjut TEXT,
  sip VARCHAR(50),
  nama_dpjp VARCHAR(150),
  has_signature TINYINT(1) DEFAULT 0,
  signature_data LONGTEXT,             -- base64 tanda tangan digital
  status ENUM('Draft','Menunggu Verifikasi','Lengkap') NOT NULL DEFAULT 'Draft',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_rm_tglmasuk (rm, tgl_masuk),
  CONSTRAINT fk_resume_patient FOREIGN KEY (rm) REFERENCES patients(rm)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Diagnosis sekunder (relasi 1-ke-banyak dengan resumes)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resume_diagnosis_sekunder (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resume_id INT NOT NULL,
  nama VARCHAR(255) NOT NULL,
  icd VARCHAR(20),
  CONSTRAINT fk_diagsek_resume FOREIGN KEY (resume_id) REFERENCES resumes(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Tindakan / prosedur (relasi 1-ke-banyak dengan resumes)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resume_tindakan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resume_id INT NOT NULL,
  nama VARCHAR(255) NOT NULL,
  icd VARCHAR(20),
  CONSTRAINT fk_tindakan_resume FOREIGN KEY (resume_id) REFERENCES resumes(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Master ICD-10 (Diagnosis)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS icd10_master (
  code VARCHAR(20) PRIMARY KEY,
  name VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Master ICD-9-CM (Prosedur)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS icd9_master (
  code VARCHAR(20) PRIMARY KEY,
  name VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Activities (log aktivitas untuk dashboard)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  message VARCHAR(255) NOT NULL,
  color VARCHAR(30),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- SEED DATA
-- ============================================================

INSERT INTO doctors (name, sip, poli) VALUES
('dr. Ahmad Fauzi, Sp.PD','1234567890123456','Poli Internal'),
('dr. Budi Santoso, Sp.B','2345678901234567','Poli Bedah'),
('dr. Cindy Wijaya, Sp.A','3456789012345678','Poli Anak'),
('dr. Dewi Lestari, Sp.OG','4567890123456789','Poli Obgyn'),
('dr. Eko Prasetyo, Sp.PD','5678901234567890','Poli Internal'),
('dr. Fitri Handayani, dr.','6789012345678901','Poli Umum'),
('dr. Gunawan Wibisono, Sp.B','7890123456789012','Poli Bedah'),
('dr. Hana Pertiwi, dr.','8901234567890123','IGD');

INSERT INTO patients (rm, nama, nik, tgl_lahir, jk, pendidikan, nikah, pekerjaan, alamat, telp, tgl_masuk, tgl_keluar, poli, dokter, bayar, ruang, status) VALUES
('RM-2025-001','Siti Aminah','3174055609830002','1983-09-16','Perempuan','S1','Kawin','Guru','Jl. Merdeka No.15, Grogol, Jakarta Barat','081234567890','2025-01-05','2025-01-12','Poli Internal','dr. Ahmad Fauzi, Sp.PD','BPJS Kesehatan','Mawar 2','Lengkap'),
('RM-2025-002','Budi Prasetyo','3175041209780003','1978-12-04','Laki-laki','SMA/SMK','Kawin','Wiraswasta','Jl. Raya Kebon Jeruk No.88, Jakarta Barat','082345678901','2025-01-10','2025-01-15','Poli Bedah','dr. Budi Santoso, Sp.B','Umum/Pribadi','Anggrek 1','Lengkap'),
('RM-2025-003','Anisa Rahma','3174064503050004','2005-05-04','Perempuan','SMP','Belum Kawin','Pelajar','Jl. Tanjung Duren Selatan No.22, Jakarta Barat','083456789012','2025-01-15',NULL,'Poli Anak','dr. Cindy Wijaya, Sp.A','Asuransi','Melati 1','Draft'),
('RM-2025-004','Hendra Gunawan','3175032805700005','1970-03-28','Laki-laki','D3','Kawin','Karyawan Swasta','Jl. Daan Mogot Raya No.120, Jakarta Barat','084567890123','2025-02-01','2025-02-08','Poli Internal','dr. Eko Prasetyo, Sp.PD','BPJS Kesehatan','Mawar 5','Lengkap'),
('RM-2025-005','Dewi Sartika','3174072112950006','1995-12-21','Perempuan','S1','Kawin','Karyawan BUMN','Jl. Lapangan Bola No.5, Palmerah, Jakarta Barat','085678901234','2025-02-05','2025-02-07','Poli Obgyn','dr. Dewi Lestari, Sp.OG','Asuransi','Dahlia 3','Menunggu Verifikasi'),
('RM-2025-006','Rizky Fajar','3175011506880007','1988-06-15','Laki-laki','SMA/SMK','Kawin','Sopir','Jl. Puri Indah Raya No.33, Kembangan, Jakarta Barat','086789012345','2025-02-10',NULL,'IGD','dr. Hana Pertiwi, dr.','Umum/Pribadi','IGD 2','Draft'),
('RM-2025-007','Maria Susanti','3174080908650008','1965-08-09','Perempuan','SD','Cerai Hidup','Ibu Rumah Tangga','Jl. Taman Sari No.77, Tambora, Jakarta Barat','087890123456','2025-02-15','2025-02-20','Poli Umum','dr. Fitri Handayani, dr.','BPJS Kesehatan','Melati 3','Lengkap'),
('RM-2025-008','Agus Supriyadi','3175022210500009','1950-10-22','Laki-laki','SMP','Kawin','Pensiunan','Jl. Kebayoran Lama No.44, Kebayoran Lama, Jakarta Selatan','088901234567','2025-03-01','2025-03-10','Poli Bedah','dr. Gunawan Wibisono, Sp.B','BPJS Kesehatan','Anggrek 4','Menunggu Verifikasi');

INSERT INTO resumes (rm, tgl_masuk, tgl_keluar, ruang, dpjp, rawat_bersama, cara_masuk, bayar, diag_masuk, riwayat, fisik, td, nadi, suhu, rr, spo2, lab, penunjang, diag_utama, diag_utama_icd, pengobatan, kondisi_pulang, cara_pulang, kondisi_pulang_desc, kontrol, tindak_lanjut, sip, nama_dpjp, has_signature, status) VALUES
('RM-2025-001','2025-01-05','2025-01-12','Mawar 2','dr. Ahmad Fauzi, Sp.PD','Tidak','Poliklinik','BPJS Kesehatan',
 '["Hipertensi esensial","Nyeri kepala","Gangguan tidur"]',
 'Pasien datang dengan keluhan nyeri kepala sejak 2 minggu. Riwayat hipertensi sejak 5 tahun lalu.',
 'Kesadaran compos mentis, TD 160/100 mmHg, N 88x/mnt, S 36.8C, RR 20x/mnt. Jantung: I normal.',
 '160/100 mmHg','88 x/mnt','36.8 C','20 x/mnt','98 %',
 'Hb 13.2 g/dL, Leukosit 7800/uL, GDS 180 mg/dL, Kolesterol Total 265 mg/dL',
 'ECG: LVH, Rontgen thorax: kardiomegali ringan',
 'Hipertensi esensial (primer)','I10',
 'Amlodipin 5 mg 1x1, Captopril 25 mg 3x1, Metformin 500 mg 2x1, Simvastatin 20 mg 1x1 malam',
 'Diijinkan Pulang','Diijinkan Pulang','TD terkontrol 130/85, keluhan berkurang','2025-01-19',
 'Kontrol 1 minggu, diet rendah garam dan gula, olahraga teratur',
 '1234567890123456','dr. Ahmad Fauzi, Sp.PD',1,'Lengkap'),
('RM-2025-002','2025-01-10','2025-01-15','Anggrek 1','dr. Budi Santoso, Sp.B','Tidak','IGD','Umum/Pribadi',
 '["Nyeri abdomen kanan bawah","Mual muntah","Demam"]',
 'Pasien datang ke IGD dengan keluhan nyeri perut kanan bawah sejak 1 hari.',
 'Compos mentis, TD 120/80 mmHg, N 92x/mnt, S 38.2C, RR 22x/mnt. Tenderness kuadran kanan bawah (+), Rovsing (+).',
 '120/80 mmHg','92 x/mnt','38.2 C','22 x/mnt','97 %',
 'Hb 14.5 g/dL, Leukosit 15800/uL (neutrofil 82%)',
 'USG abdomen: appendiks membesar diameter > 6mm',
 'Apendisitis akut tidak spesifik','K35.9',
 'Ceftriaxon 1 gr 2x1 IV, Metronidazole 500 mg 3x1 IV, Ketorolac 30 mg 3x1 IV',
 'Diijinkan Pulang','Diijinkan Pulang','Luka operasi bersih, tidak ada keluhan nyeri','2025-01-22',
 'Kontrol 7 hari pasca operasi, perawatan luka, diet cair lunak',
 '2345678901234567','dr. Budi Santoso, Sp.B',1,'Lengkap');

INSERT INTO resume_diagnosis_sekunder (resume_id, nama, icd) VALUES
(1,'Diabetes mellitus tipe 2 tanpa komplikasi','E11.9'),
(1,'Hiperlipidemia tidak spesifik','E78.5');

INSERT INTO resume_tindakan (resume_id, nama, icd) VALUES
(1,'Kateterisasi jantung kanan','37.21'),
(1,'USG doppler echocardiography','88.72'),
(2,'Apendiktomi laparoskopik','47.01');

INSERT INTO icd10_master (code, name) VALUES
('I10','Hipertensi esensial (primer)'),
('I11.9','Penyakit jantung hipertensi tanpa gagal jantung kongestif'),
('I20.9','Angina pektoris tidak spesifik'),
('I21.9','Infark miokard akut tidak spesifik'),
('I25.1','Penyakit arteri koroner aterosklerotik'),
('I50.0','Gagal jantung kongestif kiri'),
('I50.9','Gagal jantung tidak spesifik'),
('J06.9','Infeksi saluran pernapasan atas akut tidak spesifik'),
('J11.1','Influenza karena virus tidak teridentifikasi'),
('J18.9','Pneumonia tidak spesifik'),
('J44.1','COPD dengan eksaserbasi akut tidak spesifik'),
('J45.9','Asma tidak spesifik'),
('K29.7','Gastritis tidak spesifik'),
('K35.9','Apendisitis akut tidak spesifik'),
('K40.9','Hernia inguinalis bilateral tanpa gangrene'),
('K80.2','Kolelitiasis tanpa kolesistitis'),
('K81.9','Kolesistitis tidak spesifik'),
('E11.9','Diabetes mellitus tipe 2 tanpa komplikasi'),
('E78.5','Hiperlipidemia tidak spesifik'),
('N18.9','Gagal ginjal kronis tidak spesifik'),
('N39.0','Infeksi saluran kemih tidak spesifik'),
('M54.5','Nyeri punggung bawah'),
('G43.9','Migrain tidak spesifik'),
('A09','Diare dan gastroenteritis yang diduga berasal dari infeksi'),
('D50.9','Anemia defisiensi besi tidak spesifik'),
('O80','Persalinan spontan tunggal'),
('Z87.891','Riwayat penyakit kardiovaskular pribadi');

INSERT INTO icd9_master (code, name) VALUES
('99.81','Hipotermia terapeutik'),
('96.04','Intubasi endotrakeal'),
('96.71','Ventilasi mekanik kontinu < 96 jam'),
('96.72','Ventilasi mekanik kontinu >= 96 jam'),
('88.72','USG doppler echocardiography'),
('88.76','USG abdomen lengkap'),
('87.41','CT scan thorax dengan kontras'),
('87.03','CT scan kepala tanpa kontras'),
('88.38','CT scan abdomen/pelvis'),
('89.13','EEG'),
('93.39','Terapi fisik lainnya'),
('99.04','Transfusi darah whole blood'),
('99.05','Transfusi PRC'),
('45.13','Endoskopi esofagogastroduodenoskopi'),
('51.22','Laparoskopi diagnostik'),
('47.01','Apendiktomi laparoskopik'),
('53.01','Perbaikan hernia inguinalis langsung'),
('65.4','Seksi sesar'),
('37.21','Kateterisasi jantung kanan'),
('36.07','Pemasangan stent koroner'),
('81.51','Total hip replacement'),
('81.54','Total knee replacement'),
('86.22','Eksisi lesi kulit'),
('54.11','Laparotomi eksplorasi'),
('38.93','Pemasangan CVP kateter');
