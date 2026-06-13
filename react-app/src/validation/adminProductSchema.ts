import * as Yup from 'yup';

export const adminProductSchema = Yup.object({
  name: Yup.string().required('Product name is required'),
  description: Yup.string().optional(),
  category: Yup.string().required('Category is required'),
  price: Yup.number()
    .typeError('Price must be a number')
    .positive('Price must be positive')
    .required('Price is required'),
  stock: Yup.number()
    .typeError('Stock must be a number')
    .min(0, 'Stock cannot be negative')
    .integer('Stock must be a whole number')
    .optional(),
  discount: Yup.number()
    .typeError('Discount must be a number')
    .min(0, 'Discount cannot be negative')
    .max(100, 'Discount cannot exceed 100%')
    .optional(),
  image: Yup.string().optional(),
});

export type AdminProductFormValues = Yup.InferType<typeof adminProductSchema>;
