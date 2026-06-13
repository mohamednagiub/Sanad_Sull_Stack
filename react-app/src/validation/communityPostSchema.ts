import * as Yup from 'yup';

export const communityPostSchema = Yup.object({
  content: Yup.string()
    .max(1000, 'Content must be at most 1000 characters')
    .when('image', {
      is: (image: string | null) => !image,
      then: (schema) => schema.required('Post must have content or an image'),
      otherwise: (schema) => schema.optional(),
    }),
  tag: Yup.string().required('Please select a tag'),
  image: Yup.string().nullable().optional(),
});

export type CommunityPostFormValues = Yup.InferType<typeof communityPostSchema>;
