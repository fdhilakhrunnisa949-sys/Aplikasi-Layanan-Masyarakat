import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { MobileFrame } from './components/common/MobileFrame';
import { MasyarakatBeranda } from './components/masyarakat/MasyarakatBeranda';
import { PetaLaporanView } from './components/common/PetaLaporanView';
import { RiwayatLaporanView } from './components/masyarakat/RiwayatLaporanView';
import { ProfilView } from './components/masyarakat/ProfilView';
import { CitizenBottomNav } from './components/masyarakat/CitizenBottomNav';
import { BuatLaporanModal } from './components/masyarakat/BuatLaporanModal';
import { TombolDaruratSOS } from './components/masyarakat/TombolDaruratSOS';
import { DetailLaporanModal } from './components/masyarakat/DetailLaporanModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { OPDDashboard } from './components/opd/OPDDashboard';
import { SuperAdminDashboard } from './components/superadmin/SuperAdminDashboard';
import { DeveloperDocsModal } from './components/docs/DeveloperDocsModal';

const AppContent: React.FC = () => {
  const { currentRole, citizenTab, isMobileFrame } = useApp();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-800 font-sans selection:bg-blue-500 selection:text-white flex flex-col">
      <Header />

      <main className="flex-1">
        {currentRole === 'masyarakat' && (
          <MobileFrame>
            <div className="flex-1 overflow-y-auto p-4 relative">
              {citizenTab === 'beranda' && <MasyarakatBeranda />}
              {citizenTab === 'peta' && <PetaLaporanView />}
              {citizenTab === 'riwayat' && <RiwayatLaporanView />}
              {citizenTab === 'profil' && <ProfilView />}
            </div>
            {isMobileFrame && <CitizenBottomNav />}
          </MobileFrame>
        )}

        {currentRole === 'admin' && <AdminDashboard />}
        {currentRole === 'opd_officer' && <OPDDashboard />}
        {currentRole === 'super_admin' && <SuperAdminDashboard />}
      </main>

      {/* Global Modals */}
      <BuatLaporanModal />
      <TombolDaruratSOS />
      <DetailLaporanModal />
      <DeveloperDocsModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
