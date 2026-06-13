import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  TextInput, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Droplets, Activity, ShieldAlert, Pill, PhoneCall,
  MapPin, Mail, FileText, CheckCircle2, ArrowUpRight,
  Info, ShieldCheck, Ruler, Weight, Wifi, WifiOff, Save, Clock, Heart
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useMedical } from './useMedical';
import { styles as s } from './MedicalScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function MedicalProfileScreen() {
  const {
    user,
    history,
    historyLoading,
    isSaving,
    sensorData,
    isConnected,
    setIsConnected,
    espIp,
    setEspIp,
    saveStatus,
    saveReading,
  } = useMedical();

  const vitals = [
    { label: 'Blood Group', value: user?.bloodGroup || '--', icon: <Droplets size={20} color="#ef4444" />, bg: '#fff1f2' },
    { label: 'Height', value: user?.height ? `${user.height} cm` : '--', icon: <Ruler size={20} color="#3b82f6" />, bg: '#eff6ff' },
    { label: 'Weight', value: user?.weight ? `${user.weight} kg` : '--', icon: <Weight size={20} color={C.orange} />, bg: '#fff7ed' },
  ];

  const allergies = user?.allergies ? user.allergies.split(',') : [];
  const medications = user?.medications ? user.medications.split(',') : [];

  return (
    <SafeAreaView style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>

        {/* Hero Profile Card */}
        <Animated.View entering={FadeInDown.delay(100)} style={s.hero}>
          <View style={s.heroOverlay1} />
          <View style={s.heroOverlay2} />
          <View style={s.heroContent}>
            <View style={s.avatarWrap}>
              <Image
                source={{ uri: user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=random&size=200` }}
                style={s.avatar}
              />
              <View style={s.verifiedBadge}>
                <ShieldCheck size={16} color={C.white} />
              </View>
            </View>
            <View style={s.heroInfo}>
              <Text style={s.heroName}>{user?.name || 'User Name'}</Text>
              <View style={s.heroBadge}>
                <Text style={s.heroBadgeText}>Registered Patient</Text>
              </View>
              <View style={s.heroContactRow}>
                <View style={s.heroContact}>
                  <Mail size={12} color={C.primary} />
                  <Text style={s.heroContactText} numberOfLines={1}>{user?.email || '--'}</Text>
                </View>
                <View style={s.heroContact}>
                  <PhoneCall size={12} color={C.primary} />
                  <Text style={s.heroContactText}>{user?.phone || '--'}</Text>
                </View>
                <View style={s.heroContact}>
                  <MapPin size={12} color={C.primary} />
                  <Text style={s.heroContactText}>{user?.governorate || '--'}</Text>
                </View>
              </View>
            </View>
          </View>
          {/* Account Status */}
          <View style={s.statusChip}>
            <View style={s.statusDot} />
            <Text style={s.statusText}>Account Active</Text>
          </View>
        </Animated.View>

        <View style={s.body}>

          {/* Vitals */}
          <Animated.View entering={FadeInUp.delay(200)}>
            <Text style={s.sectionLabel}>Health Vitals</Text>
            <View style={s.vitalsRow}>
              {vitals.map((v, i) => (
                <View key={i} style={s.vitalCard}>
                  <View style={[s.vitalIcon, { backgroundColor: v.bg }]}>{v.icon}</View>
                  <Text style={s.vitalLabel}>{v.label}</Text>
                  <Text style={s.vitalValue}>{v.value}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Vital Signs Sensor Monitor (MAX30100) */}
          <Animated.View entering={FadeInUp.delay(250)} style={s.card}>
            <View style={s.sensorHeader}>
              <View style={[s.cardHeaderIcon, { backgroundColor: '#e2f9f5' }]}>
                <Activity size={20} color="#0d9488" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.cardTitle}>Vital Signs Monitor</Text>
                <Text style={s.sensorSubtitle}>MAX30100 Heart Rate & SpO2</Text>
              </View>
            </View>

            {/* Connection Row */}
            <View style={s.connRow}>
              <TextInput
                style={s.ipInput}
                value={espIp}
                onChangeText={setEspIp}
                placeholder="sanad.local"
                editable={!isConnected}
              />
              <TouchableOpacity
                style={[s.connBtn, isConnected ? s.connBtnActive : s.connBtnInactive]}
                onPress={() => setIsConnected(!isConnected)}
              >
                {isConnected ? <WifiOff size={14} color={C.red} /> : <Wifi size={14} color={C.white} />}
                <Text style={[s.connBtnText, { color: isConnected ? C.red : C.white }]}>
                  {isConnected ? 'Disconnect' : 'Connect'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Live Readings */}
            <View style={s.liveContainer}>
              <View style={s.liveBox}>
                <View style={s.liveIconHeader}>
                  <Heart size={16} color={C.red} />
                  <Text style={s.liveLabel}>Heart Rate</Text>
                </View>
                <Text style={s.liveValue}>
                  {isConnected ? sensorData.hr.toFixed(1) : '--'}
                </Text>
                <Text style={s.liveUnit}>BPM</Text>
                {isConnected && sensorData.hr === 0 && (
                  <Text style={s.fingerPrompt}>Place finger...</Text>
                )}
              </View>

              <View style={s.liveBox}>
                <View style={s.liveIconHeader}>
                  <Droplets size={16} color="#3b82f6" />
                  <Text style={s.liveLabel}>Blood Oxygen</Text>
                </View>
                <Text style={s.liveValue}>
                  {isConnected ? sensorData.spo2.toFixed(1) : '--'}
                </Text>
                <Text style={s.liveUnit}>% SpO2</Text>
                {isConnected && sensorData.spo2 === 0 && (
                  <Text style={s.fingerPrompt}>Place finger...</Text>
                )}
              </View>
            </View>

            {/* Save Reading Button */}
            <TouchableOpacity
              style={[
                s.saveBtn,
                (!isConnected || sensorData.hr === 0 || isSaving) && s.saveBtnDisabled
              ]}
              onPress={saveReading}
              disabled={!isConnected || sensorData.hr === 0 || isSaving}
            >
              {isSaving ? (
                <ActivityIndicator size="small" color={C.white} />
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Save size={16} color={C.white} />
                  <Text style={s.saveBtnText}>Save Current Reading</Text>
                </View>
              )}
            </TouchableOpacity>

            {saveStatus === 'success' && (
              <Text style={s.statusSuccessText}>✓ Reading saved successfully!</Text>
            )}
            {saveStatus === 'error' && (
              <Text style={s.statusErrorText}>✗ Failed to save reading</Text>
            )}

            {/* History Table */}
            <View style={s.historySection}>
              <View style={s.historyHeader}>
                <Clock size={16} color={C.slate400} />
                <Text style={s.historyTitle}>Recent Readings History</Text>
              </View>

              {historyLoading ? (
                <ActivityIndicator size="small" color={C.primary} style={{ marginVertical: 20 }} />
              ) : history.length === 0 ? (
                <Text style={s.noHistoryText}>No saved readings yet</Text>
              ) : (
                <View style={s.historyList}>
                  {history.slice(0, 5).map((record: any, index: number) => (
                    <View key={record._id || index} style={s.historyItem}>
                      <View style={s.historyLeft}>
                        <Text style={s.historyIndex}>#{history.length - index}</Text>
                        <Text style={s.historyDate}>
                          {new Date(record.timestamp).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric'
                          })} {new Date(record.timestamp).toLocaleTimeString(undefined, {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </Text>
                      </View>
                      <View style={s.historyRight}>
                        <View style={s.historyDataPoint}>
                          <Heart size={12} color={C.red} />
                          <Text style={s.historyDataText}>{record.hr.toFixed(1)}</Text>
                        </View>
                        <View style={s.historyDataPoint}>
                          <Droplets size={12} color="#3b82f6" />
                          <Text style={s.historyDataText}>{record.spo2.toFixed(1)}%</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </Animated.View>

          {/* Current Diagnosis */}
          <Animated.View entering={FadeInUp.delay(300)} style={s.card}>
            <View style={s.cardHeader}>
              <View style={[s.cardHeaderIcon, { backgroundColor: '#fff1f2' }]}>
                <Activity size={20} color={C.red} />
              </View>
              <Text style={s.cardTitle}>Current Diagnosis</Text>
            </View>
            <View style={s.diagnosisBox}>
              <Text style={s.diagnosisText}>
                {user?.condition || 'No condition specified'}
              </Text>
              {user?.conditionDetails && (
                <Text style={s.diagnosisDetails}>&quot;{user.conditionDetails}&quot;</Text>
              )}
            </View>
          </Animated.View>

          {/* Allergies & Medications */}
          <Animated.View entering={FadeInUp.delay(400)} style={s.card}>
            <Text style={s.sectionLabel}>Allergies</Text>
            {allergies.length > 0 && allergies[0].trim() !== '' ? (
              <View style={s.tagsRow}>
                {allergies.map((item: any, i: number) => (
                  <View key={i} style={s.allergyTag}>
                    <ShieldAlert size={12} color={C.red} />
                    <Text style={s.allergyTagText}>{item.trim()}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={s.noDataText}>No recorded allergies</Text>
            )}

            <View style={s.divider} />

            <Text style={[s.sectionLabel, { marginTop: 0 }]}>Current Medications</Text>
            {medications.length > 0 && medications[0].trim() !== '' ? (
              <View style={{ gap: 8 }}>
                {medications.map((item: any, i: number) => (
                  <View key={i} style={s.medicationRow}>
                    <Pill size={16} color={C.primary} />
                    <Text style={s.medicationText}>{item.trim()}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={s.noDataText}>No recorded medications</Text>
            )}
          </Animated.View>

          {/* Emergency Contact */}
          <Animated.View entering={FadeInUp.delay(500)} style={s.emergencyCard}>
            <View style={s.emergencyOverlay} />
            <View style={[s.cardHeaderIcon, { backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 16 }]}>
              <PhoneCall size={28} color={C.white} />
            </View>
            <Text style={s.emergencyTitle}>Emergency Contact</Text>
            <Text style={s.emergencySub}>In case of medical emergency</Text>
            <View style={s.emergencyNumber}>
              <Text style={s.emergencyNumberText}>{user?.emergencyContact || 'Not set'}</Text>
            </View>
          </Animated.View>

          {/* Health Documents */}
          <Animated.View entering={FadeInUp.delay(600)} style={s.card}>
            <Text style={s.cardTitle}>Health Documents</Text>
            <View style={s.documentRow}>
              <View style={s.documentIcon}>
                <FileText size={22} color={C.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.documentName}>National ID</Text>
                <Text style={s.documentStatus}>✓ Verified</Text>
              </View>
              <CheckCircle2 size={22} color={C.green} />
            </View>
            <TouchableOpacity style={s.uploadBtn}>
              <Text style={s.uploadBtnText}>Upload New Document</Text>
              <ArrowUpRight size={16} color={C.white} />
            </TouchableOpacity>
          </Animated.View>

          {/* Privacy Note */}
          <Animated.View entering={FadeInUp.delay(700)} style={s.noteCard}>
            <Info size={18} color={C.slate400} />
            <Text style={s.noteText}>
              Health data is only visible to you and your registered doctors. All medical data is encrypted following the highest protection standards.
            </Text>
          </Animated.View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
