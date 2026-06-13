import * as yup from 'yup';

export const getCompleteProfileSchema = (t: (key: string) => string, role: string) => {
  const baseSchema = {
    phone: yup
      .string()
      .required(t('auth.validation.required_phone') || 'Phone is required'),
    governorate: yup
      .string()
      .required(t('auth.validation.required_gov') || 'Governorate is required'),
    city: yup
      .string()
      .required(t('auth.validation.required_city') || 'City is required'),
    address: yup
      .string()
      .required(t('auth.validation.required_address') || 'Address is required'),
  };

  if (role === 'patient') {
    return yup.object().shape({
      ...baseSchema,
      condition: yup
        .string()
        .required(t('auth.validation.required_condition') || 'Condition is required'),
      conditionDetails: yup.string(),
    });
  }

  return yup.object().shape({
    ...baseSchema,
    specialty: yup
      .string()
      .required(t('auth.validation.required_specialty') || 'Specialty is required'),
    nationalId: yup
      .string()
      .required(t('auth.validation.required_national_id') || 'National ID is required'),
  });
};
