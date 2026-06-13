import * as Yup from 'yup';

export const settingsSchema = Yup.object({
  name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  phone: Yup.string().optional(),
  governorate: Yup.string().optional(),
  city: Yup.string().optional(),
  address: Yup.string().optional(),
  condition: Yup.string().optional(),
  specialty: Yup.string().optional(),
  bio: Yup.string().optional(),
  profileImage: Yup.string().optional(),
});

export type SettingsFormValues = Yup.InferType<typeof settingsSchema>;
