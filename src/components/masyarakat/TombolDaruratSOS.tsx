import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { EmergencyType } from '../../types';
import { 
  Siren, 
  Ambulance, 
  Flame, 
  ShieldCheck, 
  Radio, 
  PhoneCall, 
  MapPin, 
  AlertTriangle,
  XCircle,
  CheckCircle2,
  Volume2
} from 'lucide-react';

export const TombolDaruratSOS: React.FC = () => {
  const { isSosModalOpen, setIsSosModalOpen, triggerEmergencySos, currentUser } = useApp();
  const [selectedType, setSelectedType] = useState<EmergencyType>('ambulans');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isDispatched, setIsDispatched] = useState(false);
  const [dispatchedData, setDispatchedData] = useState<any>(null);

  const emergencyOptions: { type: EmergencyType; label: string; icon: React.ReactNode; color: string; phone: string }[] = [
    { type: 'ambulans', label: 'Ambulans / Medis', icon: <Ambulance className="w-6 h-6" />, color: 'bg-red-600 hover:bg-red-700 text-white', phone: '119' },
    { type: 'pemadam', label: 'Pemadam Kebakaran', icon: <Flame className="w-6 h-6" />, color: 'bg-orange-600 hover:bg-orange-700 text-white', phone: '113' },
    { type: 'polisi', label: 'Kepolisian (Polisi)', icon: <ShieldCheck className="w-6 h-6" />, color: 'bg-blue-600 hover:bg-blue-700 text-white', phone: '110' },
    { type: 'bpbd', label: 'BPBD Tanggap Bencana', icon: <Radio className="w-6 h-6" />, color: 'bg-amber-600 hover:bg-amber-700 text-white', phone: '112' },
    { type: 'sar', label: 'Tim SAR Penyelamatan', icon: <AlertTriangle className="w-6 h-6" />, color: 'bg-emerald-600 hover:bg-emerald-700 text-white', phone: '115' },
    { type: 'satpol_pp', label: 'Satpol PP / Ketertiban', icon: <ShieldCheck className="w-6 h-6" />, color: 'bg-purple-600 hover:bg-purple-700 text-white', phone: '022-4231882' },
  ];

  // Handle countdown
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      // Trigger dispatch
      const opt = emergencyOptions.find(o => o.type === selectedType);
      const res = triggerEmergencySos(
        selectedType, 
        opt?.label || 'Panggilan Darurat', 
        -6.8915, 
        107.6107, 
        currentUser.address || 'Jl. Dago No. 142, Bandung'
      );
      setDispatchedData(res);
      setIsDispatched(true);
      setCountdown(null);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(prev => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, selectedType]);

  if (!isSosModalOpen) return null;

  const currentOption = emergencyOptions.find(o => o.type === selectedType);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative overflow-hidden">
        
        {/* Pulsing Siren Background Effect */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-red-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-red-600 text-white rounded-2xl animate-pulse">
              <Siren className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg tracking-tight text-white">Layanan Darurat SOS</h3>
              <p className="text-xs text-slate-400">Sistem Informasi Gawat & Aspirasi Publik</p>
            </div>
          </div>
          <button 
            onClick={() => {
              setIsSosModalOpen(false);
              setIsDispatched(false);
              setCountdown(null);
            }}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        {!isDispatched && countdown === null && (
          <div className="space-y-4">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/60 text-xs text-slate-300 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white">Lokasi GPS Terdeteksi:</span>
                <p className="text-slate-400 mt-0.5">{currentUser.address || 'Jl. Dago No. 142, Coblong, Bandung (-6.8915, 107.6107)'}</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-2 uppercase tracking-wider">
                Pilih Jenis Kejadian Darurat:
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {emergencyOptions.map(opt => (
                  <button
                    key={opt.type}
                    onClick={() => setSelectedType(opt.type)}
                    className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition ${
                      selectedType === opt.type 
                        ? 'bg-blue-600/30 border-blue-500 text-white font-bold ring-2 ring-blue-500/50' 
                        : 'bg-slate-800/50 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="p-2 bg-slate-700 rounded-xl">{opt.icon}</div>
                    <div>
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="text-[10px] text-slate-400">Hotline: {opt.phone}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setCountdown(3)}
                className="w-full py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-black text-base rounded-2xl shadow-xl shadow-red-900/40 flex items-center justify-center gap-2 transition transform active:scale-98"
              >
                <Siren className="w-5 h-5 animate-spin" />
                KIRIM SINYAL DARURAT SEKARANG
              </button>
            </div>
          </div>
        )}

        {/* Countdown view before dispatch */}
        {countdown !== null && (
          <div className="py-8 text-center space-y-4">
            <div className="w-24 h-24 bg-red-600/20 text-red-500 border-4 border-red-500 rounded-full flex items-center justify-center text-4xl font-black mx-auto animate-ping">
              {countdown}
            </div>
            <div>
              <h4 className="font-extrabold text-lg text-white">Mengirim Sinyal Darurat {currentOption?.label}...</h4>
              <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">
                Lokasi GPS dan identitas Anda ({currentUser.name}) akan ditransmisikan ke Command Center.
              </p>
            </div>
            <button
              onClick={() => setCountdown(null)}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center gap-2 mx-auto transition"
            >
              <XCircle className="w-4 h-4 text-slate-400" /> Batalkan Sinyal
            </button>
          </div>
        )}

        {/* Dispatched Confirmation */}
        {isDispatched && dispatchedData && (
          <div className="py-4 space-y-4">
            <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h4 className="font-black text-emerald-300 text-base">SINYAL DARURAT TERKIRIM!</h4>
              <p className="text-xs text-slate-300">
                Panggilan darurat <strong>{dispatchedData.typeLabel}</strong> telah dikonfirmasi oleh Command Center SIGAP.
              </p>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs space-y-2 text-slate-300">
              <div className="flex justify-between border-b border-slate-700/60 pb-1.5">
                <span className="text-slate-400">ID Kejadian:</span>
                <span className="font-mono font-bold text-white">{dispatchedData.id}</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/60 pb-1.5">
                <span className="text-slate-400">Pelapor:</span>
                <span className="font-semibold text-white">{dispatchedData.userName} ({dispatchedData.userPhone})</span>
              </div>
              <div className="flex justify-between border-b border-slate-700/60 pb-1.5">
                <span className="text-slate-400">Status Command Center:</span>
                <span className="font-bold text-amber-400 uppercase">Menugaskan Armada Terdekat</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <a
                href={`tel:${currentOption?.phone}`}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
              >
                <PhoneCall className="w-4 h-4" /> Hubungi Call Center ({currentOption?.phone})
              </a>
              <button
                onClick={() => {
                  setIsSosModalOpen(false);
                  setIsDispatched(false);
                }}
                className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition"
              >
                Tutup
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
