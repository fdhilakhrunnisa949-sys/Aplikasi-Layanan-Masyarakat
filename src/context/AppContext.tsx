import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, 
  UserProfile, 
  Report, 
  EmergencyLog, 
  NewsItem, 
  NotificationItem, 
  ChatMessage, 
  ReportStatus, 
  EmergencyType,
  SystemAuditLog 
} from '../types';
import { 
  INITIAL_USER, 
  ADMIN_USER, 
  OPD_OFFICER_USER, 
  SUPER_ADMIN_USER, 
  INITIAL_REPORTS, 
  EMERGENCY_LOGS, 
  NEWS_ITEMS, 
  INITIAL_NOTIFICATIONS,
  AUDIT_LOGS,
  CATEGORIES,
  OPDS
} from '../data/initialData';

interface AppContextType {
  // User & Role State
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentUser: UserProfile;
  
  // Frame Mode (Mobile simulator vs Full Web View)
  isMobileFrame: boolean;
  setIsMobileFrame: (isMobile: boolean) => void;
  
  // Data lists
  reports: Report[];
  emergencyLogs: EmergencyLog[];
  newsItems: NewsItem[];
  notifications: NotificationItem[];
  chatMessages: Record<string, ChatMessage[]>;
  auditLogs: SystemAuditLog[];
  
  // Selected Report Modal / Drawer
  selectedReportId: string | null;
  setSelectedReportId: (id: string | null) => void;
  
  // Active SOS Modal
  isSosModalOpen: boolean;
  setIsSosModalOpen: (open: boolean) => void;
  
  // Create Report Modal
  isCreateReportOpen: boolean;
  setIsCreateReportOpen: (open: boolean) => void;

  // Developer Docs Modal (SRS / ERD / API)
  isDocsOpen: boolean;
  setIsDocsOpen: (open: boolean) => void;

  // Active View Tab for Citizen
  citizenTab: 'beranda' | 'laporan' | 'peta' | 'riwayat' | 'profil';
  setCitizenTab: (tab: 'beranda' | 'laporan' | 'peta' | 'riwayat' | 'profil') => void;

  // Admin View Tab
  adminTab: 'dashboard' | 'laporan' | 'peta' | 'petugas' | 'statistik' | 'audit';
  setAdminTab: (tab: 'dashboard' | 'laporan' | 'peta' | 'petugas' | 'statistik' | 'audit') => void;

  // Actions
  addReport: (newReport: Omit<Report, 'id' | 'reportNumber' | 'createdAt' | 'updatedAt' | 'progressHistory' | 'comments'>) => Report;
  updateReportStatus: (reportId: string, newStatus: ReportStatus, description: string, photoUrl?: string, officerName?: string) => void;
  assignOpdToReport: (reportId: string, opdId: string, opdName: string, officerName?: string, officerPhone?: string) => void;
  addCommentToReport: (reportId: string, content: string) => void;
  submitRating: (reportId: string, stars: number, comment: string) => void;
  
  triggerEmergencySos: (type: EmergencyType, typeLabel: string, latitude: number, longitude: number, address: string) => EmergencyLog;
  updateEmergencyStatus: (id: string, status: 'aktif' | 'penanganan' | 'selesai', unit?: string, notes?: string) => void;

  sendChatMessage: (reportId: string, message: string, photoUrl?: string) => void;
  markNotificationAsRead: (notificationId: string) => void;
  resetToDefaultData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persisted state keys
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    return (localStorage.getItem('sigap_role') as UserRole) || 'masyarakat';
  });

  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(() => {
    return localStorage.getItem('sigap_mobile_frame') === 'true';
  });

  const [reports, setReports] = useState<Report[]>(() => {
    const saved = localStorage.getItem('sigap_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  const [emergencyLogs, setEmergencyLogs] = useState<EmergencyLog[]>(() => {
    const saved = localStorage.getItem('sigap_emergency_logs');
    return saved ? JSON.parse(saved) : EMERGENCY_LOGS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('sigap_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>(() => {
    const saved = localStorage.getItem('sigap_chat_messages');
    if (saved) return JSON.parse(saved);
    return {
      'rep-001': [
        {
          id: 'chat-1',
          reportId: 'rep-001',
          senderId: 'usr-101',
          senderName: 'Budi Santoso',
          senderRole: 'masyarakat',
          message: 'Halo Pak Hendra, apakah tim armada jalan sudah hampir sampai ke lokasi persimpangan Dago?',
          timestamp: '2026-07-28 13:15',
          isRead: true
        },
        {
          id: 'chat-2',
          reportId: 'rep-001',
          senderId: 'usr-opd-01',
          senderName: 'Hendra Gunawan',
          senderRole: 'opd_officer',
          message: 'Siap Pak Budi, kami tinggal 500 meter dari lokasi, membawa material coldmix aspal pendingin.',
          timestamp: '2026-07-28 13:18',
          isRead: true
        }
      ]
    };
  });

  const [auditLogs, setAuditLogs] = useState<SystemAuditLog[]>(() => {
    const saved = localStorage.getItem('sigap_audit_logs');
    return saved ? JSON.parse(saved) : AUDIT_LOGS;
  });

  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [isSosModalOpen, setIsSosModalOpen] = useState(false);
  const [isCreateReportOpen, setIsCreateReportOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  const [citizenTab, setCitizenTab] = useState<'beranda' | 'laporan' | 'peta' | 'riwayat' | 'profil'>('beranda');
  const [adminTab, setAdminTab] = useState<'dashboard' | 'laporan' | 'peta' | 'petugas' | 'statistik' | 'audit'>('dashboard');

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('sigap_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('sigap_mobile_frame', String(isMobileFrame));
  }, [isMobileFrame]);

  useEffect(() => {
    localStorage.setItem('sigap_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('sigap_emergency_logs', JSON.stringify(emergencyLogs));
  }, [emergencyLogs]);

  useEffect(() => {
    localStorage.setItem('sigap_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sigap_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('sigap_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Determine user context based on active role
  const currentUser: UserProfile = 
    currentRole === 'admin' ? ADMIN_USER :
    currentRole === 'opd_officer' ? OPD_OFFICER_USER :
    currentRole === 'super_admin' ? SUPER_ADMIN_USER : INITIAL_USER;

  // Add Report
  const addReport = (data: Omit<Report, 'id' | 'reportNumber' | 'createdAt' | 'updatedAt' | 'progressHistory' | 'comments'>): Report => {
    const count = reports.length + 1;
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);
    const reportNumber = `SIGAP-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${String(count).padStart(3, '0')}`;
    
    // Auto find default OPD if not set
    const categoryObj = CATEGORIES.find(c => c.name === data.category || c.id === data.categoryId);
    const defaultOpdName = categoryObj ? categoryObj.opdDefault : 'Dinas Pelayanan Publik Terpadu';
    const defaultOpdObj = OPDS.find(o => o.name === defaultOpdName);

    const newReport: Report = {
      ...data,
      id: `rep-${Date.now()}`,
      reportNumber,
      status: 'dikirim',
      assignedOpdName: defaultOpdName,
      assignedOpdId: defaultOpdObj?.id,
      createdAt: formattedDate,
      updatedAt: formattedDate,
      progressHistory: [
        {
          id: `prg-${Date.now()}`,
          status: 'dikirim',
          title: 'Laporan Berhasil Diterima Sistem',
          description: 'Laporan publik Anda telah diterima dan masuk ke antrean verifikasi Admin SIGAP.',
          timestamp: formattedDate,
          actorName: data.isAnonymous ? 'Masyarakat Anonim' : data.userName,
          actorRole: 'masyarakat',
        }
      ],
      comments: [],
    };

    setReports(prev => [newReport, ...prev]);

    // Add Audit Log
    const newLog: SystemAuditLog = {
      id: `log-${Date.now()}`,
      timestamp: formattedDate,
      actor: data.isAnonymous ? 'Anonim' : data.userName,
      role: 'Masyarakat',
      action: 'CREATE_REPORT',
      details: `Membuat laporan #${reportNumber} Kategori: ${data.category}`,
      ipAddress: '180.252.112.10',
    };
    setAuditLogs(prev => [newLog, ...prev]);

    // Add notification for user
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: 'Laporan Berhasil Dibuat',
      message: `Laporan Anda #${reportNumber} (${data.title.substring(0, 30)}...) telah terkirim.`,
      reportId: newReport.id,
      timestamp: formattedDate,
      isRead: false,
      type: 'status_update',
    };
    setNotifications(prev => [newNotif, ...prev]);

    return newReport;
  };

  // Update Report Status
  const updateReportStatus = (
    reportId: string, 
    newStatus: ReportStatus, 
    description: string, 
    photoUrl?: string, 
    officerName?: string
  ) => {
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);

    const statusTitles: Record<ReportStatus, string> = {
      dikirim: 'Laporan Dikirim',
      verifikasi: 'Verifikasi Laporan',
      diproses: 'Diproses OPD',
      petugas_menuju: 'Petugas Menuju Lokasi',
      sedang_dikerjakan: 'Sedang Dikerjakan di Lapangan',
      selesai: 'Pekerjaan Selesai',
      ditolak: 'Laporan Ditolak / Dibatalkan'
    };

    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;

      const newProgress = {
        id: `prg-${Date.now()}`,
        status: newStatus,
        title: statusTitles[newStatus],
        description,
        timestamp: formattedDate,
        actorName: officerName || currentUser.name,
        actorRole: currentUser.role,
        photoUrl
      };

      return {
        ...report,
        status: newStatus,
        updatedAt: formattedDate,
        progressHistory: [...report.progressHistory, newProgress]
      };
    }));

    // Notification
    const targetReport = reports.find(r => r.id === reportId);
    if (targetReport) {
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        userId: targetReport.userId,
        title: `Status Laporan #${targetReport.reportNumber}`,
        message: `Status berubah menjadi ${statusTitles[newStatus]}: ${description}`,
        reportId,
        timestamp: formattedDate,
        isRead: false,
        type: 'status_update',
      };
      setNotifications(prev => [newNotif, ...prev]);

      const newLog: SystemAuditLog = {
        id: `log-${Date.now()}`,
        timestamp: formattedDate,
        actor: currentUser.name,
        role: currentUser.role,
        action: 'UPDATE_REPORT_STATUS',
        details: `Mengubah status #${targetReport.reportNumber} -> ${newStatus}`,
        ipAddress: '10.12.1.20',
      };
      setAuditLogs(prev => [newLog, ...prev]);
    }
  };

  // Assign OPD
  const assignOpdToReport = (
    reportId: string, 
    opdId: string, 
    opdName: string, 
    officerName?: string, 
    officerPhone?: string
  ) => {
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);

    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;

      const newProgress = {
        id: `prg-${Date.now()}`,
        status: 'diproses' as ReportStatus,
        title: 'Laporan Didisposisikan',
        description: `Didisposisikan ke ${opdName}. ${officerName ? `Petugas penanggung jawab: ${officerName}` : ''}`,
        timestamp: formattedDate,
        actorName: currentUser.name,
        actorRole: currentUser.role
      };

      return {
        ...report,
        status: 'diproses' as ReportStatus,
        assignedOpdId: opdId,
        assignedOpdName: opdName,
        assignedOfficerName: officerName || 'Tim Lapangan OPD',
        assignedOfficerPhone: officerPhone || '081299001122',
        updatedAt: formattedDate,
        progressHistory: [...report.progressHistory, newProgress]
      };
    }));
  };

  // Comments
  const addCommentToReport = (reportId: string, content: string) => {
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);

    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;

      const newComment = {
        id: `cmt-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: currentUser.role,
        userAvatar: currentUser.avatar,
        content,
        timestamp: formattedDate
      };

      return {
        ...report,
        comments: [...report.comments, newComment]
      };
    }));
  };

  // Submit Rating
  const submitRating = (reportId: string, stars: number, comment: string) => {
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);

    setReports(prev => prev.map(report => {
      if (report.id !== reportId) return report;
      return {
        ...report,
        rating: {
          stars,
          comment,
          createdAt: formattedDate
        }
      };
    }));
  };

  // Emergency SOS Trigger
  const triggerEmergencySos = (
    type: EmergencyType, 
    typeLabel: string, 
    latitude: number, 
    longitude: number, 
    address: string
  ): EmergencyLog => {
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);

    const newLog: EmergencyLog = {
      id: `emg-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone,
      type,
      typeLabel,
      latitude,
      longitude,
      address,
      timestamp: formattedDate,
      status: 'aktif',
      notes: `Aktivasi Tombol Darurat (SOS) untuk ${typeLabel}. Sinyal GPS otomatis ditransmisikan.`
    };

    setEmergencyLogs(prev => [newLog, ...prev]);

    // Audit Log
    const audit: SystemAuditLog = {
      id: `log-${Date.now()}`,
      timestamp: formattedDate,
      actor: currentUser.name,
      role: 'Masyarakat',
      action: 'EMERGENCY_SOS_TRIGGER',
      details: `SOS ${typeLabel} dikirim dari lokasi ${address}`,
      ipAddress: '180.252.112.4'
    };
    setAuditLogs(prev => [audit, ...prev]);

    return newLog;
  };

  // Update Emergency status
  const updateEmergencyStatus = (id: string, status: 'aktif' | 'penanganan' | 'selesai', unit?: string, notes?: string) => {
    setEmergencyLogs(prev => prev.map(item => {
      if (item.id !== id) return item;
      return {
        ...item,
        status,
        dispatchedUnit: unit || item.dispatchedUnit,
        notes: notes || item.notes
      };
    }));
  };

  // Chat
  const sendChatMessage = (reportId: string, message: string, photoUrl?: string) => {
    const now = new Date();
    const formattedDate = now.toISOString().replace('T', ' ').substring(0, 16);

    const newMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      reportId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      message,
      photoUrl,
      timestamp: formattedDate,
      isRead: false
    };

    setChatMessages(prev => {
      const existing = prev[reportId] || [];
      return {
        ...prev,
        [reportId]: [...existing, newMsg]
      };
    });
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n));
  };

  const resetToDefaultData = () => {
    setReports(INITIAL_REPORTS);
    setEmergencyLogs(EMERGENCY_LOGS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setAuditLogs(AUDIT_LOGS);
    localStorage.removeItem('sigap_reports');
    localStorage.removeItem('sigap_emergency_logs');
    localStorage.removeItem('sigap_notifications');
    localStorage.removeItem('sigap_chat_messages');
    localStorage.removeItem('sigap_audit_logs');
  };

  return (
    <AppContext.Provider value={{
      currentRole,
      setCurrentRole,
      currentUser,
      isMobileFrame,
      setIsMobileFrame,
      reports,
      emergencyLogs,
      newsItems: NEWS_ITEMS,
      notifications,
      chatMessages,
      auditLogs,
      selectedReportId,
      setSelectedReportId,
      isSosModalOpen,
      setIsSosModalOpen,
      isCreateReportOpen,
      setIsCreateReportOpen,
      isDocsOpen,
      setIsDocsOpen,
      citizenTab,
      setCitizenTab,
      adminTab,
      setAdminTab,
      addReport,
      updateReportStatus,
      assignOpdToReport,
      addCommentToReport,
      submitRating,
      triggerEmergencySos,
      updateEmergencyStatus,
      sendChatMessage,
      markNotificationAsRead,
      resetToDefaultData,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
