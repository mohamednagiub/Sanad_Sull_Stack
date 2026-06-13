import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FormikHelpers } from 'formik';
import { useAppDispatch, useAppSelector } from './useAppStore';
import { fetchPosts, createPost, likePost } from '../store/slices/postsSlice';
import apiClient from '../services/apiClient';
import { CommunityPostFormValues } from '../validation/communityPostSchema';

export const useCommunity = () => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { list: posts, loading } = useAppSelector((state) => state.posts);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isAr = i18n.language === 'ar';

  const [activeTab, setActiveTab] = useState<'discussions' | 'qa' | 'stories'>('discussions');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchPosts(activeTab));
  }, [dispatch, activeTab]);

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: (field: string, value: unknown) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const { data } = await apiClient.post<{ image: string }>('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFieldValue('image', data.image);
    } catch (error) {
      console.error('Image upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleCreatePost = async (
    values: CommunityPostFormValues,
    { resetForm }: FormikHelpers<CommunityPostFormValues>
  ) => {
    await dispatch(
      createPost({
        content: values.content || '',
        tag: values.tag,
        category: activeTab,
        image: values.image ?? null,
      }),
    );

    resetForm();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setIsPostModalOpen(false);
    }, 2000);
  };

  const handleLike = (id: string) => {
    dispatch(likePost(id));
  };

  const openPostModal = () => setIsPostModalOpen(true);
  const closePostModal = () => setIsPostModalOpen(false);

  return {
    user,
    posts,
    loading,
    isAr,
    activeTab,
    setActiveTab,
    isPostModalOpen,
    openPostModal,
    closePostModal,
    uploading,
    showSuccess,
    fileInputRef,
    handleImageUpload,
    handleCreatePost,
    handleLike,
  };
};
