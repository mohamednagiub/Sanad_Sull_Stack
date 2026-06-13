import { Platform } from 'react-native';

// حط IP الكمبيوتر بتاعك هنا
const LOCAL_IP = '192.168.1.13';

export const API_BASE_URL = Platform.select({
  web: 'http://localhost:5000',
  android: `http://${LOCAL_IP}:5000`,
  ios: `http://${LOCAL_IP}:5000`,
  default: `http://${LOCAL_IP}:5000`,
});

export const API_URLS = {
  auth: `${API_BASE_URL}/api/auth`,
  admin: `${API_BASE_URL}/api/admin`,
  bookings: `${API_BASE_URL}/api/bookings`,
  doctors: `${API_BASE_URL}/api/doctors`,
  products: `${API_BASE_URL}/api/products`,
  chat: `${API_BASE_URL}/api/chat`,
  posts: `${API_BASE_URL}/api/posts`,
  upload: `${API_BASE_URL}/api/upload`,
  sensor: `${API_BASE_URL}/api/sensor`,
};