import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  ActivityIndicator, Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Users, Calendar, Star, CheckCircle2, AlertCircle,
  TrendingUp, Activity, UserPlus, FileText, CreditCard,
  ChevronRight, Video, Stethoscope, Heart, Check, X, Search, Clock,
  Sparkles, ShoppingBag, BookOpen, Gamepad2
} from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { useHome } from './useHome';
import { styles as s } from './HomeScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function HomeScreen() {
  const {
    t,
    router,
    user,
    bookings,
    doctors,
    loading,
    selectedBooking,
    modalVisible,
    setModalVisible,
    handleBookingPress,
  } = useHome();

  const stats = {
    doctor: [
      { label: t('stats.total_patients'), value: bookings.length.toString(), icon: <Users size={22} color={C.primary} />, bg: '#eff6ff', growth: '+5%' },
      { label: t('stats.confirmed'), value: bookings.filter((b: any) => b.status === 'confirmed').length.toString(), icon: <Calendar size={22} color={C.primary} />, bg: '#f0f9ff', growth: '+12%' },
      { label: t('stats.rating'), value: '4.9', icon: <Star size={22} color="#eab308" />, bg: '#fefce8', growth: '+0.2' },
    ],
    patient: [
      { label: t('stats.my_bookings'), value: bookings.length.toString(), icon: <Calendar size={22} color={C.primary} />, bg: '#eff6ff', growth: '' },
      { label: t('stats.confirmed'), value: bookings.filter((b: any) => b.status === 'confirmed').length.toString(), icon: <CheckCircle2 size={22} color={C.green} />, bg: '#f0fdf4', growth: '' },
      { label: t('stats.pending'), value: bookings.filter((b: any) => b.status === 'pending').length.toString(), icon: <AlertCircle size={22} color={C.orange} />, bg: '#fff7ed', growth: '' },
    ],
  };

  const currentStats = user?.role === 'doctor' ? stats.doctor : stats.patient;

  const quickActions = [
    { icon: <UserPlus size={22} color={C.primary} />, label: t('actions.new_patient'), bg: '#eff6ff', roles: ['doctor'] },
    { icon: <FileText size={22} color={C.primary} />, label: t('actions.prescription'), bg: '#f0f9ff', roles: ['doctor'] },
    { icon: <Search size={22} color={C.primary} />, label: t('actions.find_doctor'), bg: '#eff6ff', roles: ['patient'], onPress: () => router.push('/doctors') },
    { icon: <Stethoscope size={22} color={C.secondary} />, label: t('actions.specialists'), bg: '#fff7ed', roles: ['patient'], onPress: () => router.push('/doctors') },
    { icon: <BookOpen size={22} color={C.primary} />, label: t('actions.academy'), bg: '#eff6ff', roles: ['doctor', 'patient'], onPress: () => router.push('/academy') },
    { icon: <ShoppingBag size={22} color={C.secondary} />, label: t('actions.shop'), bg: '#fff7ed', roles: ['doctor', 'patient'], onPress: () => router.push('/shop') },
    { icon: <Gamepad2 size={22} color={C.primary} />, label: t('actions.games'), bg: '#eff6ff', roles: ['doctor', 'patient'], onPress: () => router.push('/games' as any) },
    { icon: <Activity size={22} color={C.orange} />, label: t('actions.reports'), bg: '#fff7ed', roles: ['doctor', 'patient'] },
    { icon: <CreditCard size={22} color={C.green} />, label: t('actions.payments'), bg: '#f0fdf4', roles: ['doctor', 'patient'] },
  ].filter((a: any) => !a.roles || a.roles.includes(user?.role));

  const statusColor = (status: any) => {
    if (status === 'confirmed') return { bg: '#f0fdf4', text: C.green };
    if (status === 'cancelled') return { bg: '#fff1f2', text: C.red };
    return { bg: '#fff7ed', text: C.orange };
  };

  const profileImage = user?.profileImage
    ? user.profileImage.replace('localhost', '192.168.1.13')
    : null;

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={s.container}>
        <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

          {/* Welcome Hero */}
          <Animated.View entering={FadeInDown.delay(100)} style={s.hero}>
            <View style={s.heroOverlay1} />
            <View style={s.heroOverlay2} />
            <View style={s.heroContent}>
              <View>
                <View style={s.heroBadge}>
                  <View style={s.heroDot} />
                  <Text style={s.heroBadgeText}>{t('common.system_online')}</Text>
                </View>
                <Text style={s.heroTitle}>{t('common.welcome_back')}{'\n'}{user?.name || 'User'}!</Text>
                <Text style={s.heroSub}>{user?.role === 'doctor' ? t('common.doctor_subtitle') : t('common.patient_subtitle')}</Text>
              </View>
              <Image
                source={{
                  uri: profileImage || `https://ui-avatars.com/api/?name=${user?.name || 'U'}`
                }}
                style={s.heroAvatar}
              />
            </View>
          </Animated.View>

          {/* Stats */}
          <Animated.View entering={FadeInUp.delay(200)} style={s.section}>
            <Text style={s.sectionTitle}>{t('common.overview')}</Text>
            <View style={s.statsGrid}>
              {currentStats.map((stat, i) => (
                <View key={i} style={s.statCard}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <View style={[s.statIcon, { backgroundColor: stat.bg }]}>{stat.icon}</View>
                    {stat.growth ? (
                      <View style={s.growthBadge}>
                        <TrendingUp size={10} color={C.green} />
                        <Text style={s.growthText}>{stat.growth}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={s.statLabel}>{stat.label}</Text>
                  <Text style={s.statValue}>{stat.value}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Patient Specific: Find Doctors */}
          {user?.role === 'patient' && (
            <Animated.View entering={FadeInUp.delay(250)} style={s.section}>
              <View style={s.sectionHeader}>
                <Text style={s.sectionTitle}>{t('common.top_doctors')}</Text>
                <TouchableOpacity style={s.seeAllBtn} onPress={() => router.push('/doctors')}>
                  <ChevronRight size={18} color={C.primary} />
                </TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
                {doctors.map((doc: any, i: any) => (
                  <TouchableOpacity key={i} style={s.doctorCard} onPress={() => router.push('/doctors')}>
                    <Image
                      source={{ uri: doc.profileImage || `https://ui-avatars.com/api/?name=${doc.name}&background=random` }}
                      style={s.doctorAvatar}
                    />
                    <Text style={s.doctorName} numberOfLines={1}>{doc.name}</Text>
                    <Text style={s.doctorSub}>{doc.specialty || t('common.generalist')}</Text>
                    <View style={s.doctorRating}>
                      <Star size={10} color="#eab308" fill="#eab308" />
                      <Text style={s.ratingText}>4.9 (120+)</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </Animated.View>
          )}

          {/* Recent Appointments */}
          <Animated.View entering={FadeInUp.delay(300)} style={s.section}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitle}>{user?.role === 'doctor' ? t('common.clinical_schedule') : t('common.my_appointments')}</Text>
              <TouchableOpacity style={s.seeAllBtn} onPress={() => router.push('/(tabs)/appointments')}>
                <ChevronRight size={18} color={C.primary} />
              </TouchableOpacity>
            </View>
            <View style={s.card}>
              {loading ? (
                <ActivityIndicator color={C.primary} style={{ paddingVertical: 30 }} />
              ) : bookings.length === 0 ? (
                <View style={s.emptyContainer}>
                  <Calendar size={40} color={C.slate200} />
                  <Text style={s.emptyText}>{t('common.no_appointments')}</Text>
                </View>
              ) : (
                bookings.slice(0, 4).map((booking: any, i: any) => {
                  const sc = statusColor(booking.status);
                  return (
                    <TouchableOpacity
                      key={i}
                      style={[s.bookingRow, i < bookings.slice(0, 4).length - 1 && s.bookingBorder]}
                      onPress={() => handleBookingPress(booking)}
                    >
                      <Image
                        source={{ uri: `https://ui-avatars.com/api/?name=${user?.role === 'doctor' ? booking.patientName : booking.doctorName}&background=random` }}
                        style={s.bookingAvatar}
                      />
                      <View style={{ flex: 1 }}>
                        <Text style={s.bookingName}>
                          {user?.role === 'doctor' ? booking.patientName : booking.doctorName}
                        </Text>
                        <Text style={s.bookingMeta}>
                          {booking.time} · {booking.date} · <Text style={{ color: C.primary }}>{booking.sessionType}</Text>
                        </Text>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        {booking.status === 'confirmed' && booking.sessionType === 'online' && (
                          <TouchableOpacity style={s.joinBtn} onPress={() => router.push({ pathname: '/session', params: { id: booking.id } })}>
                            <Video size={12} color={C.white} />
                            <Text style={s.joinBtnText}>{t('common.join')}</Text>
                          </TouchableOpacity>
                        )}
                        <View style={[s.statusBadge, { backgroundColor: sc.bg }]}>
                          <Text style={[s.statusText, { color: sc.text }]}>{booking.status}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          </Animated.View>

          {/* Quick Actions */}
          <Animated.View entering={FadeInUp.delay(400)} style={s.section}>
            <Text style={s.sectionTitle}>{t('common.quick_actions')}</Text>
            <View style={s.card}>
              <View style={s.actionsGrid}>
                {quickActions.map((a, i) => (
                  <TouchableOpacity key={i} style={s.actionBtn} onPress={a.onPress}>
                    <View style={[s.actionIcon, { backgroundColor: a.bg }]}>{a.icon}</View>
                    <Text style={s.actionLabel}>{a.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </Animated.View>

          {/* Health Tip / Insight */}
          <Animated.View entering={FadeInUp.delay(500)} style={[s.section, { marginBottom: 0 }]}>
            <View style={s.perfCard}>
              <View style={s.perfOverlay} />
              <View style={[s.actionIcon, { backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 16 }]}>
                {user?.role === 'doctor' ? <Activity size={24} color={C.white} /> : <Heart size={24} color={C.white} />}
              </View>
              <Text style={s.perfTitle}>{user?.role === 'doctor' ? t('common.perf_insights') : t('common.daily_tip')}</Text>
              <Text style={s.perfSub}>
                {user?.role === 'doctor'
                  ? t('common.doctor_perf_sub')
                  : t('common.patient_tip_sub')}
              </Text>
              <TouchableOpacity style={s.perfBtn}>
                <Text style={s.perfBtnText}>{user?.role === 'doctor' ? t('common.view_analytics') : t('common.read_more')}</Text>
                <ChevronRight size={16} color={C.white} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Care Specializations */}
          <Animated.View entering={FadeInUp.delay(600)} style={s.section}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitle}>{t('common.specializations')}</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
              {[
                { title: t('specializations.autism'), desc: t('specializations.autism_desc'), icon: '🧩', bg: '#eff6ff' },
                { title: t('specializations.cognitive'), desc: t('specializations.cognitive_desc'), icon: '🧠', bg: '#fff7ed' },
                { title: t('specializations.muscle'), desc: t('specializations.muscle_desc'), icon: '💪', bg: '#f0fdf4' },
                { title: t('specializations.family'), desc: t('specializations.family_desc'), icon: '👨‍👩‍👧‍👦', bg: '#fef2f2' },
              ].map((service, i) => (
                <TouchableOpacity key={i} style={s.serviceCard}>
                  <View style={[s.serviceIcon, { backgroundColor: service.bg }]}>
                    <Text style={{ fontSize: 24 }}>{service.icon}</Text>
                  </View>
                  <Text style={s.serviceTitle}>{service.title}</Text>
                  <Text style={s.serviceDesc}>{service.desc}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>

          <View style={{ height: 40 }} />
        </ScrollView>

        {/* Floating AI Button */}
        <TouchableOpacity style={s.floatingAI} onPress={() => router.push('/ai-chat')}>
          <View style={s.aiGlow} />
          <Sparkles size={24} color={C.white} />
        </TouchableOpacity>

        {/* Booking Modal (Doctor Only) */}
        <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
          <View style={s.modalOverlay}>
            <View style={s.modalSheet}>
              <View style={s.modalHandle} />
              <Text style={s.modalTitle}>{t('common.review_booking')}</Text>
              {selectedBooking && (
                <>
                  <View style={s.modalPatient}>
                    <Image
                      source={{ uri: `https://ui-avatars.com/api/?name=${selectedBooking.patientName}&background=random` }}
                      style={s.modalAvatar}
                    />
                    <View>
                      <Text style={s.modalPatientName}>{selectedBooking.patientName}</Text>
                      <Text style={s.modalPatientRole}>{t('common.registered_patient')}</Text>
                    </View>
                  </View>
                  <View style={s.modalInfo}>
                    <View style={s.modalInfoItem}>
                      <Calendar size={14} color={C.primary} />
                      <Text style={s.modalInfoLabel}>{t('common.date')}</Text>
                      <Text style={s.modalInfoValue}>{selectedBooking.date}</Text>
                    </View>
                    <View style={s.modalInfoItem}>
                      <Clock size={14} color={C.primary} />
                      <Text style={s.modalInfoLabel}>{t('common.time')}</Text>
                      <Text style={s.modalInfoValue}>{selectedBooking.time}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={s.approveBtn} onPress={() => setModalVisible(false)}>
                    <Check size={18} color={C.white} />
                    <Text style={s.approveBtnText}>{t('common.approve')}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={s.rejectBtn} onPress={() => setModalVisible(false)}>
                    <X size={18} color={C.red} />
                    <Text style={s.rejectBtnText}>{t('common.reject')}</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </View>
  );
}
