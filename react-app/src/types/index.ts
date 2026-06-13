// ─── Core Domain Types ───────────────────────────────────────────────────────

export interface ScheduleSlot {
  day: string;
  enabled: boolean;
  start: string;
  end: string;
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  token?: string;
  profileImage?: string;

  // Location
  governorate?: string;
  city?: string;
  address?: string;

  // Contact
  phone?: string;

  // Patient-specific medical fields
  condition?: string;
  conditionDetails?: string;
  emergencyContact?: string;
  bloodGroup?: string;
  height?: number | string;
  weight?: number | string;
  allergies?: string;
  medications?: string;

  // Doctor-specific fields
  specialty?: string;
  nationalId?: string;
  idCardImage?: string;
  available?: boolean;
  image?: string;

  // Doctor schedule
  schedule?: ScheduleSlot[];

  // Admin/Status fields
  status?: string;
  createdAt?: string;
  isFeatured?: boolean;
}

export interface SensorReading {
  _id?: string;
  value?: number;
  type?: string;
  timestamp: string;
  hr: number;
  spo2: number;
}

export interface Post {
  _id: string;
  id?: string;
  title: string;
  content: string;
  category?: string;
  tag?: string;
  likes?: string[];
  createdAt?: string;
  authorName?: string;
  authorId?: string;
  image?: string;
}

export interface Booking {
  id: string;
  _id?: string;
  patientId?: string;
  patientName?: string;
  patientPhone?: string;
  doctorId?: string;
  doctorName?: string;
  doctorImage?: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  sessionType?: 'online' | 'clinic';
  notes?: string;
  createdAt?: string;
}

export interface Product {
  _id: string;
  id?: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  discount?: number;
  category?: string;
  stock: number;
}

export interface Doctor {
  _id: string;
  id?: string;
  name: string;
  email?: string;
  specialty?: string;
  profileImage?: string;
  governorate?: string;
  city?: string;
  phone?: string;
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  schedule?: ScheduleSlot[];
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiError {
  message: string;
  status?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  role: 'patient' | 'doctor';
}

export interface CompleteProfileFormData {
  governorate: string;
  city: string;
  phone: string;
  // Patient fields
  condition?: string;
  conditionDetails?: string;
  emergencyContact?: string;
  bloodGroup?: string;
  height?: string;
  weight?: string;
  allergies?: string;
  medications?: string;
  // Doctor fields
  specialty?: string;
  nationalId?: string;
  idCardImage?: File | null;
  profileImage?: File | null;
}

// ─── Sensor Types ─────────────────────────────────────────────────────────────

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'reconnecting' | 'error';

export interface SensorLiveData {
  hr: number;
  spo2: number;
}
