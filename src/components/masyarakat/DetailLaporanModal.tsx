import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChatModal } from './ChatModal';
import { 
  MapPin, 
  Calendar, 
  User, 
  Clock, 
  MessageSquare, 
  Star, 
  Send, 
  X, 
  Building2, 
  CheckCircle2, 
  AlertCircle,
  PhoneCall,
  Camera
} from 'lucide-react';

export const DetailLaporanModal: React.FC = () => {
  const { 
    reports, 
    selectedReportId, 
    setSelectedReportId, 
    addCommentToReport, 
    submitRating,
    currentUser,
    updateReportStatus
  } = useApp();

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingComment, setRatingComment] = useState('');

  if (!selectedReportId) return null;
  const report = reports.find(r => r.id === selectedReportId);
  if (!report) return null;

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addCommentToReport(report.id, commentInput);
    setCommentInput('');
  };

  const handleRating = (e: React.FormEvent) => {
    e.preventDefault();
    submitRating(report.id, ratingStars, ratingComment);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full my-6 shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Detail Laporan Publik</div>
            <h3 className="font-extrabold text-base text-white">{report.reportNumber}</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsChatOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition"
            >
              <MessageSquare className="w-4 h-4" /> Chat Petugas
            </button>
            <button 
              onClick={() => setSelectedReportId(null)}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs">
          {/* Main Info Box */}
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-extrabold text-slate-900 text-base leading-snug">{report.title}</h2>
              <span className={`shrink-0 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase border ${
                report.status === 'selesai' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
                ['diproses', 'petugas_menuju', 'sedang_dikerjakan'].includes(report.status) ? 'bg-amber-100 text-amber-800 border-amber-300' :
                'bg-red-100 text-red-800 border-red-300'
              }`}>
                {report.status.replace('_', ' ')}
              </span>
            </div>

            <p className="text-slate-600 text-xs leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-200">
              {report.description}
            </p>

            {/* Photos Grid */}
            {report.photos && report.photos.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {report.photos.map((photo, i) => (
                  <img key={i} src={photo} alt="Bukti Laporan" className="w-full h-36 object-cover rounded-2xl border border-slate-200" />
                ))}
              </div>
            )}
          </div>

          {/* Location & Meta Info Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-blue-50/60 border border-blue-100 p-3.5 rounded-2xl">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                <MapPin className="w-4 h-4 text-red-500" /> Lokasi Laporan:
              </div>
              <p className="text-slate-600 font-medium pl-5">{report.address}, Kec. {report.district}</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-slate-700 font-bold">
                <Building2 className="w-4 h-4 text-blue-600" /> Disposisi OPD:
              </div>
              <p className="text-slate-600 font-medium pl-5">{report.assignedOpdName || 'Menunggu Verifikasi Admin'}</p>
              {report.assignedOfficerName && (
                <p className="text-slate-500 text-[11px] pl-5">Petugas: {report.assignedOfficerName}</p>
              )}
            </div>
          </div>

          {/* Timeline Tracking View (Section 5.4 SRS) */}
          <div className="border border-slate-200 rounded-2xl p-4 bg-white shadow-sm">
            <h4 className="font-extrabold text-slate-800 text-xs mb-3 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-600" /> Tracking Progres Laporan
            </h4>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {report.progressHistory.map((item, idx) => (
                <div key={item.id} className="relative group">
                  <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-blue-600 border-2 border-white ring-2 ring-blue-100" />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{item.title}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{item.timestamp}</span>
                    </div>
                    <p className="text-slate-600 text-[11px] mt-0.5">{item.description}</p>
                    {item.photoUrl && (
                      <img src={item.photoUrl} alt="Progres Foto" className="mt-2 rounded-xl h-28 object-cover border border-slate-200" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rating Section if Report is Selesai */}
          {report.status === 'selesai' && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
              <h4 className="font-extrabold text-emerald-900 text-xs flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Penilaian Pelayanan Publik
              </h4>

              {report.rating ? (
                <div className="text-emerald-800 space-y-1">
                  <div className="flex items-center gap-1 font-bold">
                    Rating: {report.rating.stars} / 5 ⭐
                  </div>
                  <p className="italic text-[11px]">"{report.rating.comment}"</p>
                </div>
              ) : (
                <form onSubmit={handleRating} className="space-y-2 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-emerald-800">Beri Bintang:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(s => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setRatingStars(s)}
                          className={`p-1 ${s <= ratingStars ? 'text-amber-500' : 'text-slate-300'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <input 
                    type="text" 
                    value={ratingComment}
                    onChange={(e) => setRatingComment(e.target.value)}
                    placeholder="Tulis ulasan Anda (misal: 'Sangat cepat dan rapi')"
                    className="w-full p-2 bg-white border border-emerald-300 rounded-xl text-xs outline-none"
                    required
                  />
                  <button type="submit" className="px-4 py-1.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition">
                    Kirim Penilaian
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Comments Section */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h4 className="font-extrabold text-slate-800 text-xs flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-slate-500" /> Diskusi & Komentar ({report.comments.length})
            </h4>

            <div className="space-y-2 max-h-40 overflow-y-auto">
              {report.comments.map(cmt => (
                <div key={cmt.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-slate-800">{cmt.userName} ({cmt.userRole})</span>
                    <span className="text-[10px] text-slate-400">{cmt.timestamp}</span>
                  </div>
                  <p className="text-slate-600">{cmt.content}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleComment} className="flex gap-2">
              <input 
                type="text" 
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Tulis komentar atau pertanyaan..."
                className="flex-1 p-2 bg-slate-100 border border-slate-200 rounded-xl text-xs outline-none"
              />
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">
                Kirim
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Embedded Chat Modal */}
      {isChatOpen && (
        <ChatModal reportId={report.id} onClose={() => setIsChatOpen(false)} />
      )}
    </div>
  );
};
