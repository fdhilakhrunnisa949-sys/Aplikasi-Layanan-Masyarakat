import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/initialData';
import { Filter, MapPin, Search, Calendar, ChevronRight } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

export const PetaLaporanView: React.FC = () => {
  const { reports, setSelectedReportId } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('semua');
  const [selectedStatus, setSelectedStatus] = useState<string>('semua');
  const [activeReport, setActiveReport] = useState<any>(null);

  const districts = Array.from(new Set(reports.map(r => r.district))).filter(Boolean);

  const filteredReports = reports.filter(r => {
    if (selectedCategory !== 'semua' && r.category !== selectedCategory) return false;
    if (selectedDistrict !== 'semua' && r.district !== selectedDistrict) return false;
    if (selectedStatus !== 'semua') {
      if (selectedStatus === 'baru' && !['dikirim', 'verifikasi'].includes(r.status)) return false;
      if (selectedStatus === 'proses' && !['diproses', 'petugas_menuju', 'sedang_dikerjakan'].includes(r.status)) return false;
      if (selectedStatus === 'selesai' && r.status !== 'selesai') return false;
    }
    return true;
  });

  const getMarkerColor = (status: string) => {
    if (['dikirim', 'verifikasi'].includes(status)) return 'bg-red-500 text-white border-red-700';
    if (['diproses', 'petugas_menuju', 'sedang_dikerjakan'].includes(status)) return 'bg-amber-500 text-white border-amber-700';
    if (status === 'selesai') return 'bg-emerald-500 text-white border-emerald-700';
    return 'bg-slate-500 text-white border-slate-700';
  };

  return (
    <div className="flex flex-col h-full bg-slate-100 relative overflow-hidden">
      {/* Top Filter Bar */}
      <div className="bg-white p-3 shadow-md border-b border-slate-200 z-10 space-y-2">
        <div className="flex items-center justify-between">
          <div className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-blue-600" />
            Peta Persebaran Laporan GIS
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> Baru ({reports.filter(r => ['dikirim','verifikasi'].includes(r.status)).length})
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Diproses ({reports.filter(r => ['diproses','petugas_menuju','sedang_dikerjakan'].includes(r.status)).length})
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Selesai ({reports.filter(r => r.status === 'selesai').length})
            </span>
          </div>
        </div>

        {/* Filter Selectors */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-700 font-medium"
          >
            <option value="semua">Semua Kategori</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>

          <select 
            value={selectedDistrict} 
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-700 font-medium"
          >
            <option value="semua">Semua Kecamatan</option>
            {districts.map(d => <option key={d} value={d}>Kec. {d}</option>)}
          </select>

          <select 
            value={selectedStatus} 
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-700 font-medium"
          >
            <option value="semua">Semua Status</option>
            <option value="baru">Merah (Baru)</option>
            <option value="proses">Kuning (Diproses)</option>
            <option value="selesai">Hijau (Selesai)</option>
          </select>
        </div>
      </div>

      {/* Interactive Map Visualizer */}
      <div className="flex-1 relative bg-slate-200 overflow-hidden">
        {/* Map Canvas Background Grid Simulation with Map Markers */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
        
        {/* Vector City Roads Background Representation */}
        <svg className="absolute inset-0 w-full h-full stroke-slate-300/80 stroke-[2] fill-none pointer-events-none">
          <path d="M0 100 Q 200 120 400 80 T 800 150" />
          <path d="M100 0 Q 150 300 220 600" />
          <path d="M300 0 Q 280 250 380 600" />
          <path d="M0 350 L 800 320" />
          <path d="M0 480 Q 300 500 800 450" />
        </svg>

        {/* City Coordinates Simulation Map Board */}
        <div className="relative w-full h-full p-4">
          {filteredReports.map((report, idx) => {
            // Map GPS coords to percentage relative bounds
            const topPct = 20 + ((idx * 23 + report.latitude * -10) % 65);
            const leftPct = 15 + ((idx * 27 + report.longitude * 10) % 70);

            return (
              <div 
                key={report.id}
                onClick={() => setActiveReport(report)}
                style={{ top: `${topPct}%`, left: `${leftPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-125 z-20 group"
              >
                {/* Marker Pin */}
                <div className={`p-2 rounded-full shadow-lg border-2 flex items-center justify-center font-bold text-xs ${getMarkerColor(report.status)} animate-bounce`}>
                  <MapPin className="w-4 h-4" />
                </div>
                
                {/* Tooltip on Hover */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-48 bg-slate-900 text-white text-[11px] p-2 rounded-lg shadow-xl z-30 pointer-events-none">
                  <div className="font-bold truncate">{report.title}</div>
                  <div className="text-slate-300 text-[10px]">{report.address}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Marker Drawer */}
        {activeReport && (
          <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl shadow-2xl p-4 border border-slate-200 z-30 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  ['dikirim','verifikasi'].includes(activeReport.status) ? 'bg-red-100 text-red-700' :
                  ['diproses','petugas_menuju','sedang_dikerjakan'].includes(activeReport.status) ? 'bg-amber-100 text-amber-700' :
                  'bg-emerald-100 text-emerald-700'
                }`}>
                  {activeReport.status.replace('_', ' ')}
                </span>
                <h4 className="font-bold text-slate-800 text-sm mt-1">{activeReport.title}</h4>
              </div>
              <button 
                onClick={() => setActiveReport(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-slate-600 text-xs line-clamp-2 mb-3">{activeReport.description}</p>
            
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-medium">Kec. {activeReport.district} • {activeReport.category}</span>
              <button
                onClick={() => {
                  setSelectedReportId(activeReport.id);
                  setActiveReport(null);
                }}
                className="bg-blue-600 text-white px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 hover:bg-blue-700 transition"
              >
                Lihat Detail <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
