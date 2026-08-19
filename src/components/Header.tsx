import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { 
  ShieldAlert, 
  Smartphone, 
  Monitor, 
  FileCode2, 
  Bell, 
  Siren, 
  User, 
  CheckCheck,
  RotateCcw,
  Building2,
  Lock,
  UserCheck
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    currentUser, 
    isMobileFrame, 
    setIsMobileFrame, 
    setIsDocsOpen,
    setIsSosModalOpen,
    notifications,
    markNotificationAsRead,
    emergencyLogs,
    resetToDefaultData
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const activeEmergencies = emergencyLogs.filter(e => e.status === 'aktif');

  const roles: { role: UserRole; label: string; desc: string; icon: React.ReactNode }[] = [
    { 
      role: 'masyarakat', 
      label: 'Masyarakat', 
      desc: 'Buat laporan, tracking, SOS & rating',
      icon: <User className="w-4 h-4 text-blue-600" />
    },
    { 
      role: 'admin', 
      label: 'Admin Verifikator', 
      desc: 'Verifikasi & disposisi ke OPD',
      icon: <UserCheck className="w-4 h-4 text-emerald-600" />
    },
    { 
      role: 'opd_officer', 
      label: 'Petugas OPD', 
      desc: 'Terima tugas & update progress',
      icon: <Building2 className="w-4 h-4 text-orange-600" />
    },
    { 
      role: 'super_admin', 
      label: 'Super Admin', 
      desc: 'Command center & analitika',
      icon: <Lock className="w-4 h-4 text-purple-600" />
    }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-lg border-b border-slate-800">
      {/* Emergency Active Alert Bar */}
      {activeEmergencies.length > 0 && (
        <div className="bg-red-600 text-white px-4 py-2 flex items-center justify-between text-xs sm:text-sm font-medium animate-pulse">
          <div className="flex items-center gap-2">
            <Siren className="w-4 h-4 animate-bounce" />
            <span>
              <strong>DARURAT AKTIF:</strong> {activeEmergencies.length} Panggilan SOS memerlukan penanganan segera!
            </span>
          </div>
          <button 
            onClick={() => setIsSosModalOpen(true)}
            className="bg-white text-red-700 px-3 py-1 rounded-full text-xs font-bold hover:bg-slate-100 transition shadow"
          >
            Buka Command SOS
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-blue-700 to-blue-500 text-white p-2.5 rounded-xl shadow-md flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tight text-white">SIGAP</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 font-semibold px-2 py-0.5 rounded border border-blue-400/30">
                v1.0
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">Sistem Informasi Gawat & Aspirasi Publik</p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Role Switcher Pill */}
          <div className="relative group">
            <div className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs px-3 py-2 rounded-lg cursor-pointer transition">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="hidden md:inline text-slate-400">Role:</span>
              <span className="font-semibold text-white capitalize">{roles.find(r => r.role === currentRole)?.label}</span>
            </div>

            {/* Role Dropdown */}
            <div className="absolute right-0 mt-1 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-2 hidden group-hover:block z-50">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 border-b border-slate-800 mb-1">
                Pilih Peran Pengguna (Simulasi)
              </div>
              {roles.map(r => (
                <button
                  key={r.role}
                  onClick={() => setCurrentRole(r.role)}
                  className={`w-full text-left p-2 rounded-lg flex items-start gap-2.5 transition text-xs ${
                    currentRole === r.role 
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40 font-semibold' 
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="mt-0.5">{r.icon}</div>
                  <div>
                    <div className="font-medium text-slate-100">{r.label}</div>
                    <div className="text-[10px] text-slate-400">{r.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* View Mode Toggle: Mobile Frame vs Responsive Web */}
          <button
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            title={isMobileFrame ? 'Tampilan Mode Web Full' : 'Tampilan Mode Mobile Frame (Android/iOS)'}
            className={`p-2 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition ${
              isMobileFrame 
                ? 'bg-blue-600 text-white border-blue-500 shadow-sm' 
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {isMobileFrame ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
            <span className="hidden sm:inline">{isMobileFrame ? 'Frame Mobile' : 'Mode Web'}</span>
          </button>

          {/* SRS / ERD / API Docs Viewer */}
          <button
            onClick={() => setIsDocsOpen(true)}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
            title="Dokumen SRS / ERD & REST API untuk Developer"
          >
            <FileCode2 className="w-4 h-4 text-emerald-400" />
            <span className="hidden lg:inline">Dokumen SRS & API</span>
          </button>

          {/* Notifications Button */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg relative transition"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Popover */}
            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 text-slate-200 overflow-hidden">
                <div className="p-3 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
                  <div className="font-semibold text-xs text-white flex items-center gap-2">
                    <Bell className="w-3.5 h-3.5 text-blue-400" />
                    Notifikasi Terkini ({unreadCount} Belum Dibaca)
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-400">Belum ada notifikasi</div>
                  ) : (
                    notifications.map(n => (
                      <div 
                        key={n.id} 
                        onClick={() => markNotificationAsRead(n.id)}
                        className={`p-3 text-xs hover:bg-slate-800/80 cursor-pointer transition ${!n.isRead ? 'bg-blue-950/30' : ''}`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-blue-300">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                        </div>
                        <p className="text-slate-300 text-[11px] leading-relaxed">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Reset Demo Data */}
          <button
            onClick={() => {
              if (confirm('Kembalikan data ke kondisi awal demo?')) resetToDefaultData();
            }}
            title="Reset Data Demo"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
