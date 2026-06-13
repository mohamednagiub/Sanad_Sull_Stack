import * as Yup from 'yup';

export const appointmentSchema = Yup.object({
  service: Yup.string().required('Please select a service'),
  doctor: Yup.string().required('Please select a doctor'),
  name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  date: Yup.string().required('Date is required'),
  time: Yup.string().required('Time is required'),
});

export type AppointmentFormValues = Yup.InferType<typeof appointmentSchema>;
