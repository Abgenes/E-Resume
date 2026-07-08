<?php
/**
 * API sederhana E-Resume RS
 * Endpoint: api.php?resource=patients|resumes|doctors|login
 * Method  : GET (list/detail), POST (create), PUT (update), DELETE (hapus)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }

require_once __DIR__ . '/../db/koneksi.php';
$pdo = getKoneksi();

$resource = $_GET['resource'] ?? '';
$method   = $_SERVER['REQUEST_METHOD'];
$input    = json_decode(file_get_contents('php://input'), true) ?? [];

function respond($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// ============================================================
// Helper: ubah kolom DB (snake_case) -> camelCase untuk JS
// ============================================================
function mapPatient($r) {
    return [
        'rm'         => $r['rm'],
        'nama'       => $r['nama'],
        'nik'        => $r['nik'],
        'tglLahir'   => $r['tgl_lahir'],
        'jk'         => $r['jk'],
        'pendidikan' => $r['pendidikan'],
        'nikah'      => $r['nikah'],
        'pekerjaan'  => $r['pekerjaan'],
        'alamat'     => $r['alamat'],
        'telp'       => $r['telp'],
        'tglMasuk'   => $r['tgl_masuk'],
        'tglKeluar'  => $r['tgl_keluar'],
        'poli'       => $r['poli'],
        'dokter'     => $r['dokter'],
        'bayar'      => $r['bayar'],
        'ruang'      => $r['ruang'],
        'status'     => $r['status'],
    ];
}

function mapResume($r) {
    return [
        'id'                => $r['id'],
        'rm'                => $r['rm'],
        'tglMasuk'          => $r['tgl_masuk'],
        'tglKeluar'         => $r['tgl_keluar'],
        'ruang'             => $r['ruang'],
        'dpjp'              => $r['dpjp'],
        'rawatBersama'      => $r['rawat_bersama'],
        'caraMasuk'         => $r['cara_masuk'],
        'bayar'             => $r['bayar'],
        'diagMasuk'         => json_decode($r['diag_masuk'] ?? '[]'),
        'riwayat'           => $r['riwayat'],
        'fisik'             => $r['fisik'],
        'td'                => $r['td'],
        'nadi'              => $r['nadi'],
        'suhu'              => $r['suhu'],
        'rr'                => $r['rr'],
        'spo2'              => $r['spo2'],
        'lab'               => $r['lab'],
        'penunjang'         => $r['penunjang'],
        'diagUtama'         => $r['diag_utama'],
        'diagUtamaICD'      => $r['diag_utama_icd'],
        'pengobatan'        => $r['pengobatan'],
        'kondisiPulang'     => $r['kondisi_pulang'],
        'caraPulang'        => $r['cara_pulang'],
        'kondisiPulangDesc' => $r['kondisi_pulang_desc'],
        'kontrol'           => $r['kontrol'],
        'tindakLanjut'      => $r['tindak_lanjut'],
        'sip'               => $r['sip'],
        'namaDPJP'          => $r['nama_dpjp'],
        'hasSignature'      => (bool)$r['has_signature'],
        'signatureData'     => $r['signature_data'],
        'status'            => $r['status'],
        'created'           => $r['created_at'],
        'modified'          => $r['updated_at'],
    ];
}

// ============================================================
// ROUTING
// ============================================================
switch ($resource) {

    // ============================================================
    case 'login':
        if ($method !== 'POST') respond(['success' => false, 'message' => 'Method tidak diizinkan'], 405);
        $u = trim($input['username'] ?? '');
        $p = $input['password'] ?? '';
        $stmt = $pdo->prepare('SELECT * FROM users WHERE username = ?');
        $stmt->execute([$u]);
        $user = $stmt->fetch();
        if ($user && password_verify($p, $user['password'])) {
            unset($user['password']);
            respond(['success' => true, 'user' => $user]);
        }
        respond(['success' => false, 'message' => 'Username atau password salah'], 401);
        break;

    // ============================================================
    case 'patients':
        if ($method === 'GET') {
            if (isset($_GET['rm'])) {
                $stmt = $pdo->prepare('SELECT * FROM patients WHERE rm = ?');
                $stmt->execute([$_GET['rm']]);
                $row = $stmt->fetch();
                respond($row ? mapPatient($row) : ['success' => false, 'message' => 'Data tidak ditemukan']);
            }
            $stmt = $pdo->query('SELECT * FROM patients ORDER BY tgl_masuk DESC');
            respond(array_map('mapPatient', $stmt->fetchAll()));
        }

        if ($method === 'POST') {
            $sql = 'INSERT INTO patients (rm, nama, nik, tgl_lahir, jk, pendidikan, nikah, pekerjaan, alamat, telp,
                        tgl_masuk, tgl_keluar, poli, dokter, bayar, ruang, status)
                    VALUES (:rm,:nama,:nik,:tgl_lahir,:jk,:pendidikan,:nikah,:pekerjaan,:alamat,:telp,
                        :tgl_masuk,:tgl_keluar,:poli,:dokter,:bayar,:ruang,:status)';
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':rm' => $input['rm'], ':nama' => $input['nama'], ':nik' => $input['nik'],
                ':tgl_lahir' => $input['tglLahir'], ':jk' => $input['jk'], ':pendidikan' => $input['pendidikan'] ?? null,
                ':nikah' => $input['nikah'] ?? null, ':pekerjaan' => $input['pekerjaan'] ?? null,
                ':alamat' => $input['alamat'] ?? null, ':telp' => $input['telp'] ?? null,
                ':tgl_masuk' => $input['tglMasuk'], ':tgl_keluar' => $input['tglKeluar'] ?: null,
                ':poli' => $input['poli'] ?? null, ':dokter' => $input['dokter'] ?? null,
                ':bayar' => $input['bayar'] ?? null, ':ruang' => $input['ruang'] ?? null,
                ':status' => $input['status'] ?? 'Draft',
            ]);
            respond(['success' => true, 'message' => 'Pasien berhasil ditambahkan']);
        }

        if ($method === 'PUT') {
            $sql = 'UPDATE patients SET nama=:nama, nik=:nik, tgl_lahir=:tgl_lahir, jk=:jk, pendidikan=:pendidikan,
                        nikah=:nikah, pekerjaan=:pekerjaan, alamat=:alamat, telp=:telp, tgl_masuk=:tgl_masuk,
                        tgl_keluar=:tgl_keluar, poli=:poli, dokter=:dokter, bayar=:bayar, ruang=:ruang, status=:status
                    WHERE rm=:rm';
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':rm' => $input['rm'], ':nama' => $input['nama'], ':nik' => $input['nik'],
                ':tgl_lahir' => $input['tglLahir'], ':jk' => $input['jk'], ':pendidikan' => $input['pendidikan'] ?? null,
                ':nikah' => $input['nikah'] ?? null, ':pekerjaan' => $input['pekerjaan'] ?? null,
                ':alamat' => $input['alamat'] ?? null, ':telp' => $input['telp'] ?? null,
                ':tgl_masuk' => $input['tglMasuk'], ':tgl_keluar' => $input['tglKeluar'] ?: null,
                ':poli' => $input['poli'] ?? null, ':dokter' => $input['dokter'] ?? null,
                ':bayar' => $input['bayar'] ?? null, ':ruang' => $input['ruang'] ?? null,
                ':status' => $input['status'] ?? 'Draft',
            ]);
            respond(['success' => true, 'message' => 'Data pasien berhasil diperbarui']);
        }

        if ($method === 'DELETE') {
            $stmt = $pdo->prepare('DELETE FROM patients WHERE rm = ?');
            $stmt->execute([$_GET['rm'] ?? '']);
            respond(['success' => true, 'message' => 'Pasien berhasil dihapus']);
        }
        break;

    // ============================================================
    case 'resumes':
        if ($method === 'GET') {
            if (isset($_GET['rm'])) {
                $stmt = $pdo->prepare('SELECT * FROM resumes WHERE rm = ? ORDER BY tgl_masuk DESC LIMIT 1');
                $stmt->execute([$_GET['rm']]);
                $resume = $stmt->fetch();
                if ($resume) {
                    $s1 = $pdo->prepare('SELECT nama, icd FROM resume_diagnosis_sekunder WHERE resume_id = ?');
                    $s1->execute([$resume['id']]);
                    $diagSekunder = $s1->fetchAll();

                    $s2 = $pdo->prepare('SELECT nama, icd FROM resume_tindakan WHERE resume_id = ?');
                    $s2->execute([$resume['id']]);
                    $tindakan = $s2->fetchAll();

                    $mapped = mapResume($resume);
                    $mapped['diagSekunder'] = $diagSekunder;
                    $mapped['tindakan'] = $tindakan;
                    respond($mapped);
                }
                respond(['success' => false, 'message' => 'Data tidak ditemukan']);
            }
            $stmt = $pdo->query('SELECT * FROM resumes ORDER BY tgl_masuk DESC');
            respond(array_map('mapResume', $stmt->fetchAll()));
        }

        if ($method === 'POST') {
            $pdo->beginTransaction();
            try {
                // Check if a resume for this rm and tgl_masuk already exists
                $stmtCheck = $pdo->prepare('SELECT id FROM resumes WHERE rm = ? AND tgl_masuk = ?');
                $stmtCheck->execute([$input['rm'], $input['tglMasuk']]);
                $existing = $stmtCheck->fetch();

                if ($existing) {
                    $resumeId = $existing['id'];
                    $sql = 'UPDATE resumes SET tgl_keluar=:tgl_keluar, ruang=:ruang, dpjp=:dpjp, rawat_bersama=:rawat_bersama,
                                cara_masuk=:cara_masuk, bayar=:bayar, diag_masuk=:diag_masuk, riwayat=:riwayat, fisik=:fisik,
                                td=:td, nadi=:nadi, suhu=:suhu, rr=:rr, spo2=:spo2, lab=:lab, penunjang=:penunjang,
                                diag_utama=:diag_utama, diag_utama_icd=:diag_utama_icd, pengobatan=:pengobatan,
                                kondisi_pulang=:kondisi_pulang, cara_pulang=:cara_pulang, kondisi_pulang_desc=:kondisi_pulang_desc,
                                kontrol=:kontrol, tindak_lanjut=:tindak_lanjut, sip=:sip, nama_dpjp=:nama_dpjp,
                                has_signature=:has_signature, signature_data=:signature_data, status=:status
                            WHERE id=:id';
                    $stmt = $pdo->prepare($sql);
                    $stmt->execute([
                        ':id' => $resumeId,
                        ':tgl_keluar' => $input['tglKeluar'] ?: null,
                        ':ruang' => $input['ruang'] ?? null, ':dpjp' => $input['dpjp'] ?? null,
                        ':rawat_bersama' => $input['rawatBersama'] ?? null, ':cara_masuk' => $input['caraMasuk'] ?? null,
                        ':bayar' => $input['bayar'] ?? null, ':diag_masuk' => json_encode($input['diagMasuk'] ?? []),
                        ':riwayat' => $input['riwayat'] ?? null, ':fisik' => $input['fisik'] ?? null,
                        ':td' => $input['td'] ?? null, ':nadi' => $input['nadi'] ?? null, ':suhu' => $input['suhu'] ?? null,
                        ':rr' => $input['rr'] ?? null, ':spo2' => $input['spo2'] ?? null, ':lab' => $input['lab'] ?? null,
                        ':penunjang' => $input['penunjang'] ?? null, ':diag_utama' => $input['diagUtama'] ?? null,
                        ':diag_utama_icd' => $input['diagUtamaICD'] ?? null, ':pengobatan' => $input['pengobatan'] ?? null,
                        ':kondisi_pulang' => $input['kondisiPulang'] ?? null, ':cara_pulang' => $input['caraPulang'] ?? null,
                        ':kondisi_pulang_desc' => $input['kondisiPulangDesc'] ?? null, ':kontrol' => $input['kontrol'] ?: null,
                        ':tindak_lanjut' => $input['tindakLanjut'] ?? null, ':sip' => $input['sip'] ?? null,
                        ':nama_dpjp' => $input['namaDPJP'] ?? null, ':has_signature' => !empty($input['hasSignature']) ? 1 : 0,
                        ':signature_data' => $input['signatureData'] ?? null, ':status' => $input['status'] ?? 'Draft',
                    ]);

                    // Clean up existing relational records to prevent duplicates or orphans
                    $pdo->prepare('DELETE FROM resume_diagnosis_sekunder WHERE resume_id = ?')->execute([$resumeId]);
                    $pdo->prepare('DELETE FROM resume_tindakan WHERE resume_id = ?')->execute([$resumeId]);
                } else {
                    $sql = 'INSERT INTO resumes (rm, tgl_masuk, tgl_keluar, ruang, dpjp, rawat_bersama, cara_masuk, bayar,
                                diag_masuk, riwayat, fisik, td, nadi, suhu, rr, spo2, lab, penunjang,
                                diag_utama, diag_utama_icd, pengobatan, kondisi_pulang, cara_pulang, kondisi_pulang_desc,
                                kontrol, tindak_lanjut, sip, nama_dpjp, has_signature, signature_data, status)
                            VALUES (:rm,:tgl_masuk,:tgl_keluar,:ruang,:dpjp,:rawat_bersama,:cara_masuk,:bayar,
                                :diag_masuk,:riwayat,:fisik,:td,:nadi,:suhu,:rr,:spo2,:lab,:penunjang,
                                :diag_utama,:diag_utama_icd,:pengobatan,:kondisi_pulang,:cara_pulang,:kondisi_pulang_desc,
                                :kontrol,:tindak_lanjut,:sip,:nama_dpjp,:has_signature,:signature_data,:status)';
                    $stmt = $pdo->prepare($sql);
                    $stmt->execute([
                        ':rm' => $input['rm'], ':tgl_masuk' => $input['tglMasuk'], ':tgl_keluar' => $input['tglKeluar'] ?: null,
                        ':ruang' => $input['ruang'] ?? null, ':dpjp' => $input['dpjp'] ?? null,
                        ':rawat_bersama' => $input['rawatBersama'] ?? null, ':cara_masuk' => $input['caraMasuk'] ?? null,
                        ':bayar' => $input['bayar'] ?? null, ':diag_masuk' => json_encode($input['diagMasuk'] ?? []),
                        ':riwayat' => $input['riwayat'] ?? null, ':fisik' => $input['fisik'] ?? null,
                        ':td' => $input['td'] ?? null, ':nadi' => $input['nadi'] ?? null, ':suhu' => $input['suhu'] ?? null,
                        ':rr' => $input['rr'] ?? null, ':spo2' => $input['spo2'] ?? null, ':lab' => $input['lab'] ?? null,
                        ':penunjang' => $input['penunjang'] ?? null, ':diag_utama' => $input['diagUtama'] ?? null,
                        ':diag_utama_icd' => $input['diagUtamaICD'] ?? null, ':pengobatan' => $input['pengobatan'] ?? null,
                        ':kondisi_pulang' => $input['kondisiPulang'] ?? null, ':cara_pulang' => $input['caraPulang'] ?? null,
                        ':kondisi_pulang_desc' => $input['kondisiPulangDesc'] ?? null, ':kontrol' => $input['kontrol'] ?: null,
                        ':tindak_lanjut' => $input['tindakLanjut'] ?? null, ':sip' => $input['sip'] ?? null,
                        ':nama_dpjp' => $input['namaDPJP'] ?? null, ':has_signature' => !empty($input['hasSignature']) ? 1 : 0,
                        ':signature_data' => $input['signatureData'] ?? null, ':status' => $input['status'] ?? 'Draft',
                    ]);
                    $resumeId = $pdo->lastInsertId();
                }

                foreach ($input['diagSekunder'] ?? [] as $d) {
                    $pdo->prepare('INSERT INTO resume_diagnosis_sekunder (resume_id, nama, icd) VALUES (?,?,?)')
                        ->execute([$resumeId, $d['nama'], $d['icd'] ?? null]);
                }
                foreach ($input['tindakan'] ?? [] as $t) {
                    $pdo->prepare('INSERT INTO resume_tindakan (resume_id, nama, icd) VALUES (?,?,?)')
                        ->execute([$resumeId, $t['nama'], $t['icd'] ?? null]);
                }

                $pdo->commit();
                respond(['success' => true, 'message' => 'Resume berhasil disimpan', 'id' => $resumeId]);
            } catch (Exception $e) {
                $pdo->rollBack();
                respond(['success' => false, 'message' => $e->getMessage()], 500);
            }
        }
        break;

    // ============================================================
    case 'doctors':
        if ($method === 'GET') respond($pdo->query('SELECT * FROM doctors ORDER BY name')->fetchAll());

        if ($method === 'POST') {
            $stmt = $pdo->prepare('INSERT INTO doctors (name, sip, poli) VALUES (?,?,?)');
            $stmt->execute([$input['name'], $input['sip'] ?? '', $input['poli'] ?? '']);
            respond(['success' => true, 'message' => 'Dokter berhasil ditambahkan']);
        }

        if ($method === 'DELETE') {
            $stmt = $pdo->prepare('DELETE FROM doctors WHERE id = ?');
            $stmt->execute([$_GET['id'] ?? 0]);
            respond(['success' => true, 'message' => 'Dokter berhasil dihapus']);
        }
        break;

    // ============================================================
    default:
        respond(['success' => false, 'message' => 'Resource tidak dikenali'], 404);
}
