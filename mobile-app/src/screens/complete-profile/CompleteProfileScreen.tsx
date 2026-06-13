import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Phone, MapPin, Home, Stethoscope,
  CreditCard, ChevronRight, CheckCircle2, Activity, AlertCircle
} from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { useCompleteProfile } from './useCompleteProfile';
import { styles as s } from './CompleteProfileScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function CompleteProfileScreen() {
  const {
    t,
    user,
    loading,
    formData,
    error,
    handleChange,
    handleSubmit,
  } = useCompleteProfile();

  if (!user) return null;

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

          <Animated.View entering={FadeInUp} style={s.header}>
            <View style={s.badge}>
              <CheckCircle2 size={14} color={C.primary} />
              <Text style={s.badgeText}>Welcome, {user.name}</Text>
            </View>
            <Text style={s.title}>{t('auth.complete.title')}</Text>
            <Text style={s.subtitle}>{t('auth.complete.subtitle')}</Text>
          </Animated.View>

          {error ? (
            <Animated.View entering={FadeInDown} style={s.errorBox}>
              <AlertCircle size={18} color={C.red} />
              <Text style={s.errorText}>{error}</Text>
            </Animated.View>
          ) : null}

          <View style={s.form}>
            <View style={s.section}>
              <View style={s.sectionHeader}>
                <View style={s.stepNum}><Text style={s.stepText}>01</Text></View>
                <Text style={s.sectionTitle}>Contact & Location</Text>
              </View>

              <View style={s.inputGroup}>
                <Text style={s.label}>{t('auth.complete.phone')}</Text>
                <View style={s.inputWrap}>
                  <Phone size={18} color={C.slate400} />
                  <TextInput
                    style={s.input}
                    value={formData.phone}
                    onChangeText={(v) => handleChange('phone', v)}
                    placeholder="+20 1XX XXX XXXX"
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              <View style={s.row}>
                <View style={[s.inputGroup, { flex: 1 }]}>
                  <Text style={s.label}>{t('auth.complete.gov')}</Text>
                  <View style={s.inputWrap}>
                    <MapPin size={18} color={C.slate400} />
                    <TextInput
                      style={s.input}
                      value={formData.governorate}
                      onChangeText={(v) => handleChange('governorate', v)}
                      placeholder="e.g. Cairo"
                    />
                  </View>
                </View>
              </View>

              <View style={s.inputGroup}>
                <Text style={s.label}>{t('auth.complete.address')}</Text>
                <View style={s.inputWrap}>
                  <Home size={18} color={C.slate400} />
                  <TextInput
                    style={s.input}
                    value={formData.address}
                    onChangeText={(v) => handleChange('address', v)}
                    placeholder="Street, Building..."
                  />
                </View>
              </View>
            </View>

            <View style={s.section}>
              <View style={s.sectionHeader}>
                <View style={s.stepNum}><Text style={s.stepText}>02</Text></View>
                <Text style={s.sectionTitle}>
                  {user.role === 'patient' ? 'Medical Info' : 'Professional Info'}
                </Text>
              </View>

              {user.role === 'patient' ? (
                <View style={s.inputGroup}>
                  <Text style={s.label}>{t('auth.complete.condition')}</Text>
                  <View style={s.inputWrap}>
                    <Activity size={18} color={C.slate400} />
                    <TextInput
                      style={s.input}
                      value={formData.condition}
                      onChangeText={(v) => handleChange('condition', v)}
                      placeholder="Enter your condition"
                    />
                  </View>
                </View>
              ) : (
                <>
                  <View style={s.inputGroup}>
                    <Text style={s.label}>{t('auth.complete.specialty')}</Text>
                    <View style={s.inputWrap}>
                      <Stethoscope size={18} color={C.slate400} />
                      <TextInput
                        style={s.input}
                        value={formData.specialty}
                        onChangeText={(v) => handleChange('specialty', v)}
                        placeholder="e.g. Neurologist"
                      />
                    </View>
                  </View>
                  <View style={s.inputGroup}>
                    <Text style={s.label}>{t('auth.complete.national_id')}</Text>
                    <View style={s.inputWrap}>
                      <CreditCard size={18} color={C.slate400} />
                      <TextInput
                        style={s.input}
                        value={formData.nationalId}
                        onChangeText={(v) => handleChange('nationalId', v)}
                        placeholder="14-digit ID"
                        keyboardType="number-pad"
                      />
                    </View>
                  </View>
                </>
              )}
            </View>

            <TouchableOpacity
              style={[s.submitBtn, loading && s.btnDisabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={C.white} />
              ) : (
                <>
                  <Text style={s.submitText}>{t('auth.complete.submit')}</Text>
                  <ChevronRight size={20} color={C.white} />
                </>
              )}
            </TouchableOpacity>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
