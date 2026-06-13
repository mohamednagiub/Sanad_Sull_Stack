import * as yup from 'yup';

export const getLoginSchema = (t: (key: string) => string) => {
  return yup.object().shape({
    email: yup
      .string()
      .email(t('auth.validation.invalid_email') || 'Invalid email')
      .required(t('auth.validation.required_email') || 'Email is required'),
    password: yup
      .string()
      .min(3, t('auth.validation.password_min') || 'Password must be at least 6 characters')
      .required(t('auth.validation.required_password') || 'Password is required'),
  });
};
