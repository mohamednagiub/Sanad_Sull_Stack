import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchPosts, createPost, likePost } from '../../store/slices/postsSlice';

export function useExplore() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { list: posts, loading } = useAppSelector((state) => state.posts);

  const [activeTab, setActiveTab] = useState<string>('discussions');
  const [modalVisible, setModalVisible] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [newTag, setNewTag] = useState('Discussion');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchPosts(activeTab));
  }, [activeTab, dispatch]);

  const handleCreatePost = async () => {
    if (!newContent.trim()) return;
    await dispatch(
      createPost({ content: newContent, tag: newTag, category: activeTab })
    );
    setNewContent('');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setModalVisible(false);
    }, 2000);
  };

  const handleLike = (id: string) => {
    dispatch(likePost(id));
  };

  return {
    user,
    posts,
    loading,
    activeTab,
    setActiveTab,
    modalVisible,
    setModalVisible,
    newContent,
    setNewContent,
    newTag,
    setNewTag,
    showSuccess,
    handleCreatePost,
    handleLike,
  };
}
