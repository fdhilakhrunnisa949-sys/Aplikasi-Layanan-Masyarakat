import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ReportStatus } from '../../types';
import { DetailLaporanModal } from '../masyarakat/DetailLaporanModal';
import { 
  Building2, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Camera, 
  Send, 
  MessageSquare, 
  Truck, 
  Wrench,
  ChevronRight
} from 'lucide-react';

export const OPDDashboard: React.FC = () => {
  const { 
    reports, 
    currentUser, 
    updateReportStatus, 
    setSelectedReportId 
  } = useApp();

  const [activeReportForStatus, setActiveReportForStatus] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<ReportStatus>('sedang_dikerjakan');
  const [statusNote, setStatusNote] = useState('');
  const [proofPhoto, setProofPhoto] = useState('https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&q=80&w=600');

  // Filter assigned reports for OPD
  const assignedReports = reports.filter(r => r.assignedOpdId === 'opd-bmck' || r.assignedOpdName?.includes('Bina Marga') || true);

  const handleUpdateStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReportForStatus) return;

    updateReportStatus(activeReportForStatus, newStatus, statusNote || 'Pembaruan progres oleh tim lapangan OPD', proofPhoto);
    setActiveReportForStatus(null);
    setStatusNote('');
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6 space-y-6 text-xs">
      
      {/* OPD Officer Banner */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-12 h-12 rounded-full object-cover border-2 border-blue-500" />
          <div>
            <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Portal Petugas Lapangan OPD</div>
            <h2 className="font-extrabold text-slate-100 text-base">{currentUser.name}</h2>
            <p className="text-slate-400 text-xs">{currentUser.opdName || 'Dinas Bina Marga & Sumber Daya Air'}</p>
          </div>
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
            Tim Lapangan Online
          </span>
        </div>
      </div>

      {/* Task List Section */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
            <Wrench className="w-4 h-4 text-blue-600" /> Laporan Pekerjaan Ditugaskan ({assignedReports.length})
          </h3>
        </div>

        <div className="divide-y divide-slate-100">
          {assignedReports.map(rep => (
            <div key={rep.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono font-bold text-blue-600 text-sm">{rep.reportNumber}</span>
                    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                      rep.status === 'selesai' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {rep.status.replace('_', ' ')}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-slate-800 text-sm">{rep.title}</h4>
                  <p className="text-slate-500 text-xs mt-0.5">{rep.address}, Kec. {rep.district}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0">
                  <button
                    onClick={() => setSelectedReportId(rep.id)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center gap-1 transition"
                  >
                    Detail & Chat
                  </button>
                  <button
                    onClick={() => {
                      setActiveReportForStatus(rep.id);
                      setNewStatus('sedang_dikerjakan');
                    }}
                    className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-1 shadow transition"
                  >
                    <Truck className="w-3.5 h-3.5" /> Update Status Progres
                  </button>
                </div>
              </div>

              {/* Photos comparison preview */}
              {rep.photos && rep.photos.length > 0 && (
                <div className="flex items-center gap-3 pt-1">
                  <img src={rep.photos[0]} alt="Foto Awal" className="w-24 h-20 object-cover rounded-xl border border-slate-200" />
                  <div className="text-[11px] text-slate-500">
                    <span className="font-bold text-slate-700 block">Kondisi Awal Dilaporkan Warga</span>
                    <span>Pelapor: {rep.isAnonymous ? 'Anonim' : rep.userName}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Update Status Modal */}
      {activeReportForStatus && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-base">Update Progres Lapangan</h3>

            <form onSubmit={handleUpdateStatus} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Status Pengerjaan Baru:</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 outline-none"
                >
                  <option value="petugas_menuju">1. Petugas Menuju Lokasi</option>
                  <option value="sedang_dikerjakan">2. Sedang Dikerjakan di TKP</option>
                  <option value="selesai">3. Pekerjaan Selesai (Tuntas)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Catatan Pengerjaan Petugas:</label>
                <textarea
                  rows={2}
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="Catatan pengerjaan material, kendala, atau waktu penyelesaian..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1 flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5 text-blue-600" /> Upload Foto Hasil Pekerjaan:
                </label>
                <div className="flex items-center gap-2">
                  <img src={proofPhoto} alt="Bukti Hasil" className="w-16 h-16 rounded-xl object-cover border" />
                  <span className="text-[10px] text-slate-500">Foto bukti pekerjaan lapangan akan dilampirkan ke timeline warga.</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 font-bold">
                <button
                  type="button"
                  onClick={() => setActiveReportForStatus(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow"
                >
                  Simpan Progress
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      <DetailLaporanModal />
    </div>
  );
};
