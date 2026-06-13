import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Switch,
  ActivityIndicator, TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Clock, Save, ArrowLeft, Info, Moon, Coffee
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSchedule } from './useSchedule';
import { styles as s } from './ScheduleScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function ScheduleScreen() {
  const {
    router,
    availability,
    isSaving,
    toggleDay,
    updateTime,
    handleSave,
  } = useSchedule();

  return (
    <SafeAreaView style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={24} color={C.slate900} />
        </TouchableOpacity>
        <View>
          <Text style={s.headerTitle}>Practice Schedule</Text>
          <Text style={s.headerSub}>Manage your weekly clinical hours</Text>
        </View>
      </View>

      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Info Card */}
        <Animated.View entering={FadeInDown.delay(100)} style={s.infoCard}>
          <View style={s.infoIcon}>
            <Info size={20} color={C.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.infoText}>
              Changes won{"'"}t affect existing confirmed appointments.
            </Text>
          </View>
        </Animated.View>

        {/* Days List */}
        <View style={s.daysList}>
          {availability.map((item, idx) => (
            <Animated.View key={idx} entering={FadeInUp.delay(idx * 50 + 200)} style={[s.dayCard, !item.enabled && s.dayCardDisabled]}>
              <View style={s.dayHeader}>
                <View style={s.dayInfo}>
                  <View style={[s.dayDot, { backgroundColor: item.enabled ? C.primary : C.slate200 }]} />
                  <Text style={[s.dayName, !item.enabled && s.dayNameDisabled]}>{item.day}</Text>
                </View>
                <Switch
                  value={item.enabled}
                  onValueChange={() => toggleDay(idx)}
                  trackColor={{ false: C.slate200, true: '#bae6fd' }}
                  thumbColor={item.enabled ? C.primary : C.white}
                />
              </View>

              {item.enabled ? (
                <View style={s.timeRow}>
                  <View style={s.timeInputWrap}>
                    <Text style={s.timeLabel}>Start Time</Text>
                    <View style={s.timeInputContainer}>
                      <Clock size={14} color={C.primary} />
                      <TextInput
                        style={s.timeInput}
                        value={item.start}
                        onChangeText={(v) => updateTime(idx, 'start', v)}
                        placeholder="09:00"
                      />
                    </View>
                  </View>
                  <View style={s.timeInputWrap}>
                    <Text style={s.timeLabel}>End Time</Text>
                    <View style={s.timeInputContainer}>
                      <Moon size={14} color={C.secondary} />
                      <TextInput
                        style={s.timeInput}
                        value={item.end}
                        onChangeText={(v) => updateTime(idx, 'end', v)}
                        placeholder="17:00"
                      />
                    </View>
                  </View>
                </View>
              ) : (
                <View style={s.offContainer}>
                  <Coffee size={20} color={C.slate200} />
                  <Text style={s.offText}>Practice Closed</Text>
                </View>
              )}
            </Animated.View>
          ))}
        </View>

        {/* Save Button */}
        <View style={s.footer}>
          <TouchableOpacity
            style={[s.saveBtn, isSaving && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={isSaving}
          >
            {isSaving ? <ActivityIndicator color={C.white} /> : <Save size={20} color={C.white} />}
            <Text style={s.saveBtnText}>Save Schedule</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
