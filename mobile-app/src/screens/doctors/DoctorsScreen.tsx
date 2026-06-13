import React from 'react';
import {
  View, Text, TouchableOpacity, Image,
  ActivityIndicator, TextInput, FlatList, Modal, ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search, Filter, Star, MapPin,
  ChevronRight, Calendar, ArrowLeft, Clock, Check, Info, ShieldCheck, Video, Building
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useDoctors } from './useDoctors';
import { styles as s } from './DoctorsScreen.styles';
import { theme } from '../../theme';
import { Doctor } from '../../types';

const C = theme.colors;

export default function DoctorsScreen() {
  const {
    loading,
    searchTerm,
    setSearchTerm,
    filteredDoctors,
    selectedDoctor,
    bookingModal,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    availableSlots,
    dates,
    sessionType,
    setSessionType,
    isSubmitting,
    handleBook,
    openBookingModal,
    closeBookingModal,
    router,
  } = useDoctors();

  const renderDoctor = ({ item, index }: { item: Doctor; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 100)}>
      <TouchableOpacity
        style={s.doctorCard}
        onPress={() => openBookingModal(item)}
      >
        <View style={s.cardTop}>
          <Image
            source={{ uri: item.image || item.profileImage || `https://ui-avatars.com/api/?name=${item.name}&background=random` }}
            style={s.avatar}
          />
          <View style={s.doctorInfo}>
            <View style={s.ratingRow}>
              <Star size={12} color={C.orange} fill={C.orange} />
              <Text style={s.ratingText}>4.9 (120 reviews)</Text>
            </View>
            <Text style={s.doctorName}>{item.name}</Text>
            <Text style={s.specialization}>{item.specialty || item.specialization || 'General Practitioner'}</Text>
          </View>
          <View style={s.priceTag}>
            <Text style={s.priceText}>EGP {item.consultationPrice || 350}</Text>
          </View>
        </View>

        <View style={s.doctorMeta}>
          <View style={s.metaItem}>
            <MapPin size={14} color={C.slate400} />
            <Text style={s.metaText}>{item.province || item.governorate || 'Cairo, Egypt'}</Text>
          </View>
          <View style={s.metaItem}>
            <Clock size={14} color={C.slate400} />
            <Text style={s.metaText}>{item.role || 'Specialist'}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={s.bookBtn}
          onPress={() => openBookingModal(item)}
        >
          <Text style={s.bookBtnText}>Book Appointment</Text>
          <ChevronRight size={16} color={C.white} />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView style={s.container}>
      {/* Custom Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={24} color={C.slate900} />
        </TouchableOpacity>
        <View>
          <Text style={s.headerTitle}>Find Doctor</Text>
          <Text style={s.headerSub}>Search by specialty or name</Text>
        </View>
      </View>

      <View style={s.searchContainer}>
        <View style={s.searchBar}>
          <Search size={20} color={C.slate400} />
          <TextInput
            style={s.searchInput}
            placeholder="Search doctors..."
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholderTextColor={C.slate400}
          />
        </View>
        <TouchableOpacity style={s.filterBtn}>
          <Filter size={20} color={C.slate900} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={C.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredDoctors}
          renderItem={renderDoctor}
          keyExtractor={(item) => item._id}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={s.emptyState}>
              <Text style={s.emptyText}>No doctors found</Text>
            </View>
          }
        />
      )}

      {/* Booking Modal */}
      <Modal visible={bookingModal} transparent animationType="slide" onRequestClose={closeBookingModal}>
        <View style={s.modalOverlay}>
          <Animated.View entering={FadeInUp} style={s.modalSheet}>
            <View style={s.modalHandle} />
            <Text style={s.modalTitle}>Book Appointment</Text>
            {selectedDoctor && (
              <>
                {/* Doctor Brief Info */}
                <View style={s.selectedDoc}>
                  <Image source={{ uri: selectedDoctor.image || selectedDoctor.profileImage || `https://ui-avatars.com/api/?name=${selectedDoctor.name}` }} style={s.modalAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={s.modalDocName}>{selectedDoctor.name}</Text>
                    <Text style={s.modalDocSpec}>{selectedDoctor.specialty || selectedDoctor.specialization || 'Specialist'}</Text>
                  </View>
                  <View style={s.priceBadge}>
                    <Text style={s.priceBadgeLabel}>Fee</Text>
                    <Text style={s.priceBadgeValue}>{selectedDoctor.consultationPrice || 350} EGP</Text>
                  </View>
                </View>

                {/* Session Type Selection */}
                <View style={s.inputGroup}>
                  <Text style={s.inputLabel}>Session Type</Text>
                  <View style={s.typeSelector}>
                    <TouchableOpacity
                      onPress={() => setSessionType('clinic')}
                      style={[s.typeBtn, sessionType === 'clinic' && s.typeBtnActive]}
                    >
                      <Building size={16} color={sessionType === 'clinic' ? C.white : C.slate600} />
                      <Text style={[s.typeBtnText, sessionType === 'clinic' && s.typeBtnTextActive]}>In Clinic</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setSessionType('online')}
                      style={[s.typeBtn, sessionType === 'online' && s.typeBtnActive]}
                    >
                      <Video size={16} color={sessionType === 'online' ? C.white : C.slate600} />
                      <Text style={[s.typeBtnText, sessionType === 'online' && s.typeBtnTextActive]}>Online / Video</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Date Selection Scroll */}
                <View style={s.inputGroup}>
                  <Text style={s.inputLabel}>Select Date</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.dateScroll}>
                    {dates.map((date, idx) => {
                      const isSelected = selectedDate?.toDateString() === date.toDateString();
                      return (
                        <TouchableOpacity
                          key={idx}
                          onPress={() => setSelectedDate(date)}
                          style={[s.dateItem, isSelected && s.dateItemActive]}
                        >
                          <Text style={[s.dateDay, isSelected && s.dateTextActive]}>
                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                          </Text>
                          <Text style={[s.dateNum, isSelected && s.dateTextActive]}>
                            {date.getDate()}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
                </View>

                {/* Time Slot Selector */}
                <View style={s.inputGroup}>
                  <Text style={s.inputLabel}>Select Time</Text>
                  {!selectedDate ? (
                    <View style={s.emptySlots}>
                      <Text style={s.emptySlotsText}>Please select a date first</Text>
                    </View>
                  ) : availableSlots.length > 0 ? (
                    <ScrollView style={s.slotsWrapper} contentContainerStyle={s.slotsGrid} showsVerticalScrollIndicator={false}>
                      {availableSlots.map((time, idx) => {
                        const isSelected = selectedTime === time;
                        return (
                          <TouchableOpacity
                            key={idx}
                            onPress={() => setSelectedTime(time)}
                            style={[s.slotItem, isSelected && s.slotItemActive]}
                          >
                            <Text style={[s.slotText, isSelected && s.slotTextActive]}>
                              {time}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>
                  ) : (
                    <View style={s.emptySlots}>
                      <Text style={s.emptySlotsText}>No available slots for this day</Text>
                    </View>
                  )}
                </View>

                <TouchableOpacity
                  style={[s.confirmBtn, (!selectedTime || isSubmitting) && s.btnDisabled]}
                  onPress={handleBook}
                  disabled={!selectedTime || isSubmitting}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color={C.white} />
                  ) : (
                    <>
                      <Check size={20} color={C.white} />
                      <Text style={s.confirmBtnText}>Confirm Booking & Pay</Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity style={s.cancelBtn} onPress={closeBookingModal}>
                  <Text style={s.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
