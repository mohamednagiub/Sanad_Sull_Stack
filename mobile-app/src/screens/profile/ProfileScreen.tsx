import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import {
  User, Calendar, Settings, Bell, Shield, LogOut,
  ChevronRight, Heart, Star, Edit2, Camera, Video,
  Award, Globe, FileText, Users, BookOpen, ShoppingBag,
} from 'lucide-react-native';
import { useProfileScreen } from './useProfileScreen';
import { profileStyles as s } from './ProfileScreen.styles';

const ICON_MAP: Record<string, any> = {
  Calendar, Settings, Bell, Shield, Globe, FileText,
  Video, BookOpen, ShoppingBag, Users,
  Heart, Star,
};

const ICON_COLORS: Record<string, string> = {
  Calendar: '#0ea5e9',
  Settings: '#0ea5e9',
  Bell: '#0ea5e9',
  BookOpen: '#0ea5e9',
  Globe: '#6366f1',
  Shield: '#22c55e',
  FileText: '#8b5cf6',
  Users: '#8b5cf6',
  Video: '#14b8a6',
  ShoppingBag: '#f97316',
  Heart: '#ef4444',
  Star: '#eab308',
};

function MenuIcon({ name, bg }: { name: string; bg: string }) {
  const Icon = ICON_MAP[name] ?? User;
  const color = ICON_COLORS[name] ?? '#0ea5e9';
  return (
    <View style={[s.menuIcon, { backgroundColor: bg }]}>
      <Icon size={20} color={color} />
    </View>
  );
}

function StatIcon({ name, bg }: { name: string; bg: string }) {
  const Icon = ICON_MAP[name] ?? User;
  const color = ICON_COLORS[name] ?? '#0ea5e9';
  return (
    <View style={[s.statIcon, { backgroundColor: bg }]}>
      <Icon size={20} color={color} />
    </View>
  );
}

export default function ProfileScreen() {
  const {
    t, user, stats, menuSections,
    handleLogout, avatarUri, router,
  } = useProfileScreen();

  return (
    <SafeAreaView style={s.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
      >
        {/* Profile Hero */}
        <Animated.View entering={FadeInDown.delay(100)} style={s.hero}>
          <View style={s.heroOverlay} />
          <View style={s.heroOverlay2} />
          <TouchableOpacity style={s.avatarWrap}>
            <Image source={{ uri: avatarUri }} style={s.avatar} />
            <View style={s.cameraBtn}>
              <Camera size={14} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={s.name}>{user?.name || 'User Name'}</Text>
          <View style={s.roleBadge}>
            <Award size={12} color="#0ea5e9" />
            <Text style={s.roleText}>{user?.role?.toUpperCase() || t('profile.member')}</Text>
          </View>
          {user?.email && <Text style={s.email}>{user.email}</Text>}
          <TouchableOpacity style={s.editBtn} onPress={() => router.push('/settings')}>
            <Edit2 size={14} color="#fff" />
            <Text style={s.editBtnText}>{t('profile.edit_profile')}</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Stats Row */}
        <Animated.View entering={FadeInUp.delay(200)} style={s.statsRow}>
          {stats.map((stat, i) => (
            <View key={i} style={s.statCard}>
              <StatIcon name={stat.iconName} bg={stat.bg} />
              <Text style={s.statValue}>{stat.value}</Text>
              <Text style={s.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Menu Sections */}
        {menuSections.map((section, si) => (
          <Animated.View
            key={si}
            entering={FadeInUp.delay(300 + si * 100)}
            style={s.section}
          >
            <Text style={s.sectionTitle}>{section.title}</Text>
            <View style={s.card}>
              {section.items.map((item: any, i: number) => (
                <TouchableOpacity
                  key={i}
                  style={[s.menuItem, i < section.items.length - 1 && s.menuItemBorder]}
                  onPress={item.onPress}
                  disabled={!!item.toggle}
                  activeOpacity={0.7}
                >
                  <MenuIcon name={item.iconName} bg={item.bg} />
                  <Text style={s.menuLabel}>{item.label}</Text>
                  <View style={s.menuRight}>
                    {item.toggle ? (
                      <Switch
                        value={item.value}
                        onValueChange={item.onToggle}
                        trackColor={{ false: '#e2e8f0', true: '#0ea5e9' }}
                        thumbColor="#fff"
                      />
                    ) : (
                      <>
                        {item.value && <Text style={s.menuValue}>{item.value}</Text>}
                        <ChevronRight size={16} color="#94a3b8" />
                      </>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        ))}

        {/* Logout */}
        <Animated.View entering={FadeInUp.delay(500)} style={[s.section, { marginBottom: 0 }]}>
          <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
            <LogOut size={20} color="#ef4444" />
            <Text style={s.logoutText}>{t('profile.logout')}</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={s.version}>{t('profile.version')}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
