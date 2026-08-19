export type UserRole = 'masyarakat' | 'admin' | 'opd_officer' | 'super_admin';

export type ReportStatus = 
  | 'dikirim' 
  | 'verifikasi' 
  | 'diproses' 
  | 'petugas_menuju' 
  | 'sedang_dikerjakan' 
  | 'selesai' 
  | 'ditolak';

export type EmergencyType = 
  | 'ambulans' 
  | 'pemadam' 
  | 'polisi' 
  | 'bpbd' 
  | 'sar' 
  | 'satpol_pp';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  nik?: string;
  address: string;
  avatar: string;
  role: UserRole;
  opdId?: string; // for OPD Officers
  opdName?: string;
}

export interface ProgressHistory {
  id: string;
  status: ReportStatus;
  title: string;
  description: string;
  timestamp: string;
  actorName: string;
  actorRole: string;
  photoUrl?: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  userAvatar?: string;
  content: string;
  timestamp: string;
}

export interface RatingData {
  stars: number;
  comment: string;
  createdAt: string;
  photoUrl?: string;
}

export interface Report {
  id: string;
  reportNumber: string;
  userId: string;
  userName: string;
  userPhone: string;
  title: string;
  description: string;
  category: string;
  categoryId: string;
  photos: string[];
  videoUrl?: string;
  isAnonymous: boolean;
  
  // Location
  latitude: number;
  longitude: number;
  address: string;
  district: string; // Kecamatan
  village: string;  // Kelurahan
  
  // Handling & Assignment
  status: ReportStatus;
  assignedOpdId?: string;
  assignedOpdName?: string;
  assignedOfficerName?: string;
  assignedOfficerPhone?: string;
  estimatedCompletion?: string;
  
  // History & Interactions
  createdAt: string;
  updatedAt: string;
  progressHistory: ProgressHistory[];
  comments: Comment[];
  rating?: RatingData;
}

export interface EmergencyLog {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  type: EmergencyType;
  typeLabel: string;
  latitude: number;
  longitude: number;
  address: string;
  timestamp: string;
  status: 'aktif' | 'penanganan' | 'selesai';
  dispatchedUnit?: string;
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  color: string;
  opdDefault: string;
  description: string;
}

export interface OPD {
  id: string;
  name: string;
  code: string;
  headName: string;
  phone: string;
  email: string;
  activeOfficerCount: number;
  totalResolved: number;
  averageRating: number;
  activeReportsCount: number;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  date: string;
  imageUrl: string;
  author: string;
  isImportant?: boolean;
}

export interface ChatMessage {
  id: string;
  reportId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  message: string;
  photoUrl?: string;
  timestamp: string;
  isRead: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  reportId?: string;
  timestamp: string;
  isRead: boolean;
  type: 'status_update' | 'chat' | 'emergency' | 'system';
}

export interface SystemAuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  details: string;
  ipAddress: string;
}
