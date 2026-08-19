import { Report, Category, OPD, NewsItem, UserProfile, EmergencyLog, SystemAuditLog, NotificationItem } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'usr-101',
  name: 'Budi Santoso',
  email: 'budi.santoso@email.com',
  phone: '081234567890',
  nik: '3273011508920003',
  address: 'Jl. Dago No. 142, Kel. Lebak Siliwangi, Kec. Coblong',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  role: 'masyarakat',
};

export const ADMIN_USER: UserProfile = {
  id: 'usr-adm-01',
  name: 'Rina Wijaya, S.STP',
  email: 'admin.sigap@pemda.go.id',
  phone: '081122334455',
  address: 'Balaikota SIGAP Command Center',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  role: 'admin',
};

export const OPD_OFFICER_USER: UserProfile = {
  id: 'usr-opd-01',
  name: 'Hendra Gunawan',
  email: 'hendra@dinas-bmck.go.id',
  phone: '081399887766',
  address: 'Dinas Bina Marga & Cipta Karya',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
  role: 'opd_officer',
  opdId: 'opd-bmck',
  opdName: 'Dinas Bina Marga & Sumber Daya Air',
};

export const SUPER_ADMIN_USER: UserProfile = {
  id: 'usr-sa-01',
  name: 'Ir. Ahmad Zulkarnain, M.T.',
  email: 'superadmin.sigap@pemda.go.id',
  phone: '081100001111',
  address: 'Diskominfo / Command Center Utama',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
  role: 'super_admin',
};

export const CATEGORIES: Category[] = [
  { id: 'cat-jalan', name: 'Jalan Rusak', iconName: 'Road', color: '#1565C0', opdDefault: 'Dinas Bina Marga & Sumber Daya Air', description: 'Lubang jalan, trotoar rusak, aspal terkelupas' },
  { id: 'cat-banjir', name: 'Banjir', iconName: 'Waves', color: '#0288D1', opdDefault: 'BPBD & Dinas SDA', description: 'Luapan air, genangan tinggi, sungai tumpah' },
  { id: 'cat-sampah', name: 'Sampah', iconName: 'Trash2', color: '#2E7D32', opdDefault: 'Dinas Lingkungan Hidup', description: 'Penumpukan sampah, TPS liar, bau menyengat' },
  { id: 'cat-pohon', name: 'Pohon Tumbang', iconName: 'Trees', color: '#388E3C', opdDefault: 'Dinas Perumahan & Kawasan Permukiman', description: 'Pohon lapuk, dahan membahayakan, pohon roboh' },
  { id: 'cat-lampu', name: 'Lampu Jalan', iconName: 'Lightbulb', color: '#F57C00', opdDefault: 'Dinas Perhubungan', description: 'PJU mati, tiang miring, kabel menjuntai' },
  { id: 'cat-drainase', name: 'Selokan / Drainase', iconName: 'Droplets', color: '#0097A7', opdDefault: 'Dinas Bina Marga & Sumber Daya Air', description: 'Drainase tersumbat, sedimen tebal, selokan mampet' },
  { id: 'cat-kebakaran', name: 'Kebakaran', iconName: 'Flame', color: '#D32F2F', opdDefault: 'Dinas Pemadam Kebakaran & Penyelamatan', description: 'Ancaman atau kejadian kebakaran gedung/lahan' },
  { id: 'cat-bangunan', name: 'Bangunan Rusak', iconName: 'Building2', color: '#7B1FA2', opdDefault: 'Dinas Tata Ruang & Cipta Karya', description: 'Fasilitas umum rusak, tembok hampir roboh' },
  { id: 'cat-macet', name: 'Kemacetan / Lalin', iconName: 'Car', color: '#E65100', opdDefault: 'Dinas Perhubungan & Satpol PP', description: 'Traffic light mati, kemacetan parah, parkir liar' },
  { id: 'cat-hewan', name: 'Hewan Liar', iconName: 'Bug', color: '#5D4037', opdDefault: 'Dinas Ketahanan Pangan & Pertanian', description: 'Sarang tawon vespa, ular masuk rumah, anjing liar' },
  { id: 'cat-lainnya', name: 'Lainnya', iconName: 'HelpCircle', color: '#616161', opdDefault: 'Satpol PP / Bagian Umum', description: 'Gangguan ketertiban umum dan aspirasi publik lainnya' },
];

export const OPDS: OPD[] = [
  { id: 'opd-bmck', name: 'Dinas Bina Marga & Sumber Daya Air', code: 'DBMSDA', headName: 'Drs. H. Mulyadi', phone: '022-4203112', email: 'dbmsda@pemda.go.id', activeOfficerCount: 42, totalResolved: 1240, averageRating: 4.8, activeReportsCount: 8 },
  { id: 'opd-dlh', name: 'Dinas Lingkungan Hidup', code: 'DLH', headName: 'Hj. Ratna Sari, S.E.', phone: '022-7204481', email: 'dlh@pemda.go.id', activeOfficerCount: 35, totalResolved: 2150, averageRating: 4.7, activeReportsCount: 5 },
  { id: 'opd-dishub', name: 'Dinas Perusahaan & Perhubungan', code: 'DISHUB', headName: 'Asep Kusnadi, S.IP', phone: '022-5201928', email: 'dishub@pemda.go.id', activeOfficerCount: 28, totalResolved: 980, averageRating: 4.6, activeReportsCount: 4 },
  { id: 'opd-damkar', name: 'Dinas Pemadam Kebakaran & Penyelamatan', code: 'DAMKAR', headName: 'Drs. Bambang Supeno', phone: '022-113', email: 'damkar@pemda.go.id', activeOfficerCount: 60, totalResolved: 540, averageRating: 4.9, activeReportsCount: 2 },
  { id: 'opd-bpbd', name: 'Badan Penanggulangan Bencana Daerah', code: 'BPBD', headName: 'M. Ridwan, M.Si', phone: '022-7301122', email: 'bpbd@pemda.go.id', activeOfficerCount: 40, totalResolved: 310, averageRating: 4.9, activeReportsCount: 1 },
  { id: 'opd-satpolpp', name: 'Satuan Polisi Pamong Praja', code: 'SATPOLPP', headName: 'Drs. Herman Sutrisno', phone: '022-4231882', email: 'satpolpp@pemda.go.id', activeOfficerCount: 50, totalResolved: 1120, averageRating: 4.5, activeReportsCount: 6 },
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: 'rep-001',
    reportNumber: 'SIGAP-202607-001',
    userId: 'usr-101',
    userName: 'Budi Santoso',
    userPhone: '081234567890',
    title: 'Lubang Jalan Cukup Dalam Membahayakan Pengendara Motor',
    description: 'Terdapat lubang berdiameter sekitar 80cm dengan kedalaman 15cm di tengah jalan dekat persimpangan Dago. Sudah 3 pengendara motor terperosok saat hujan deras malam hari.',
    category: 'Jalan Rusak',
    categoryId: 'cat-jalan',
    photos: [
      'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&q=80&w=600'
    ],
    isAnonymous: false,
    latitude: -6.8915,
    longitude: 107.6107,
    address: 'Jl. Ir. H. Juanda No. 128, Dago',
    district: 'Coblong',
    village: 'Lebak Siliwangi',
    status: 'sedang_dikerjakan',
    assignedOpdId: 'opd-bmck',
    assignedOpdName: 'Dinas Bina Marga & Sumber Daya Air',
    assignedOfficerName: 'Hendra Gunawan (Tim Reaksi Cepat 02)',
    assignedOfficerPhone: '081399887766',
    estimatedCompletion: '2026-07-29 17:00',
    createdAt: '2026-07-28 08:30',
    updatedAt: '2026-07-28 14:15',
    progressHistory: [
      {
        id: 'prg-1',
        status: 'dikirim',
        title: 'Laporan Berhasil Diterima',
        description: 'Laporan dikirim oleh masyarakat melalui aplikasi SIGAP.',
        timestamp: '2026-07-28 08:30',
        actorName: 'Budi Santoso',
        actorRole: 'masyarakat',
      },
      {
        id: 'prg-2',
        status: 'verifikasi',
        title: 'Verifikasi Laporan Selesai',
        description: 'Laporan diverifikasi valid oleh Admin SIGAP dan diteruskan ke Dinas Bina Marga.',
        timestamp: '2026-07-28 09:10',
        actorName: 'Rina Wijaya, S.STP',
        actorRole: 'admin',
      },
      {
        id: 'prg-3',
        status: 'diproses',
        title: 'Penugasan Tim Lapangan',
        description: 'Disposisi ke Tim Reaksi Cepat 02 Dinas Bina Marga.',
        timestamp: '2026-07-28 10:00',
        actorName: 'Drs. H. Mulyadi',
        actorRole: 'admin',
      },
      {
        id: 'prg-4',
        status: 'petugas_menuju',
        title: 'Petugas Menuju Lokasi',
        description: 'Petugas Hendra Gunawan dan armada penambal aspal dingin meluncur ke TKP.',
        timestamp: '2026-07-28 13:00',
        actorName: 'Hendra Gunawan',
        actorRole: 'opd_officer',
      },
      {
        id: 'prg-5',
        status: 'sedang_dikerjakan',
        title: 'Pengerjaan Penambalan Jalan',
        description: 'Pembersihan lubang dan perataan material coldmix aspal sedang berlangsung.',
        timestamp: '2026-07-28 14:15',
        actorName: 'Hendra Gunawan',
        actorRole: 'opd_officer',
        photoUrl: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&q=80&w=600'
      }
    ],
    comments: [
      {
        id: 'cmt-1',
        userId: 'usr-adm-01',
        userName: 'Admin SIGAP',
        userRole: 'admin',
        content: 'Terima kasih Bapak Budi. Laporan telah diverifikasi dan diprioritaskan karena berada di akses utama.',
        timestamp: '2026-07-28 09:12',
      },
      {
        id: 'cmt-2',
        userId: 'usr-opd-01',
        userName: 'Hendra Gunawan (Bina Marga)',
        userRole: 'opd_officer',
        content: 'Tim kami sudah di lokasi dengan material aspal dingin. Mohon para pengguna jalan berhati-hati.',
        timestamp: '2026-07-28 14:20',
      }
    ]
  },
  {
    id: 'rep-002',
    reportNumber: 'SIGAP-202607-002',
    userId: 'usr-102',
    userName: 'Siti Aminah',
    userPhone: '081566778899',
    title: 'Penumpukan Sampah di Depan Pasarkaliki Tidak Diangkut 3 Hari',
    description: 'Volume sampah rumah tangga dan pedagang menumpuk hingga memakan setengah bahu jalan. Mengeluarkan bau tidak sedap dan mengganggu pejalan kaki.',
    category: 'Sampah',
    categoryId: 'cat-sampah',
    photos: [
      'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=600'
    ],
    isAnonymous: false,
    latitude: -6.9147,
    longitude: 107.6025,
    address: 'Jl. Pasirkaliki No. 88, Cicendo',
    district: 'Cicendo',
    village: 'Pasirkaliki',
    status: 'selesai',
    assignedOpdId: 'opd-dlh',
    assignedOpdName: 'Dinas Lingkungan Hidup',
    assignedOfficerName: 'Agus Triono (Armada Truk DLH 05)',
    createdAt: '2026-07-27 16:00',
    updatedAt: '2026-07-28 11:30',
    progressHistory: [
      {
        id: 'prg-201',
        status: 'dikirim',
        title: 'Laporan Diterima',
        description: 'Diterima dari aplikasi warga.',
        timestamp: '2026-07-27 16:00',
        actorName: 'Siti Aminah',
        actorRole: 'masyarakat',
      },
      {
        id: 'prg-202',
        status: 'selesai',
        title: 'Sampah Berhasil Diangkut dan Area Disemprot Disinfektan',
        description: 'Armada truk sampah DLH telah mengangkut seluruh volume sampah dan membersihkan bahu jalan.',
        timestamp: '2026-07-28 11:30',
        actorName: 'Agus Triono',
        actorRole: 'opd_officer',
        photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600'
      }
    ],
    comments: [],
    rating: {
      stars: 5,
      comment: 'Sangat cepat merespons! Pagi-pagi truk DLH langsung datang dan jalanan kembali bersih. Terima kasih SIGAP!',
      createdAt: '2026-07-28 12:05'
    }
  },
  {
    id: 'rep-003',
    reportNumber: 'SIGAP-202607-003',
    userId: 'usr-103',
    userName: 'Rian Febrian',
    userPhone: '081988776655',
    title: 'Pohon Lapuk Miring Nyaris Tumbang Mengenai Kabel PLN',
    description: 'Dahan pohon mahoni tua miring 45 derajat ke arah jalan raya setelah angin kencang tadi sore. Sangat rawan tumbang menimpa angkutan umum.',
    category: 'Pohon Tumbang',
    categoryId: 'cat-pohon',
    photos: [
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
    ],
    isAnonymous: false,
    latitude: -6.9038,
    longitude: 107.6186,
    address: 'Jl. Riau No. 45, Cibeunying Kaler',
    district: 'Sumur Bandung',
    village: 'Merdeka',
    status: 'verifikasi',
    createdAt: '2026-07-28 19:10',
    updatedAt: '2026-07-28 19:30',
    progressHistory: [
      {
        id: 'prg-301',
        status: 'dikirim',
        title: 'Laporan Diterima',
        description: 'Laporan dalam antrean verifikasi.',
        timestamp: '2026-07-28 19:10',
        actorName: 'Rian Febrian',
        actorRole: 'masyarakat',
      }
    ],
    comments: []
  },
  {
    id: 'rep-004',
    reportNumber: 'SIGAP-202607-004',
    userId: 'usr-104',
    userName: 'Warga Anonim',
    userPhone: '081211112222',
    title: 'Lampu PJU Padam Sepanjang 300 Meter di Jl. R.A.A. Martanegara',
    description: 'Kondisi jalan sangat gelap di malam hari, berpotensi memicu tindak kejahatan dan kecelakaan lalu lintas.',
    category: 'Lampu Jalan',
    categoryId: 'cat-lampu',
    photos: [
      'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&q=80&w=600'
    ],
    isAnonymous: true,
    latitude: -6.9322,
    longitude: 107.6251,
    address: 'Jl. R.A.A. Martanegara, Turangga',
    district: 'Lengkong',
    village: 'Turangga',
    status: 'diproses',
    assignedOpdId: 'opd-dishub',
    assignedOpdName: 'Dinas Perusahaan & Perhubungan',
    createdAt: '2026-07-28 17:45',
    updatedAt: '2026-07-28 18:20',
    progressHistory: [
      {
        id: 'prg-401',
        status: 'dikirim',
        title: 'Laporan Diterima',
        description: 'Laporan anonim dikirim.',
        timestamp: '2026-07-28 17:45',
        actorName: 'Masyarakat',
        actorRole: 'masyarakat',
      },
      {
        id: 'prg-402',
        status: 'diproses',
        title: 'Diteruskan ke Technisi PJU Dishub',
        description: 'Jadwal perbaikan komponen MCB atau penggantian bohlam LED.',
        timestamp: '2026-07-28 18:20',
        actorName: 'Admin SIGAP',
        actorRole: 'admin',
      }
    ],
    comments: []
  }
];

export const EMERGENCY_LOGS: EmergencyLog[] = [
  {
    id: 'emg-001',
    userId: 'usr-101',
    userName: 'Budi Santoso',
    userPhone: '081234567890',
    type: 'ambulans',
    typeLabel: 'Darurat Medis / Ambulans',
    latitude: -6.8915,
    longitude: 107.6107,
    address: 'Jl. Ir. H. Juanda No. 128 (Dekat Simpang Dago)',
    timestamp: '2026-07-28 20:15',
    status: 'penanganan',
    dispatchedUnit: 'Ambulans PSC 119 Unit 03',
    notes: 'Kecelakaan tunggal sepeda motor, membutuhkan evakuasi medis segera.'
  },
  {
    id: 'emg-002',
    userId: 'usr-205',
    userName: 'Dewi Lestari',
    userPhone: '081777888999',
    type: 'pemadam',
    typeLabel: 'Kebakaran',
    latitude: -6.9211,
    longitude: 107.6072,
    address: 'Jl. Kebon Jati No. 12, Kel. Kebon Jeruk',
    timestamp: '2026-07-28 18:05',
    status: 'selesai',
    dispatchedUnit: '3 Unit Pancar Damkar Mako Pusat',
    notes: 'Korsleting listrik di ruko kosong. Api berhasil dipadamkan dalam 25 menit.'
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Pemerintah Daerah Luncurkan Tim Reaksi Cepat Perbaikan Jalan 24 Jam via SIGAP',
    category: 'Infrastruktur',
    summary: 'Masyarakat kini dapat melaporkan jalan berlubang dan langsung ditangani dalam kurun waktu kurang dari 24 jam oleh Tim Reaksi Cepat.',
    content: 'Dalam upaya meningkatkan keselamatan berkendara dan kenyamanan masyarakat, Pemerintah Daerah meresmikan integrasi Tim Reaksi Cepat (TRC) Bina Marga dengan aplikasi SIGAP. Setiap laporan jalan rusak yang terverifikasi akan langsung ditandai pada Peta Digital GIS dan didisposisikan ke armada terdekat.',
    date: '28 Juli 2026',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800',
    author: 'Humas Pemda',
    isImportant: true,
  },
  {
    id: 'news-2',
    title: 'Waspada Cuaca Ekstrem: Tombol Darurat SOS SIGAP Terhubung Langsung ke BPBD & Damkar',
    category: 'Tanggap Bencana',
    summary: 'Gunakan fitur Tombol Darurat (SOS) untuk penanganan instan situasi kritis seperti pohon tumbang, banjir dadakan, atau medis emergency.',
    content: 'BMKG memprakirakan potensi hujan lebat disertai angin kencang di wilayah perkotaan. Warga dihimbau memanfaatkan Tombol Darurat SOS pada aplikasi SIGAP yang membagikan koordinat GPS secara akurat ke Command Center BPBD dan Dinas Pemadam Kebakaran.',
    date: '27 Juli 2026',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    author: 'Pusdalops BPBD',
    isImportant: true,
  },
  {
    id: 'news-3',
    title: 'Capaian Pelayanan Publik Triwulan II: 94.2% Laporan Berhasil Diselesaikan',
    category: 'Transparansi',
    summary: 'Sebanyak 3.420 laporan masyarakat telah dituntaskan oleh OPD teknis dengan indeks kepuasan masyarakat mencapai 4.8 dari 5.0.',
    content: 'Laporan kinerja pelayanan publik menunjukkan peningkatan signifikan setelah penerapan sistem penilaian bintang 5 dan tracking transparansi real-time.',
    date: '25 Juli 2026',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    author: 'Diskominfo',
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    userId: 'usr-101',
    title: 'Update Progress Laporan Jalan Rusak',
    message: 'Laporan SIGAP-202607-001 Anda sedang dikerjakan oleh Hendra Gunawan (Tim Reaksi Cepat 02).',
    reportId: 'rep-001',
    timestamp: '2026-07-28 14:15',
    isRead: false,
    type: 'status_update',
  },
  {
    id: 'notif-2',
    userId: 'usr-101',
    title: 'Pesan Baru dari Petugas',
    message: 'Hendra Gunawan: Tim kami sudah di lokasi dengan material aspal dingin.',
    reportId: 'rep-001',
    timestamp: '2026-07-28 14:20',
    isRead: false,
    type: 'chat',
  },
  {
    id: 'notif-3',
    userId: 'usr-101',
    title: 'Disposisi Laporan Disetujui',
    message: 'Laporan Anda #SIGAP-202607-001 telah diverifikasi oleh Admin dan diteruskan ke Dinas Bina Marga.',
    reportId: 'rep-001',
    timestamp: '2026-07-28 09:10',
    isRead: true,
    type: 'status_update',
  }
];

export const AUDIT_LOGS: SystemAuditLog[] = [
  { id: 'log-1', timestamp: '2026-07-28 20:15:22', actor: 'Budi Santoso', role: 'Masyarakat', action: 'EMERGENCY_SOS_TRIGGER', details: 'Aktivasi SOS Jenis: Ambulans di (-6.8915, 107.6107)', ipAddress: '180.252.112.4' },
  { id: 'log-2', timestamp: '2026-07-28 14:15:02', actor: 'Hendra Gunawan', role: 'Petugas OPD', action: 'UPDATE_REPORT_STATUS', details: 'Mengubah status SIGAP-202607-001 menjadi sedang_dikerjakan', ipAddress: '10.12.4.88' },
  { id: 'log-3', timestamp: '2026-07-28 09:10:45', actor: 'Rina Wijaya, S.STP', role: 'Admin', action: 'VERIFY_REPORT', details: 'Verifikasi & Disposisi SIGAP-202607-001 ke opd-bmck', ipAddress: '10.12.1.15' },
  { id: 'log-4', timestamp: '2026-07-28 08:30:11', actor: 'Budi Santoso', role: 'Masyarakat', action: 'CREATE_REPORT', details: 'Membuat laporan baru category: Jalan Rusak', ipAddress: '180.252.112.4' },
];
