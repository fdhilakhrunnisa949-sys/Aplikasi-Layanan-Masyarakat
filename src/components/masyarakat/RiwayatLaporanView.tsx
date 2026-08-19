import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ReportStatus } from '../../types';
import { FileText, MapPin, Calendar, ChevronRight, Clock, Star, Search } from 'lucide-react';

export const RiwayatLaporanView: React.FC = () => {
  const { reports, setSelectedReportId, currentUser } = useApp();
  const [filter, setFilter] = useState<'semua' | 'proses' | 'selesai' | 'ditolak'>('semua');
  const [search, setSearch] = useState('');

  const myReports = reports.filter(r => {
    // Show all or filtered
    if (filter === 'proses') return ['dikirim', 'verifikasi', 'diproses', 'petugas_menuju', 'sedang_dikerjakan'].includes(r.status);
    if (filter === 'selesai') return r.status === 'selesai';
    if (filter === 'ditolak') return r.status === 'ditolak';
    return true;
  }).filter(r => {
    if (!search) return true;
    return r.title.toLowerCase().includes(search.toLowerCase()) || r.reportNumber.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-4 pb-20">
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" /> Riwayat Laporan Publik
          </h2>
          <span className="text-xs font-bold text-slate-500">{myReports.length} Laporan</span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nomor laporan atau judul..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Status Filter Tabs (Section 5.11) */}
        <div className="grid grid-cols-4 gap-1.5 text-xs font-bold">
          <button
            onClick={() => setFilter('semua')}
            className={`py-2 rounded-xl border text-center transition ${
              filter === 'semua' ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('proses')}
            className={`py-2 rounded-xl border text-center transition ${
              filter === 'proses' ? 'bg-amber-500 text-white border-amber-500' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Diproses
          </button>
          <button
            onClick={() => setFilter('selesai')}
            className={`py-2 rounded-xl border text-center transition ${
              filter === 'selesai' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Selesai
          </button>
          <button
            onClick={() => setFilter('ditolak')}
            className={`py-2 rounded-xl border text-center transition ${
              filter === 'ditolak' ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Ditolak
          </button>
        </div>
      </div>

      {/* Report Items List */}
      <div className="space-y-3">
        {myReports.length === 0 ? (
          <div className="bg-white p-8 text-center text-slate-400 text-xs rounded-2xl border border-slate-200">
            Tidak ditemukan laporan dengan kriteria ini.
          </div>
        ) : (
          myReports.map(rep => (
            <div 
              key={rep.id} 
              onClick={() => setSelectedReportId(rep.id)}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold text-blue-600">{rep.reportNumber}</span>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                  rep.status === 'selesai' ? 'bg-emerald-100 text-emerald-800' :
                  ['diproses','petugas_menuju','sedang_dikerjakan'].includes(rep.status) ? 'bg-amber-100 text-amber-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {rep.status.replace('_', ' ')}
                </span>
              </div>

              <h3 className="font-bold text-slate-800 text-xs leading-snug">{rep.title}</h3>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> {rep.address}
                </span>
                <span className="flex items-center gap-1 font-semibold text-blue-600">
                  Lihat Detail <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
