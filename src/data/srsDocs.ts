export const SRS_DOCUMENT = `
# DOKUMEN KEBUTUHAN PERANGKAT LUNAK (SRS)
## SIGAP (Sistem Informasi Gawat dan Aspirasi Publik)
**Versi:** 1.0  
**Tanggal:** 28 Juli 2026  
**Status:** Approved Specification  

---

### 1. PENDAHULUAN
#### 1.1 Latar Belakang
SIGAP merupakan aplikasi pelayanan publik terpadu yang menghubungkan masyarakat dengan pemerintah daerah agar laporan permasalahan lingkungan, aspirasi publik, dan kondisi darurat dapat ditangani secara cepat, transparan, terukur, serta terintegrasi dengan Command Center daerah.

#### 1.2 Tujuan
- Mempermudah masyarakat menyampaikan laporan dengan koordinat lokasi otomatis.
- Mempercepat respon pemerintah melalui verifikasi dan alur pengerjaan otomatis (OPD).
- Menyediakan sistem monitoring laporan real-time melalui Peta GIS dan Timeline.
- Menyediakan fasilitas Tombol Darurat (SOS) multi-layanan (Ambulans, Damkar, Polisi, BPBD, SAR, Satpol PP).
- Meningkatkan Indeks Kepuasan Masyarakat (IKM) melalui fitur rating dan evaluasi terbuka.

---

### 2. ARSITEKTUR & PERAN PENGGUNA
1. **Masyarakat (Citizen):** Pelaporan, Tracking, Chat, SOS, Rating, Profil.
2. **Admin (Verifikator):** Verifikasi Laporan, Disposisi OPD, Balas Komentar, Manajemen User.
3. **Petugas OPD (Field Officer):** Terima Tugas, Update Progress, Upload Foto Pekerjaan, Tanda Selesai.
4. **Super Admin (Command Center):** Monitoring Keseluruhan, Kelola OPD/Kategori, Backup, Log Aktivitas, Analitika Kinerja.

---

### 3. FITUR KUNCI & SPESIFIKASI MODUL
- **Beranda & Statistik Quick Menu:** Banner pengumuman, counter harian, menu cepat kategori, tombol SOS darurat.
- **Buat Laporan:** Upload Foto/Video, Deteksi Koordinat GPS Otomatis, Opsi Anonim, AI Klasifikasi Kategori.
- **Tracking Timeline:** 7 Tahapan Status (Dikirim → Verifikasi → Diproses → Petugas Menuju → Sedang Dikerjakan → Selesai → Dinilai).
- **Peta Laporan GIS:** Peta interaktif dengan marker berwarna (Merah = Baru, Kuning = Diproses, Hijau = Selesai) dan filter multi-kriteria.
- **Tombol Darurat (SOS):** Siren audio visualizer, penyiaran lokasi GPS real-time, hotline emergency dialer, dispatch log.
- **Chat Live Petugas:** Komunikasi dua arah antara pelapor dan petugas di lapangan.
- **Rating Pelayanan:** Penilaian bintang 1-5 dan komentar evaluasi publik.
`;

export const ERD_DOCUMENT = `
# ENTITY RELATIONSHIP DIAGRAM (ERD) & STRUKTUR DATABASE SIGAP v1.0

### TABEL UTAMA (SQL / RELATIONAL):

1. **users**
   - \`id\` (UUID, PK)
   - \`name\` (VARCHAR 100)
   - \`email\` (VARCHAR 100, UNIQUE)
   - \`phone\` (VARCHAR 20)
   - \`nik\` (VARCHAR 16, NULLABLE)
   - \`address\` (TEXT)
   - \`role\` (ENUM: 'masyarakat', 'admin', 'opd_officer', 'super_admin')
   - \`opd_id\` (UUID, FK -> opds.id, NULLABLE)
   - \`created_at\` (TIMESTAMP)

2. **reports**
   - \`id\` (UUID, PK)
   - \`report_number\` (VARCHAR 30, UNIQUE)
   - \`user_id\` (UUID, FK -> users.id)
   - \`category_id\` (UUID, FK -> categories.id)
   - \`title\` (VARCHAR 255)
   - \`description\` (TEXT)
   - \`is_anonymous\` (BOOLEAN, DEFAULT FALSE)
   - \`latitude\` (DECIMAL 10,8)
   - \`longitude\` (DECIMAL 11,8)
   - \`address\` (TEXT)
   - \`district\` (VARCHAR 100) -- Kecamatan
   - \`village\` (VARCHAR 100)  -- Kelurahan
   - \`status\` (ENUM: 'dikirim','verifikasi','diproses','petugas_menuju','sedang_dikerjakan','selesai','ditolak')
   - \`assigned_opd_id\` (UUID, FK -> opds.id, NULLABLE)
   - \`assigned_officer_id\` (UUID, FK -> users.id, NULLABLE)
   - \`estimated_completion\` (TIMESTAMP, NULLABLE)
   - \`created_at\` (TIMESTAMP)
   - \`updated_at\` (TIMESTAMP)

3. **report_images**
   - \`id\` (UUID, PK)
   - \`report_id\` (UUID, FK -> reports.id)
   - \`image_url\` (TEXT)
   - \`type\` (ENUM: 'before', 'progress', 'after')

4. **report_progress_history**
   - \`id\` (UUID, PK)
   - \`report_id\` (UUID, FK -> reports.id)
   - \`status\` (VARCHAR 50)
   - \`title\` (VARCHAR 200)
   - \`description\` (TEXT)
   - \`actor_id\` (UUID, FK -> users.id)
   - \`photo_url\` (TEXT, NULLABLE)
   - \`created_at\` (TIMESTAMP)

5. **report_comments**
   - \`id\` (UUID, PK)
   - \`report_id\` (UUID, FK -> reports.id)
   - \`user_id\` (UUID, FK -> users.id)
   - \`content\` (TEXT)
   - \`created_at\` (TIMESTAMP)

6. **ratings**
   - \`id\` (UUID, PK)
   - \`report_id\` (UUID, FK -> reports.id, UNIQUE)
   - \`user_id\` (UUID, FK -> users.id)
   - \`stars\` (INT 1-5)
   - \`comment\` (TEXT)
   - \`created_at\` (TIMESTAMP)

7. **emergency_logs**
   - \`id\` (UUID, PK)
   - \`user_id\` (UUID, FK -> users.id)
   - \`type\` (ENUM: 'ambulans','pemadam','polisi','bpbd','sar','satpol_pp')
   - \`latitude\` (DECIMAL 10,8)
   - \`longitude\` (DECIMAL 11,8)
   - \`address\` (TEXT)
   - \`status\` (ENUM: 'aktif','penanganan','selesai')
   - \`dispatched_unit\` (VARCHAR 100)
   - \`created_at\` (TIMESTAMP)

8. **opds**
   - \`id\` (UUID, PK)
   - \`name\` (VARCHAR 150)
   - \`code\` (VARCHAR 20)
   - \`head_name\` (VARCHAR 100)
   - \`phone\` (VARCHAR 20)
   - \`email\` (VARCHAR 100)

9. **categories**
   - \`id\` (UUID, PK)
   - \`name\` (VARCHAR 100)
   - \`icon\` (VARCHAR 50)
   - \`color\` (VARCHAR 20)
   - \`opd_default_id\` (UUID, FK -> opds.id)
`;

export const API_DOCUMENTATION = `
# DOKUMEN REST API SIGAP v1.0

**Base URL:** \`https://api.sigap.pemda.go.id/v1\`  
**Authentication:** Bearer Token (JWT)  

### 1. AUTENTIKASI
- \`POST /auth/register\` -> Registrasi akun masyarakat (Nama, Email, HP, Password, NIK)
- \`POST /auth/login\` -> Login Email/HP -> Output: JWT Token & User Profile
- \`POST /auth/otp/verify\` -> Verifikasi OTP No. HP
- \`GET  /auth/me\` -> Ambil data profil aktif

### 2. PELAPORAN (REPORTS)
- \`POST /reports\` -> Buat Laporan Baru (Multipart Form-Data: photos[], title, description, categoryId, latitude, longitude, address, isAnonymous)
- \`GET  /reports\` -> List Laporan (Query: ?status=...&category=...&district=...&page=1)
- \`GET  /reports/{id}\` -> Detail Laporan + Timeline + Komentar + Chat
- \`PUT  /reports/{id}/status\` -> (Admin/OPD) Update Status Laporan + Photo Proof
- \`POST /reports/{id}/assign\` -> (Admin) Disposisi Petugas OPD
- \`POST /reports/{id}/rate\` -> (Masyarakat) Beri Rating & Ulasan Selesai

### 3. TOMBOL DARURAT (EMERGENCY SOS)
- \`POST /emergency/trigger\` -> Aktivasi SOS (type, latitude, longitude, address)
- \`GET  /emergency/active\` -> List Kejadian Darurat Aktif (Command Center Admin)
- \`PUT  /emergency/{id}/status\` -> Update Status Penanganan Darurat

### 4. LIVE CHAT PETUGAS
- \`GET  /reports/{id}/chat\` -> Ambil Riwayat Chat Laporan
- \`POST /reports/{id}/chat\` -> Kirim Pesan / Foto ke Petugas

### 5. MASTER DATA & ANALITIK (ADMIN)
- \`GET  /master/categories\` -> Daftar Kategori Laporan
- \`GET  /master/opd\` -> Daftar Organisasi Perangkat Daerah
- \`GET  /admin/stats\` -> Ringkasan Statistik Laporan & Indeks Kepuasan
`;
