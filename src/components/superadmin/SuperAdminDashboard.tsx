import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OPDS, CATEGORIES } from '../../data/initialData';
import { 
  ShieldCheck, 
  Database, 
  Server, 
  Cpu, 
  HardDrive, 
  Users, 
  Building2, 
  Settings, 
  CheckCircle, 
  Download,
  Activity,
  Layers
} from 'lucide-react';

export const SuperAdminDashboard: React.FC = () => {
  const { reports, auditLogs, emergencyLogs } = useApp();
  const [isBackupDone, setIsBackupDone] = useState(false);

  const handleBackup = () => {
    setIsBackupDone(true);
    setTimeout(() => setIsBackupDone(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 space-y-6 text-xs">
      
      {/* Super Admin Top Command Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-slate-900 to-slate-950 p-5 rounded-2xl border border-purple-500/30 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="bg-purple-500/20 text-purple-300 font-extrabold px-2.5 py-0.5 rounded text-[10px] uppercase border border-purple-400/30">
            Super Admin Command Center
          </span>
          <h2 className="font-black text-xl text-white mt-1">SISTEM INTEGRASI SIGAP REGIONAL</h2>
          <p className="text-slate-400 text-xs">Pusat Pengendalian Data Pelayanan Publik & Tanggap Darurat</p>
        </div>

        <button
          onClick={handleBackup}
          className="bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition"
        >
          <Database className="w-4 h-4" />
          {isBackupDone ? 'Database Berhasil Dibackup!' : 'Jalankan Backup Database System'}
        </button>
      </div>

      {/* System Health Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="font-bold text-[10px] uppercase">Status Server API</span>
            <Server className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-lg font-black text-emerald-400">99.98% Uptime</div>
          <span className="text-[10px] text-slate-400">REST API & WebSocket Active</span>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="font-bold text-[10px] uppercase">Database Connection</span>
            <Database className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-lg font-black text-white">PostgreSQL Cluster</div>
          <span className="text-[10px] text-slate-400">Encrypted AES-256 Storage</span>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="font-bold text-[10px] uppercase">Total OPD Terhubung</span>
            <Building2 className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-lg font-black text-white">{OPDS.length} OPD Teknis</div>
          <span className="text-[10px] text-slate-400">Integrated Command Center</span>
        </div>

        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="font-bold text-[10px] uppercase">Kejadian SOS Aktif</span>
            <Activity className="w-4 h-4 text-red-400 animate-pulse" />
          </div>
          <div className="text-lg font-black text-red-400">{emergencyLogs.filter(e => e.status === 'aktif').length} Panggilan</div>
          <span className="text-[10px] text-slate-400">Direct Emergency Dispatch</span>
        </div>
      </div>

      {/* OPD & Category System Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category List */}
        <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-3">
          <h3 className="font-extrabold text-white text-xs uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" /> Kelola Kategori Master Laporan
          </h3>

          <div className="divide-y divide-slate-700/60 max-h-60 overflow-y-auto pr-1">
            {CATEGORIES.map(cat => (
              <div key={cat.id} className="py-2 flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="font-bold text-white">{cat.name}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{cat.opdDefault}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Log Monitor */}
        <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-3">
          <h3 className="font-extrabold text-white text-xs uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" /> Live Audit Log Monitoring
          </h3>

          <div className="divide-y divide-slate-700/60 max-h-60 overflow-y-auto font-mono text-[11px]">
            {auditLogs.map(log => (
              <div key={log.id} className="py-2 space-y-0.5">
                <div className="flex justify-between text-slate-400 text-[10px]">
                  <span>[{log.timestamp}]</span>
                  <span>IP: {log.ipAddress}</span>
                </div>
                <p className="text-purple-300 font-bold">{log.actor} ({log.role}): <span className="text-slate-200 font-normal">{log.details}</span></p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
