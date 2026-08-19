import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, MapPin, PlusCircle, FileText, User } from 'lucide-react';

export const CitizenBottomNav: React.FC = () => {
  const { citizenTab, setCitizenTab, setIsCreateReportOpen } = useApp();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2 px-4 shadow-lg flex items-center justify-around max-w-[410px] mx-auto">
      <button
        onClick={() => setCitizenTab('beranda')}
        className={`flex flex-col items-center gap-1 text-[10px] font-bold transition ${
          citizenTab === 'beranda' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <Home className="w-5 h-5" />
        <span>Beranda</span>
      </button>

      <button
        onClick={() => setCitizenTab('peta')}
        className={`flex flex-col items-center gap-1 text-[10px] font-bold transition ${
          citizenTab === 'peta' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <MapPin className="w-5 h-5" />
        <span>Peta GIS</span>
      </button>

      {/* Floating Center (+) Lapor Button */}
      <button
        onClick={() => setIsCreateReportOpen(true)}
        className="-mt-5 bg-gradient-to-tr from-blue-700 to-blue-500 text-white p-3.5 rounded-full shadow-xl shadow-blue-600/40 hover:scale-105 active:scale-95 transition"
      >
        <PlusCircle className="w-6 h-6" />
      </button>

      <button
        onClick={() => setCitizenTab('riwayat')}
        className={`flex flex-col items-center gap-1 text-[10px] font-bold transition ${
          citizenTab === 'riwayat' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <FileText className="w-5 h-5" />
        <span>Riwayat</span>
      </button>

      <button
        onClick={() => setCitizenTab('profil')}
        className={`flex flex-col items-center gap-1 text-[10px] font-bold transition ${
          citizenTab === 'profil' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        <User className="w-5 h-5" />
        <span>Profil</span>
      </button>
    </div>
  );
};
