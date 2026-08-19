import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/initialData';
import { 
  Camera, 
  MapPin, 
  Video, 
  Shield, 
  Send, 
  Sparkles, 
  X, 
  Image as ImageIcon,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

export const BuatLaporanModal: React.FC = () => {
  const { isCreateReportOpen, setIsCreateReportOpen, addReport, currentUser, setSelectedReportId } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [address, setAddress] = useState(currentUser.address || 'Jl. Ir. H. Juanda No. 128, Coblong, Bandung');
  const [district, setDistrict] = useState('Coblong');
  const [village, setVillage] = useState('Lebak Siliwangi');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [phone, setPhone] = useState(currentUser.phone || '081234567890');
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600'
  ]);
  const [videoUrl, setVideoUrl] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  if (!isCreateReportOpen) return null;

  // AI Auto-Categorization Helper Simulation
  const handleAiAnalyze = () => {
    if (!description && !title) return;
    setIsAiLoading(true);

    setTimeout(() => {
      const text = (title + ' ' + description).toLowerCase();
      let detected = 'Jalan Rusak';
      if (text.includes('sampah') || text.includes('bau') || text.includes('tps')) detected = 'Sampah';
      else if (text.includes('pohon') || text.includes('dahan') || text.includes('kayu')) detected = 'Pohon Tumbang';
      else if (text.includes('banjir') || text.includes('air') || text.includes('tergenang')) detected = 'Banjir';
      else if (text.includes('lampu') || text.includes('pju') || text.includes('gelap')) detected = 'Lampu Jalan';
      else if (text.includes('selokan') || text.includes('drainase') || text.includes('got')) detected = 'Selokan / Drainase';
      else if (text.includes('macet') || text.includes('lampu merah')) detected = 'Kemacetan / Lalin';

      setCategory(detected);
      setAiSuggestion(`AI mengategorikan laporan ini sebagai: "${detected}" berdasarkan analisis kata kunci.`);
      setIsAiLoading(false);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const created = addReport({
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: phone,
      title,
      description,
      category,
      categoryId: CATEGORIES.find(c => c.name === category)?.id || 'cat-jalan',
      photos,
      videoUrl: videoUrl || undefined,
      isAnonymous,
      latitude: -6.8915,
      longitude: 107.6107,
      address,
      district,
      village,
    });

    setIsCreateReportOpen(false);
    setSelectedReportId(created.id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div>
            <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
              <Camera className="w-5 h-5 text-blue-600" />
              Buat Laporan Baru
            </h3>
            <p className="text-xs text-slate-500">SIGAP — Pelayanan Publik Terpadu</p>
          </div>
          <button 
            onClick={() => setIsCreateReportOpen(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Photo Upload Section */}
          <div>
            <label className="font-bold text-slate-700 block mb-1.5 flex items-center justify-between">
              <span>Foto Laporan (Wajib):</span>
              <span className="text-[10px] text-slate-400 font-normal">Minimal 1 Foto Bukti</span>
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {photos.map((p, idx) => (
                <div key={idx} className="w-20 h-20 rounded-xl overflow-hidden relative group border border-slate-200 shrink-0">
                  <img src={p} alt="Bukti" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 opacity-80 hover:opacity-100"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              
              <button
                type="button"
                onClick={() => {
                  const samplePhotos = [
                    'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600',
                    'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=600',
                    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
                  ];
                  const nextPhoto = samplePhotos[photos.length % samplePhotos.length];
                  setPhotos([...photos, nextPhoto]);
                }}
                className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 flex flex-col items-center justify-center text-slate-500 hover:text-blue-600 shrink-0 transition"
              >
                <Camera className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-bold">+ Tambah</span>
              </button>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="font-bold text-slate-700 block mb-1">Judul Laporan:</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Jalan berlubang membahayakan pengendara motor"
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-700">Deskripsi Lengkap:</label>
              <button
                type="button"
                onClick={handleAiAnalyze}
                disabled={isAiLoading || (!title && !description)}
                className="text-blue-600 font-semibold hover:underline flex items-center gap-1 text-[11px]"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                {isAiLoading ? 'Menganalisis...' : 'Deteksi Kategori AI'}
              </button>
            </div>
            <textarea 
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan detail kejadian, patokan lokasi, dan dampaknya bagi warga..."
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
            {aiSuggestion && (
              <div className="mt-1 p-2 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 shrink-0 text-blue-600" />
                <span>{aiSuggestion}</span>
              </div>
            )}
          </div>

          {/* Category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Kategori Laporan:</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 outline-none"
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Kecamatan:</label>
              <input 
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 outline-none"
              />
            </div>
          </div>

          {/* Location & GPS */}
          <div>
            <label className="font-bold text-slate-700 block mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-500" /> Lokasi Kejadian (GPS Otomatis):
            </label>
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 outline-none"
              required
            />
          </div>

          {/* Phone & Anonymous */}
          <div className="grid grid-cols-2 gap-3 items-center pt-1">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Nomor HP Pelapor:</label>
              <input 
                type="text" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-medium text-slate-800 outline-none"
                required
              />
            </div>

            <div className="pt-4">
              <label className="flex items-center gap-2 cursor-pointer p-2 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition">
                <input 
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <div>
                  <span className="font-bold text-slate-800 block">Kirim Anonim</span>
                  <span className="text-[10px] text-slate-500">Sembunyikan identitas Anda</span>
                </div>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsCreateReportOpen(false)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2 transition"
            >
              <Send className="w-4 h-4" />
              Kirim Laporan
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
