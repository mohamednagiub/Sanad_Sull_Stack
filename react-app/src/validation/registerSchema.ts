import * as yup from 'yup';

export const getRegisterSchema = (t: (key: string) => string) => {
  return yup.object().shape({
    role: yup
      .string()
      .oneOf(['patient', 'doctor'])
      .required(t('auth.validation.required_role') || 'Role is required'),
    name: yup
      .string()
      .required(t('auth.validation.required_name') || 'Name is required'),
    email: yup
      .string()
      .email(t('auth.validation.invalid_email') || 'Invalid email')
      .required(t('auth.validation.required_email') || 'Email is required'),
    password: yup
      .string()
      .min(6, t('auth.validation.password_min') || 'Password must be at least 6 characters')
      .required(t('auth.validation.required_password') || 'Password is required'),
  });
};
