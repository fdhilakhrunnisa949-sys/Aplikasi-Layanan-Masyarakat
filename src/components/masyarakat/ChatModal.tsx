import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Send, Image as ImageIcon, CheckCheck, X, User, Shield, Building2 } from 'lucide-react';

export const ChatModal: React.FC<{ reportId: string; onClose: () => void }> = ({ reportId, onClose }) => {
  const { reports, chatMessages, sendChatMessage, currentUser } = useApp();
  const [message, setMessage] = useState('');
  
  const report = reports.find(r => r.id === reportId);
  const messages = chatMessages[reportId] || [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    sendChatMessage(reportId, message);
    const sentMsg = message;
    setMessage('');

    // Simulate Officer Auto-reply after 1.5 seconds if sent by citizen
    if (currentUser.role === 'masyarakat') {
      setTimeout(() => {
        const officerReplies = [
          'Terima kasih informasinya. Tim teknis di lapangan sedang menindaklanjuti lokasi.',
          'Pesan Anda sudah diterima oleh penanggung jawab lokasi. Kami pastikan pengerjaan sesuai standar.',
          'Baik, foto lokasi tambahan telah kami teruskan ke petugas penyedia material.'
        ];
        const randomReply = officerReplies[Math.floor(Math.random() * officerReplies.length)];
        sendChatMessage(reportId, randomReply);
      }, 1500);
    }
  };

  if (!report) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-md w-full h-[580px] flex flex-col shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-white flex items-center gap-1.5">
                {report.assignedOfficerName || 'Petugas OPD'}
              </div>
              <div className="text-[10px] text-blue-300">
                {report.assignedOpdName || 'Dinas Penanggung Jawab'} • #{report.reportNumber}
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 bg-slate-50 overflow-y-auto space-y-3">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              Belum ada percakapan. Mulai kirim pesan ke petugas penanggung jawab.
            </div>
          ) : (
            messages.map(msg => {
              const isMe = msg.senderId === currentUser.id;
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className="text-[10px] text-slate-400 mb-0.5 px-1 font-medium">
                    {msg.senderName} ({msg.senderRole})
                  </div>
                  <div className={`p-3 rounded-2xl max-w-[82%] text-xs leading-relaxed shadow-sm ${
                    isMe 
                      ? 'bg-blue-600 text-white rounded-br-none' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                  }`}>
                    <p>{msg.message}</p>
                    {msg.photoUrl && (
                      <img src={msg.photoUrl} alt="Foto Chat" className="mt-2 rounded-lg max-h-40 w-full object-cover" />
                    )}
                    <div className={`text-[9px] mt-1 text-right flex items-center justify-end gap-1 ${
                      isMe ? 'text-blue-200' : 'text-slate-400'
                    }`}>
                      <span>{msg.timestamp.split(' ')[1]}</span>
                      {isMe && <CheckCheck className="w-3 h-3 text-blue-200" />}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sendChatMessage(
                reportId, 
                'Foto kondisi terbaru lokasi pengerjaan:', 
                'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&q=80&w=600'
              );
            }}
            title="Kirim Foto"
            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis pesan ke petugas..."
            className="flex-1 p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />

          <button
            type="submit"
            className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
