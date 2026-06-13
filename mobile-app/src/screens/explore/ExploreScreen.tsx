import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  TextInput, Modal, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  MessageSquare, Heart, Share2, MoreHorizontal, Plus,
  HelpCircle, Award, X, Send, Sparkles, MessageCircle, CheckCircle2
} from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useExplore } from './useExplore';
import { styles as s } from './ExploreScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

const tabs = [
  { id: 'discussions', label: 'Discussions', icon: MessageSquare },
  { id: 'qa', label: 'Q&A', icon: HelpCircle },
  { id: 'stories', label: 'Stories', icon: Award },
];

const tags = ['Discussion', 'Question', 'Success', 'Tip'];

export default function CommunityScreen() {
  const {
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
  } = useExplore();

  return (
    <SafeAreaView style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <View>
          <View style={s.headerBadge}>
            <Sparkles size={14} color={C.primary} />
            <Text style={s.headerBadgeText}>Sanad Community</Text>
          </View>
          <Text style={s.headerSub}>Connect, share, and learn</Text>
        </View>
        <TouchableOpacity style={s.newPostBtn} onPress={() => setModalVisible(true)}>
          <Plus size={20} color={C.white} />
          <Text style={s.newPostBtnText}>New Post</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Bar */}
      <View style={s.tabBar}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[s.tab, active && s.tabActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Icon size={16} color={active ? C.white : C.slate400} />
              <Text style={[s.tabText, active && s.tabTextActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Feed */}
      <ScrollView style={s.feed} showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>

        {/* Post Creator Shortcut */}
        <TouchableOpacity style={s.creatorCard} onPress={() => setModalVisible(true)}>
          <Image
            source={{ uri: user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name || 'U'}` }}
            style={s.creatorAvatar}
          />
          <View style={s.creatorOnline} />
          <View style={s.creatorInput}>
            <Text style={s.creatorPlaceholder}>What{"'"}s on your mind, {user?.name?.split(' ')[0]}?</Text>
          </View>
        </TouchableOpacity>

        {/* Posts */}
        {loading && posts.length === 0 ? (
          <View style={s.loadingContainer}>
            <ActivityIndicator size="large" color={C.primary} />
            <Text style={s.loadingText}>Syncing with community...</Text>
          </View>
        ) : !Array.isArray(posts) || posts.length === 0 ? (
          <View style={s.emptyContainer}>
            <View style={s.emptyIcon}>
              <MessageSquare size={48} color={C.slate200} />
            </View>
            <Text style={s.emptyTitle}>It{"'"}s quiet here</Text>
            <Text style={s.emptyDesc}>Be the first to start a discussion!</Text>
            <TouchableOpacity style={s.startBtn} onPress={() => setModalVisible(true)}>
              <Text style={s.startBtnText}>Start Discussion</Text>
            </TouchableOpacity>
          </View>
        ) : (
          posts.map((post: any, idx: number) => (
            <Animated.View key={post._id} entering={FadeInUp.delay(idx * 80)} style={s.postCard}>
              {/* Post Header */}
              <View style={s.postHeader}>
                <View style={s.postAuthorRow}>
                  <View style={s.postAvatarWrap}>
                    <Image
                      source={{ uri: post.author?.profileImage || `https://ui-avatars.com/api/?name=${post.author?.name || 'U'}` }}
                      style={s.postAvatar}
                    />
                    <View style={[s.postRoleBadge, { backgroundColor: post.author?.role === 'doctor' ? C.primary : C.secondary }]}>
                      {post.author?.role === 'doctor'
                        ? <Award size={8} color={C.white} />
                        : <Heart size={8} color={C.white} />}
                    </View>
                  </View>
                  <View>
                    <Text style={s.postAuthorName}>{post.author?.name || 'User'}</Text>
                    <View style={s.postMeta}>
                      <Text style={s.postDate}>{new Date(post.createdAt).toLocaleDateString()}</Text>
                      <View style={s.metaDot} />
                      <Text style={[s.postRole, { color: C.primary }]}>{post.author?.role}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity style={s.moreBtn}>
                  <MoreHorizontal size={20} color={C.slate400} />
                </TouchableOpacity>
              </View>

              {/* Post Content */}
              <View style={s.postBody}>
                <View style={s.tagRow}>
                  <Text style={s.postTag}>#{post.tag}</Text>
                  <View style={[s.categoryDot, {
                    backgroundColor: post.category === 'stories' ? C.secondary : post.category === 'qa' ? C.secondary : C.primary
                  }]} />
                </View>
                <Text style={s.postContent}>{post.content}</Text>
                {post.image && (
                  <Image
                    source={{ uri: post.image.startsWith('http') ? post.image : `http://192.168.1.5:5000${post.image}` }}
                    style={s.postImage}
                  />
                )}
              </View>

              {/* Post Footer */}
              <View style={s.postFooter}>
                <TouchableOpacity
                  style={s.actionButton}
                  onPress={() => handleLike(post._id)}
                >
                  <View style={[s.actionIconWrap, post.likes?.includes(user?.id) && { backgroundColor: '#fff1f2' }]}>
                    <Heart
                      size={18}
                      color={post.likes?.includes(user?.id) ? '#f43f5e' : C.slate400}
                      fill={post.likes?.includes(user?.id) ? '#f43f5e' : 'none'}
                    />
                  </View>
                  <Text style={[s.actionCount, post.likes?.includes(user?.id) && { color: '#f43f5e' }]}>
                    {post.likes?.length || 0}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={s.actionButton}>
                  <View style={s.actionIconWrap}>
                    <MessageCircle size={18} color={C.slate400} />
                  </View>
                  <Text style={s.actionCount}>{post.comments?.length || 0}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[s.actionButton, { marginLeft: 'auto' }]}>
                  <View style={s.actionIconWrap}>
                    <Share2 size={18} color={C.slate400} />
                  </View>
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))
        )}
      </ScrollView>

      {/* Create Post Modal */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={s.modalOverlay}>
            <View style={s.modalSheet}>
              <View style={s.modalHandle} />

              {showSuccess ? (
                <View style={s.successContainer}>
                  <View style={s.successIcon}>
                    <CheckCircle2 size={48} color={C.green} />
                  </View>
                  <Text style={s.successTitle}>Published Successfully!</Text>
                  <Text style={s.successSub}>Your post is now live for the community</Text>
                </View>
              ) : (
                <>
                  <View style={s.modalHeader}>
                    <View>
                      <Text style={s.modalTitle}>Share Your Thought</Text>
                      <Text style={s.modalSub}>Your post will be visible to everyone</Text>
                    </View>
                    <TouchableOpacity style={s.closeBtn} onPress={() => setModalVisible(false)}>
                      <X size={22} color={C.slate600} />
                    </TouchableOpacity>
                  </View>

                  <View style={s.authorRow}>
                    <Image
                      source={{ uri: user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name || 'U'}` }}
                      style={s.modalAvatar}
                    />
                    <TextInput
                      style={s.contentInput}
                      multiline
                      value={newContent}
                      onChangeText={setNewContent}
                      placeholder="What's on your mind today?"
                      placeholderTextColor={C.slate400}
                      textAlignVertical="top"
                    />
                  </View>

                  {/* Tag Chips */}
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.tagScroll}>
                    {tags.map((tag) => (
                      <TouchableOpacity
                        key={tag}
                        style={[s.tagChip, newTag === tag && s.tagChipActive]}
                        onPress={() => setNewTag(tag)}
                      >
                        <Text style={[s.tagChipText, newTag === tag && s.tagChipTextActive]}>{tag}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>

                  {/* Submit */}
                  <TouchableOpacity
                    style={[s.publishBtn, !newContent.trim() && { opacity: 0.5 }]}
                    onPress={handleCreatePost}
                    disabled={!newContent.trim() || loading}
                  >
                    {loading ? <ActivityIndicator color={C.white} /> : <Send size={18} color={C.white} />}
                    <Text style={s.publishBtnText}>Publish Post</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}
