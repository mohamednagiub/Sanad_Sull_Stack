import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  TextInput, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Calendar, Video, MapPin, Check, X,
  Search, ChevronLeft, ChevronRight,
  Inbox, CheckCircle2
} from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import * as WebBrowser from 'expo-web-browser';
import { useAppointments } from './useAppointments';
import { styles as s } from './AppointmentsScreen.styles';
import { theme } from '../../theme';
import { Booking } from '../../types';

const C = theme.colors;

export default function AppointmentsScreen() {
  const {
    t,
    DAYS,
    user,
    loading,
    selectedDate,
    setSelectedDate,
    searchTerm,
    setSearchTerm,
    weekDays,
    pendingRequests,
    filteredBookings,
    dayBookings,
    handleStatusUpdate,
    locale,
  } = useAppointments();

  return (
    <SafeAreaView style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.headerTitle}>{t('appointments.title')}</Text>
          <Text style={s.headerSub}>{t('appointments.subtitle')}</Text>
        </View>
        <View style={s.headerStats}>
          <View style={s.statPill}>
            <Inbox size={14} color={C.orange} />
            <Text style={[s.statPillText, { color: C.orange }]}>{pendingRequests.length} {t('appointments.pending_label')}</Text>
          </View>
          <View style={[s.statPill, { borderColor: '#bae6fd' }]}>
            <CheckCircle2 size={14} color={C.primary} />
            <Text style={[s.statPillText, { color: C.primary }]}>{dayBookings.filter(b => b.status === 'confirmed').length} {t('appointments.today_label')}</Text>
          </View>
        </View>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>

        {/* Pending Requests */}
        {user?.role === 'doctor' && pendingRequests.length > 0 && (
          <Animated.View entering={FadeInUp.delay(100)} style={s.section}>
            <View style={s.sectionTitleRow}>
              <View style={s.orangeDot} />
              <Text style={s.sectionTitle}>{t('appointments.pending_requests')}</Text>
            </View>
            {pendingRequests.map((booking, i) => (
              <BookingCard
                key={booking.id || booking._id}
                booking={booking}
                role={user?.role}
                isPending
                onUpdate={handleStatusUpdate}
                onJoin={handleJoinSession}
                index={i}
                t={t}
              />
            ))}
          </Animated.View>
        )}

        {/* Week Calendar Strip */}
        <Animated.View entering={FadeInUp.delay(200)} style={s.section}>
          <View style={s.calendarCard}>
            <View style={s.calendarHeader}>
              <TouchableOpacity style={s.calNavBtn}>
                <ChevronLeft size={18} color={C.slate600} />
              </TouchableOpacity>
              <Text style={s.calMonthText}>
                {selectedDate.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}
              </Text>
              <TouchableOpacity style={s.calNavBtn}>
                <ChevronRight size={18} color={C.slate600} />
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 4 }}>
              {weekDays.map((date, idx) => {
                const isActive = date.toDateString() === selectedDate.toDateString();
                const isToday = date.toDateString() === new Date().toDateString();
                return (
                  <TouchableOpacity
                    key={idx}
                    style={[s.dayPill, isActive && s.dayPillActive]}
                    onPress={() => setSelectedDate(date)}
                  >
                    <Text style={[s.dayName, isActive && s.dayNameActive]}>{DAYS[date.getDay()]}</Text>
                    <Text style={[s.dayNum, isActive && s.dayNumActive]}>{date.getDate()}</Text>
                    {isToday && !isActive && <View style={s.todayDot} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </Animated.View>

        {/* Schedule List */}
        <Animated.View entering={FadeInUp.delay(300)} style={s.section}>
          <View style={s.sectionTitleRow}>
            <Text style={s.sectionTitle}>
              {selectedDate.toLocaleDateString(locale, { weekday: 'long' })} {t('appointments.sessions')}
            </Text>
          </View>

          {/* Search */}
          <View style={s.searchBar}>
            <Search size={16} color={C.slate400} />
            <TextInput
              style={s.searchInput}
              placeholder={t('appointments.search_placeholder')}
              placeholderTextColor={C.slate400}
              value={searchTerm}
              onChangeText={setSearchTerm}
            />
          </View>

          {loading ? (
            <ActivityIndicator color={C.primary} style={{ paddingVertical: 40 }} />
          ) : filteredBookings.length === 0 ? (
            <View style={s.emptyBox}>
              <Calendar size={48} color={C.slate200} />
              <Text style={s.emptyText}>{t('appointments.no_sessions')}</Text>
            </View>
          ) : (
            filteredBookings.map((booking, i) => (
              <BookingCard
                key={booking.id || booking._id}
                booking={booking}
                role={user?.role}
                onUpdate={handleStatusUpdate}
                onJoin={handleJoinSession}
                index={i}
                t={t}
              />
            ))
          )}
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  );
}

const handleJoinSession = async (bookingId: string) => {
  const roomName = `Sanad_Health_Session_${bookingId}`;
  const url = `https://meet.jit.si/${roomName}`;
  await WebBrowser.openBrowserAsync(url, {
    presentationStyle: WebBrowser.WebBrowserPresentationStyle.FULL_SCREEN,
  });
};

interface BookingCardProps {
  booking: Booking & { sessionType?: string };
  role?: string;
  isPending?: boolean;
  onUpdate: (id: string, status: string) => void;
  onJoin: (id: string) => void;
  index: number;
  t: (key: string) => string;
}

function BookingCard({ booking, role, isPending, onUpdate, onJoin, index, t }: BookingCardProps) {
  const isDoctor = role === 'doctor';
  const statusStyle = (status?: string) => {
    if (status === 'confirmed') return { bg: '#f0fdf4', text: C.green };
    if (status === 'cancelled') return { bg: '#fff1f2', text: C.red };
    return { bg: '#fff7ed', text: C.orange };
  };
  const sc = statusStyle(booking.status);

  return (
    <Animated.View entering={FadeInUp.delay(index * 60)} style={[s.bookingCard, isPending && s.bookingCardPending]}>
      {/* Time Badge */}
      <View style={[s.timeBadge, isPending && s.timeBadgePending]}>
        <Text style={[s.timeText, isPending && { color: C.white }]}>
          {booking.time?.split(' ')[0] || '--'}
        </Text>
        <Text style={[s.timeAmpm, isPending && { color: 'rgba(255,255,255,0.6)' }]}>
          {booking.time?.split(' ')[1] || ''}
        </Text>
      </View>

      {/* User Info */}
      <View style={s.bookingInfo}>
        <Image
          source={{ uri: `https://ui-avatars.com/api/?name=${isDoctor ? booking.patientName : booking.doctorName}&background=random` }}
          style={s.bookingAvatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={s.bookingName}>
            {isDoctor ? booking.patientName : booking.doctorName}
          </Text>
          <View style={s.bookingMeta}>
            <Calendar size={10} color={isPending ? C.orange : C.primary} />
            <Text style={s.bookingMetaText}>{booking.date}</Text>
            <View style={s.metaDot} />
            {booking.sessionType === 'online'
              ? <Video size={10} color={C.primary} />
              : <MapPin size={10} color={C.slate400} />}
            <Text style={[s.bookingMetaText, { color: booking.sessionType === 'online' ? C.primary : C.slate400 }]}>
              {booking.sessionType}
            </Text>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={s.bookingActions}>
        <View style={[s.statusBadge, { backgroundColor: sc.bg }]}>
          <Text style={[s.statusText, { color: sc.text }]}>{booking.status}</Text>
        </View>
        {isDoctor && booking.status === 'pending' && (
          <>
            <TouchableOpacity
              style={[s.actionIconBtn, { backgroundColor: '#f0fdf4' }]}
              onPress={() => onUpdate(booking.id || booking._id || '', 'confirmed')}
            >
              <Check size={16} color={C.green} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[s.actionIconBtn, { backgroundColor: '#fff1f2' }]}
              onPress={() => onUpdate(booking.id || booking._id || '', 'cancelled')}
            >
              <X size={16} color={C.red} />
            </TouchableOpacity>
          </>
        )}
        {booking.status === 'confirmed' && booking.sessionType === 'online' && (
          <TouchableOpacity
            style={s.joinBtn}
            onPress={() => onJoin(booking.id || booking._id || '')}
          >
            <Video size={12} color={C.white} />
            <Text style={s.joinBtnText}>{t('common.join')}</Text>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
}
