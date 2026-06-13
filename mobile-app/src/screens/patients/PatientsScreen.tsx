import React from 'react';
import {
  View, Text, TouchableOpacity, Image,
  ActivityIndicator, TextInput, FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Search, Filter, Plus, MapPin, FileText, ChevronRight, User
} from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { usePatients } from './usePatients';
import { styles as s } from './PatientsScreen.styles';
import { theme } from '../../theme';
import { PatientType } from '../../types';

const C = theme.colors;

export default function PatientsScreen() {
  const {
    t,
    router,
    loading,
    searchTerm,
    setSearchTerm,
    filteredPatients,
  } = usePatients();

  const renderPatient = ({ item, index }: { item: PatientType; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 100)}>
      <TouchableOpacity
        style={s.patientCard}
        onPress={() => router.push({ pathname: '/patient/[id]', params: { id: item._id, data: JSON.stringify(item) } })}
      >
        <View style={s.cardTop}>
          <Image
            source={{ uri: item.profileImage || `https://ui-avatars.com/api/?name=${item.name}&background=random` }}
            style={s.avatar}
          />
          <View style={s.patientInfo}>
            <Text style={s.patientName}>{item.name}</Text>
            <Text style={s.patientPhone}>{item.phone || 'No Phone'}</Text>
          </View>
          <ChevronRight size={20} color={C.slate200} />
        </View>

        <View style={s.statsRow}>
          <View style={s.statBox}>
            <Text style={s.statLabel}>{t('auth.complete.condition')}</Text>
            <Text style={s.statValue} numberOfLines={1}>{item.condition || '--'}</Text>
          </View>
          <View style={s.statBox}>
            <Text style={s.statLabel}>{t('medical.blood_group')}</Text>
            <Text style={[s.statValue, { color: C.red }]}>{item.bloodGroup || '--'}</Text>
          </View>
        </View>

        <View style={s.cardFooter}>
          <View style={s.footerItem}>
            <MapPin size={12} color={C.slate400} />
            <Text style={s.footerText}>{item.governorate || 'N/A'}</Text>
          </View>
          <View style={s.footerItem}>
            <FileText size={12} color={C.primary} />
            <Text style={[s.footerText, { color: C.primary }]}>{t('medical.health_documents')}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <View>
          <Text style={s.headerTitle}>{t('profile.patients_list')}</Text>
          <Text style={s.headerSub}>{t('appointments.subtitle')}</Text>
        </View>
        <TouchableOpacity style={s.addBtn}>
          <Plus size={24} color={C.white} />
        </TouchableOpacity>
      </View>

      <View style={s.searchContainer}>
        <View style={s.searchBar}>
          <Search size={20} color={C.slate400} />
          <TextInput
            style={s.searchInput}
            placeholder={t('appointments.search_placeholder')}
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
      ) : filteredPatients.length === 0 ? (
        <View style={s.emptyState}>
          <User size={64} color={C.slate100} />
          <Text style={s.emptyText}>{t('appointments.no_sessions')}</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPatients}
          renderItem={renderPatient}
          keyExtractor={(item) => item._id}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
