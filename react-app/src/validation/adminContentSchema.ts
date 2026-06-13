import * as Yup from 'yup';

export const adminContentSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  type: Yup.string()
    .oneOf(['article', 'video', 'tip', 'course'], 'Invalid content type')
    .required('Content type is required'),
  description: Yup.string().when('type', {
    is: (type: string) => type !== 'video',
    then: (schema) => schema.required('Description is required'),
    otherwise: (schema) => schema.optional(),
  }),
  category: Yup.string().optional(),
  url: Yup.string()
    .transform((value) => (value === '' ? undefined : value))
    .url('Must be a valid URL')
    .optional(),
  duration: Yup.string().optional(),
  modules: Yup.string().optional(),
  instructor: Yup.string().optional(),
});

export type AdminContentFormValues = Yup.InferType<typeof adminContentSchema>;
