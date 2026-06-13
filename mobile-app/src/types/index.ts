export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  token?: string;
  profileImage?: string;
  governorate?: string;
  city?: string;
  address?: string;
  phone?: string;
  condition?: string;
  conditionDetails?: string;
  specialty?: string;
  specialization?: string;
  bio?: string;
  createdAt?: string;
  schedule?: any[];
  nationalId?: string;
  // Medical profile fields
  bloodGroup?: string;
  height?: number | string;
  weight?: number | string;
  allergies?: string;
  medications?: string;
  emergencyContact?: string;
}

export interface Doctor {
  _id: string;
  id?: string;
  userId?: string;
  name: string;
  role?: string;
  specialty?: string;
  specialization?: string;
  province?: string;
  governorate?: string;
  image?: string;
  profileImage?: string;
  available?: boolean;
  consultationPrice?: number;
  schedule?: Array<{
    day: string;
    enabled: boolean;
    start: string;
    end: string;
  }>;
}

export interface Booking {
  id: string;
  _id?: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
  patientId?: string;
  patientName?: string;
  patientPhone?: string;
}

export interface Post {
  _id: string;
  title: string;
  content: string;
  category?: string;
  tag?: string;
  likes?: string[];
  createdAt?: string;
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  discount?: number;
  category?: string;
}

export interface SensorReading {
  _id?: string;
  value: number;
  type: string;
  timestamp?: string;
  hr?: number;
  spo2?: number;
}

export interface PatientType {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  profileImage?: string;
  condition?: string;
  bloodGroup?: string;
  governorate?: string;
  city?: string;
  height?: number | string;
  weight?: number | string;
  conditionDetails?: string;
  medications?: string;
  allergies?: string;
}



