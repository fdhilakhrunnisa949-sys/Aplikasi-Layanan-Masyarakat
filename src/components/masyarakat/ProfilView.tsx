import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Phone, Mail, MapPin, CreditCard, Lock, Globe, LogOut, Check, Save } from 'lucide-react';

export const ProfilView: React.FC = () => {
  const { currentUser } = useApp();
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone);
  const [email, setEmail] = useState(currentUser.email);
  const [nik, setNik] = useState(currentUser.nik || '');
  const [address, setAddress] = useState(currentUser.address);
  const [language, setLanguage] = useState<'id' | 'en'>('id');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-4 pb-20 text-xs">
      {/* Profile Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-16 h-16 rounded-full object-cover border-2 border-blue-500 shadow" />
        <div>
          <h2 className="font-extrabold text-slate-800 text-base">{currentUser.name}</h2>
          <p className="text-slate-500 text-xs font-medium">{currentUser.email}</p>
          <span className="inline-block mt-1 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-blue-200 uppercase">
            Masyarakat Terverifikasi
          </span>
        </div>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSave} className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2">Informasi Profil Akun</h3>

        <div>
          <label className="font-bold text-slate-700 block mb-1">Nama Lengkap:</label>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Nomor HP:</label>
            <input 
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">NIK (KTP):</label>
            <input 
              type="text"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              placeholder="16 digit NIK"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">Alamat Lengkap:</label>
          <input 
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="font-bold text-slate-700 block mb-1">Bahasa Aplikasi:</label>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none"
          >
            <option value="id">Bahasa Indonesia (Utama)</option>
            <option value="en">English</option>
          </select>
        </div>

        <button 
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow transition"
        >
          {isSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          {isSaved ? 'Profil Berhasil Disimpan!' : 'Simpan Perubahan'}
        </button>
      </form>
    </div>
  );
};
