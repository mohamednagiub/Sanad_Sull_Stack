import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft, Phone, Mail, MapPin,
  Droplets, Ruler, Weight, Shield, AlertCircle, Heart
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { usePatientDetail } from './usePatientDetail';
import { styles as s } from './PatientDetailScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

const VitalBox = ({ label, value, icon, color }: { label: string; value: string; icon: React.ReactNode; color: string }) => (
  <View style={[s.vitalBox, { backgroundColor: C.white }]}>
    <View style={[s.vitalIcon, { backgroundColor: color }]}>{icon}</View>
    <Text style={s.vitalLabel}>{label}</Text>
    <Text style={s.vitalValue}>{value || '--'}</Text>
  </View>
);

export default function PatientRecordScreen() {
  const { router, patient } = usePatientDetail();

  if (!patient) return null;

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={24} color={C.slate900} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Medical Record</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Identity Section */}
        <Animated.View entering={FadeInDown} style={s.profileCard}>
          <View style={s.profileTop}>
            <Image
              source={{ uri: patient.profileImage || `https://ui-avatars.com/api/?name=${patient.name}&background=random` }}
              style={s.avatar}
            />
            <View style={s.profileMeta}>
              <Text style={s.name}>{patient.name}</Text>
              <View style={s.badge}>
                <Shield size={12} color={C.primary} />
                <Text style={s.badgeText}>Verified Patient</Text>
              </View>
            </View>
          </View>

          <View style={s.contactRow}>
            <View style={s.contactItem}>
              <Phone size={14} color={C.slate400} />
              <Text style={s.contactText}>{patient.phone || 'N/A'}</Text>
            </View>
            <View style={s.contactItem}>
              <Mail size={14} color={C.slate400} />
              <Text style={s.contactText} numberOfLines={1}>{patient.email}</Text>
            </View>
          </View>

          <View style={s.locationItem}>
            <MapPin size={14} color={C.slate400} />
            <Text style={s.contactText}>{patient.governorate || '--'}, {patient.city || '--'}</Text>
          </View>
        </Animated.View>

        {/* Vitals Grid */}
        <View style={s.vitalsGrid}>
          <VitalBox label="Blood" value={patient.bloodGroup || ''} icon={<Droplets size={20} color={C.red} />} color="#fef2f2" />
          <VitalBox label="Height" value={`${patient.height || '--'} cm`} icon={<Ruler size={20} color="#3b82f6" />} color="#eff6ff" />
          <VitalBox label="Weight" value={`${patient.weight || '--'} kg`} icon={<Weight size={20} color="#f59e0b" />} color="#fffbeb" />
        </View>

        {/* Clinical Info */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Condition & Diagnosis</Text>
          <Animated.View entering={FadeInUp.delay(200)} style={s.diagnosisCard}>
            <View style={s.diagHeader}>
              <Heart size={20} color={C.red} />
              <Text style={s.diagTitle}>{patient.condition || 'No active condition'}</Text>
            </View>
            <Text style={s.diagDetails}>{patient.conditionDetails || 'No additional clinical notes available for this patient.'}</Text>
          </Animated.View>
        </View>

        <View style={s.gridRow}>
          <View style={[s.section, { flex: 1 }]}>
            <Text style={s.sectionTitle}>Medications</Text>
            <View style={s.listCard}>
              {patient.medications ? patient.medications.split(',').map((m, i) => (
                <View key={i} style={s.listItem}>
                  <View style={s.listDot} />
                  <Text style={s.listText}>{m.trim()}</Text>
                </View>
              )) : <Text style={s.emptyText}>None</Text>}
            </View>
          </View>
          <View style={[s.section, { flex: 1 }]}>
            <Text style={s.sectionTitle}>Allergies</Text>
            <View style={s.listCard}>
              {patient.allergies ? patient.allergies.split(',').map((a, i) => (
                <View key={i} style={[s.listItem, { backgroundColor: '#fef2f2' }]}>
                  <AlertCircle size={10} color={C.red} />
                  <Text style={[s.listText, { color: C.red }]}>{a.trim()}</Text>
                </View>
              )) : <Text style={s.emptyText}>None</Text>}
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
