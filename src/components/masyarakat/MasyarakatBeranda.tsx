import React from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/initialData';
import { 
  Siren, 
  PlusCircle, 
  FileText, 
  Clock, 
  CheckCircle2, 
  Newspaper, 
  ChevronRight, 
  Sparkles,
  MapPin,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export const MasyarakatBeranda: React.FC = () => {
  const { 
    reports, 
    newsItems, 
    setIsCreateReportOpen, 
    setIsSosModalOpen, 
    setSelectedReportId,
    setCitizenTab
  } = useApp();

  const totalToday = reports.filter(r => r.createdAt.includes('2026-07-28')).length;
  const inProgress = reports.filter(r => ['diproses', 'petugas_menuju', 'sedang_dikerjakan'].includes(r.status)).length;
  const completed = reports.filter(r => r.status === 'selesai').length;

  return (
    <div className="space-y-4 pb-20">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-800 text-white p-4 sm:p-5 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold bg-white/20 text-blue-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Layanan Publik Terpadu
            </span>
            <h2 className="font-extrabold text-lg sm:text-xl text-white mt-1">
              Selamat Datang di SIGAP
            </h2>
            <p className="text-xs text-blue-100/90 max-w-sm mt-0.5">
              Laporkan permasalahan lingkungan Anda, pantau respon petugas secara real-time, dan gunakan SOS saat darurat.
            </p>
          </div>

          <button
            onClick={() => setIsSosModalOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-red-900/30 flex items-center gap-2 animate-pulse transition shrink-0"
          >
            <Siren className="w-4 h-4" /> Tombol Darurat SOS
          </button>
        </div>
      </div>

      {/* Daily Statistics Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-slate-400 text-[10px] font-bold uppercase">Laporan Hari Ini</span>
          <span className="text-lg font-black text-blue-600 mt-0.5">{totalToday + 3}</span>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-slate-400 text-[10px] font-bold uppercase">Sedang Diproses</span>
          <span className="text-lg font-black text-amber-500 mt-0.5">{inProgress}</span>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-slate-400 text-[10px] font-bold uppercase">Selesai Dikerjakan</span>
          <span className="text-lg font-black text-emerald-600 mt-0.5">{completed + 120}</span>
        </div>
      </div>

      {/* Primary Action Button */}
      <button
        onClick={() => setIsCreateReportOpen(true)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm py-3.5 px-4 rounded-2xl shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition transform active:scale-98"
      >
        <PlusCircle className="w-5 h-5" /> Buat Laporan Lapor Sekarang
      </button>

      {/* Quick Menu Categories (Requirement 5.2) */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">
            Menu Cepat Kategori Laporan
          </h3>
          <span className="text-[10px] text-slate-400 font-semibold">11 Kategori Layanan</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-1">
          {CATEGORIES.slice(0, 8).map(cat => (
            <button
              key={cat.id}
              onClick={() => setIsCreateReportOpen(true)}
              className="flex flex-col items-center text-center p-2 rounded-xl hover:bg-slate-50 transition group"
            >
              <div 
                style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
                className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold mb-1.5 group-hover:scale-110 transition shadow-sm"
              >
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-slate-700 leading-tight line-clamp-2">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* News & Announcements Section */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Newspaper className="w-4 h-4 text-blue-600" /> Berita & Pengumuman
          </h3>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {newsItems.map(news => (
            <div 
              key={news.id} 
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 min-w-[260px] max-w-[280px] shrink-0 flex flex-col justify-between"
            >
              <div>
                <img src={news.imageUrl} alt={news.title} className="w-full h-28 object-cover rounded-xl mb-2" />
                <span className="text-[9px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">
                  {news.category}
                </span>
                <h4 className="font-bold text-slate-800 text-xs mt-1 line-clamp-2 leading-snug">{news.title}</h4>
                <p className="text-slate-500 text-[11px] mt-1 line-clamp-2">{news.summary}</p>
              </div>
              <div className="text-[10px] text-slate-400 mt-2 font-medium flex justify-between items-center pt-2 border-t border-slate-100">
                <span>{news.author}</span>
                <span>{news.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Public Feed */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-500" /> Laporan Terbaru Masyarakat
          </h3>
          <button 
            onClick={() => setCitizenTab('riwayat')}
            className="text-blue-600 text-[11px] font-bold hover:underline flex items-center gap-0.5"
          >
            Lihat Semua <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {reports.slice(0, 3).map(rep => (
            <div 
              key={rep.id} 
              onClick={() => setSelectedReportId(rep.id)}
              className="py-3 first:pt-0 last:pb-0 cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold text-slate-400">{rep.reportNumber} • {rep.category}</span>
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                  rep.status === 'selesai' ? 'bg-emerald-100 text-emerald-800' :
                  ['diproses','petugas_menuju','sedang_dikerjakan'].includes(rep.status) ? 'bg-amber-100 text-amber-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {rep.status.replace('_', ' ')}
                </span>
              </div>
              <h4 className="font-bold text-slate-800 text-xs">{rep.title}</h4>
              <p className="text-slate-500 text-[11px] line-clamp-1 mt-0.5">{rep.address}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
