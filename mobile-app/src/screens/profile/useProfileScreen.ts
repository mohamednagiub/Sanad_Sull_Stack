import { useState } from 'react';
import { Platform, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { logout } from '../../store/slices/authSlice';

export function useProfileScreen() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, bookings = [] } = useSelector((state: any) => state.auth);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const isDoctor = user?.role === 'doctor';

  // ─── Stats ────────────────────────────────────────────────────────────────
  const confirmedCount = (Array.isArray(bookings) ? bookings : []).filter(
    (b: any) => b.status === 'confirmed',
  ).length;
  const totalCount = Array.isArray(bookings) ? bookings.length : 0;

  const stats = [
    {
      label: t('profile.bookings_label'),
      value: totalCount.toString(),
      iconName: 'Calendar' as const,
      bg: '#eff6ff',
    },
    {
      label: t('profile.confirmed_label'),
      value: confirmedCount.toString(),
      iconName: 'Heart' as const,
      bg: '#fff1f2',
    },
    {
      label: t('profile.rating_label'),
      value: '4.9',
      iconName: 'Star' as const,
      bg: '#fefce8',
    },
  ];

  // ─── Language Toggle ───────────────────────────────────────────────────────
  const toggleLanguage = () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };

  // ─── Logout ────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    const confirmLogout = () => {
      (dispatch as any)(logout());
      router.replace('/login');
    };

    if (Platform.OS === 'web') {
      if (confirm(t('profile.logout_confirm'))) {
        confirmLogout();
      }
    } else {
      Alert.alert(t('profile.logout'), t('profile.logout_confirm'), [
        { text: t('profile.cancel'), style: 'cancel' },
        { text: t('profile.logout'), style: 'destructive', onPress: confirmLogout },
      ]);
    }
  };

  // ─── Menu Sections ─────────────────────────────────────────────────────────
  const menuSections = [
    {
      title: t('profile.account'),
      items: [
        {
          iconName: 'Settings' as const,
          bg: '#eff6ff',
          label: t('profile.edit_settings'),
          onPress: () => router.push('/settings'),
        },
        ...(isDoctor
          ? [
              {
                iconName: 'Calendar' as const,
                bg: '#fff7ed',
                label: t('profile.practice_schedule'),
                onPress: () => router.push('/schedule'),
              },
              {
                iconName: 'Users' as const,
                bg: '#f5f3ff',
                label: t('profile.patients_list'),
                onPress: () => router.push('/patients'),
              },
            ]
          : [
              {
                iconName: 'FileText' as const,
                bg: '#f5f3ff',
                label: t('profile.medical_profile'),
                onPress: () => router.push('/(tabs)/medical'),
              },
              {
                iconName: 'Calendar' as const,
                bg: '#fff7ed',
                label: t('profile.my_appointments'),
                onPress: () => router.push('/(tabs)/appointments'),
              },
            ]),
        {
          iconName: 'Video' as const,
          bg: '#f0fdfa',
          label: t('profile.video_sessions'),
          onPress: () => {},
        },
        {
          iconName: 'BookOpen' as const,
          bg: '#eff6ff',
          label: t('profile.sanad_academy'),
          onPress: () => router.push('/academy'),
        },
        {
          iconName: 'ShoppingBag' as const,
          bg: '#fff7ed',
          label: t('profile.medical_shop'),
          onPress: () => router.push('/shop'),
        },
      ],
    },
    {
      title: t('profile.preferences'),
      items: [
        {
          iconName: 'Bell' as const,
          bg: '#eff6ff',
          label: t('profile.notifications'),
          toggle: true as const,
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
        },
        {
          iconName: 'Globe' as const,
          bg: '#eef2ff',
          label: t('profile.language'),
          value: t('profile.language_value'),
          onPress: toggleLanguage,
        },
        {
          iconName: 'Shield' as const,
          bg: '#f0fdf4',
          label: t('profile.privacy'),
          onPress: () => {},
        },
      ],
    },
  ];

  // ─── Profile image ─────────────────────────────────────────────────────────
  const profileImage = user?.profileImage
    ? user.profileImage.replace('localhost', '192.168.1.13')
    : null;

  const avatarUri =
    profileImage || `https://ui-avatars.com/api/?name=${user?.name || 'U'}`;

  return {
    t,
    user,
    isDoctor,
    stats,
    menuSections,
    notificationsEnabled,
    setNotificationsEnabled,
    handleLogout,
    avatarUri,
    router,
  };
}
