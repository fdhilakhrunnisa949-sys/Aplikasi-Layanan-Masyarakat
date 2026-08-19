import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OPDS, CATEGORIES } from '../../data/initialData';
import { ReportStatus } from '../../types';
import { PetaLaporanView } from '../common/PetaLaporanView';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Star, 
  FileText, 
  Users, 
  Building2, 
  MapPin, 
  BarChart3, 
  ShieldCheck, 
  Send,
  Eye,
  Filter,
  Check,
  X
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    reports, 
    adminTab, 
    setAdminTab, 
    setSelectedReportId, 
    updateReportStatus, 
    assignOpdToReport,
    auditLogs 
  } = useApp();

  const [assigningReportId, setAssigningReportId] = useState<string | null>(null);
  const [selectedOpdId, setSelectedOpdId] = useState(OPDS[0].id);

  // Metrics (Section 6)
  const totalReports = reports.length;
  const todayReports = reports.filter(r => r.createdAt.includes('2026-07-28')).length;
  const inProgressReports = reports.filter(r => ['diproses', 'petugas_menuju', 'sedang_dikerjakan'].includes(r.status)).length;
  const completedReports = reports.filter(r => r.status === 'selesai').length;
  
  const ratedReports = reports.filter(r => r.rating);
  const avgRating = ratedReports.length > 0 
    ? (ratedReports.reduce((acc, r) => acc + (r.rating?.stars || 0), 0) / ratedReports.length).toFixed(1)
    : '4.8';

  // Chart Data
  const weeklyData = [
    { day: 'Sen', laporan: 18, selesai: 15 },
    { day: 'Sel', laporan: 24, selesai: 20 },
    { day: 'Rab', laporan: 32, selesai: 28 },
    { day: 'Kam', laporan: 21, selesai: 19 },
    { day: 'Jum', laporan: 29, selesai: 25 },
    { day: 'Sab', laporan: 15, selesai: 14 },
    { day: 'Min', laporan: 12, selesai: 12 },
  ];

  const categoryPieData = CATEGORIES.slice(0, 5).map((cat, idx) => ({
    name: cat.name,
    value: reports.filter(r => r.category === cat.name).length + (idx * 3 + 2),
    color: cat.color
  }));

  const handleConfirmAssign = () => {
    if (!assigningReportId) return;
    const opdObj = OPDS.find(o => o.id === selectedOpdId);
    if (!opdObj) return;

    assignOpdToReport(assigningReportId, opdObj.id, opdObj.name, 'Tim Reaksi Cepat ' + opdObj.code, opdObj.phone);
    setAssigningReportId(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 space-y-6">
      
      {/* Admin Sub-Header Menu Tabs */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-2 overflow-x-auto text-xs font-bold">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setAdminTab('dashboard')}
            className={`px-3.5 py-2 rounded-xl transition ${adminTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setAdminTab('laporan')}
            className={`px-3.5 py-2 rounded-xl transition ${adminTab === 'laporan' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Kelola Laporan ({reports.filter(r => r.status === 'verifikasi' || r.status === 'dikirim').length} Antrean)
          </button>
          <button
            onClick={() => setAdminTab('peta')}
            className={`px-3.5 py-2 rounded-xl transition ${adminTab === 'peta' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Peta Sebaran GIS
          </button>
          <button
            onClick={() => setAdminTab('petugas')}
            className={`px-3.5 py-2 rounded-xl transition ${adminTab === 'petugas' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            OPD & Petugas
          </button>
          <button
            onClick={() => setAdminTab('statistik')}
            className={`px-3.5 py-2 rounded-xl transition ${adminTab === 'statistik' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Statistik & Analitika
          </button>
          <button
            onClick={() => setAdminTab('audit')}
            className={`px-3.5 py-2 rounded-xl transition ${adminTab === 'audit' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Log Aktivitas Sistem
          </button>
        </div>
      </div>

      {adminTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Total Laporan</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">{totalReports + 120}</span>
              <span className="text-[10px] text-emerald-600 font-bold mt-1 block">↑ +12.4% Bulan ini</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Laporan Hari Ini</span>
              <span className="text-2xl font-black text-blue-600 mt-1 block">{todayReports + 8}</span>
              <span className="text-[10px] text-blue-500 font-bold mt-1 block">Aktif Real-time</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Sedang Diproses</span>
              <span className="text-2xl font-black text-amber-500 mt-1 block">{inProgressReports}</span>
              <span className="text-[10px] text-amber-600 font-bold mt-1 block">Oleh Petugas OPD</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Tuntas / Selesai</span>
              <span className="text-2xl font-black text-emerald-600 mt-1 block">{completedReports + 98}</span>
              <span className="text-[10px] text-emerald-600 font-bold mt-1 block">Sesuai SLA</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm col-span-2 md:col-span-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">Rating Pelayanan</span>
              <span className="text-2xl font-black text-amber-500 mt-1 flex items-center gap-1">
                {avgRating} <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
              </span>
              <span className="text-[10px] text-slate-500 font-bold mt-1 block">Indeks Kepuasan Publik</span>
            </div>
          </div>

          {/* Charts Row (Section 6 Requirements) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weekly Bar Chart */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-4 flex items-center justify-between">
                <span>Grafik Tren Laporan Mingguan vs Penyelesaian</span>
                <span className="text-[10px] text-slate-400 font-normal">Minggu Ini (22 - 28 Juli 2026)</span>
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" fontSize={11} />
                    <YAxis fontSize={11} />
                    <Tooltip />
                    <Bar dataKey="laporan" name="Laporan Masuk" fill="#1565C0" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="selesai" name="Selesai Dikerjakan" fill="#2E7D32" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Pie Chart */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-4">
                Komposisi Laporan per Kategori
              </h3>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70}>
                      {categoryPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1 mt-2 text-[11px]">
                {categoryPieData.map((c, idx) => (
                  <div key={idx} className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: c.color }} />
                      {c.name}
                    </span>
                    <span className="font-bold text-slate-800">{c.value} Laporan</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Verification & Dispatch Queue */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" /> Antrean Laporan Baru Perlu Verifikasi & Disposisi
              </h3>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {reports.filter(r => ['dikirim', 'verifikasi'].includes(r.status)).length === 0 ? (
                <div className="p-6 text-center text-slate-400">Tidak ada antrean laporan pending verifikasi.</div>
              ) : (
                reports.filter(r => ['dikirim', 'verifikasi'].includes(r.status)).map(rep => (
                  <div key={rep.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-blue-600">{rep.reportNumber}</span>
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold text-[10px]">{rep.category}</span>
                        <span className="text-[10px] text-slate-400">• {rep.createdAt}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm">{rep.title}</h4>
                      <p className="text-slate-500 text-[11px] mt-0.5">{rep.address}, Kec. {rep.district}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setSelectedReportId(rep.id)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center gap-1 transition"
                      >
                        <Eye className="w-3.5 h-3.5" /> Detail
                      </button>
                      <button
                        onClick={() => setAssigningReportId(rep.id)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-1 transition shadow"
                      >
                        <Send className="w-3.5 h-3.5" /> Disposisi OPD
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Map Tab */}
      {adminTab === 'peta' && <PetaLaporanView />}

      {/* OPD & Officers Tab */}
      {adminTab === 'petugas' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
            Daftar Organisasi Perangkat Daerah (OPD) & Armada Lapangan
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {OPDS.map(opd => (
              <div key={opd.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded text-[10px]">{opd.code}</span>
                  <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                    ★ {opd.averageRating}
                  </span>
                </div>

                <h4 className="font-extrabold text-slate-800 text-sm leading-snug">{opd.name}</h4>
                <p className="text-slate-500 text-xs">Kepala OPD: {opd.headName}</p>

                <div className="pt-2 border-t border-slate-200 text-[11px] space-y-1 text-slate-600">
                  <div className="flex justify-between">
                    <span>Petugas Lapangan Aktif:</span>
                    <span className="font-bold text-slate-800">{opd.activeOfficerCount} Personel</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Laporan Tuntas:</span>
                    <span className="font-bold text-emerald-600">{opd.totalResolved} Laporan</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Laporan Aktif Ditangani:</span>
                    <span className="font-bold text-amber-600">{opd.activeReportsCount} Pekerjaan</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Audit Log Tab */}
      {adminTab === 'audit' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-xs">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider">
            Audit Log Aktivitas Sistem & Pengguna
          </h3>

          <div className="divide-y divide-slate-100">
            {auditLogs.map(log => (
              <div key={log.id} className="py-2.5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-slate-800">{log.action}</div>
                  <div className="text-slate-500 text-[11px]">{log.details}</div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-semibold text-slate-700 block">{log.actor} ({log.role})</span>
                  <span className="text-[10px] text-slate-400">{log.timestamp} • IP: {log.ipAddress}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OPD Assignment Modal */}
      {assigningReportId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-base">Disposisi Laporan ke OPD Teknis</h3>
            <p className="text-xs text-slate-500">Pilih Dinas/OPD penanggung jawab untuk penanganan langsung di lapangan.</p>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 text-xs block">Pilih OPD Teknis:</label>
              <select
                value={selectedOpdId}
                onChange={(e) => setSelectedOpdId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-xs text-slate-800 outline-none"
              >
                {OPDS.map(opd => (
                  <option key={opd.id} value={opd.id}>{opd.name} ({opd.code})</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 text-xs font-bold">
              <button
                onClick={() => setAssigningReportId(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmAssign}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow"
              >
                Kirim Disposisi
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
