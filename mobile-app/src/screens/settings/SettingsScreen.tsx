import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Image,
  ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User as UserIcon, Mail, Phone, MapPin, Camera, Save, Globe,
  CheckCircle2, AlertCircle, HelpCircle, ChevronRight, ChevronLeft
} from 'lucide-react-native';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';
import { useSettings } from './useSettings';
import { styles as s } from './SettingsScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

const FIELDS = [
  { key: 'name', labelKey: 'settings.full_name', icon: UserIcon, type: 'default' as const },
  { key: 'email', labelKey: 'settings.email', icon: Mail, type: 'email-address' as const },
  { key: 'phone', labelKey: 'settings.phone', icon: Phone, type: 'phone-pad' as const },
  { key: 'governorate', labelKey: 'settings.gov', icon: MapPin, type: 'default' as const },
  { key: 'city', labelKey: 'settings.city', icon: MapPin, type: 'default' as const },
];

export default function SettingsScreen() {
  const {
    t,
    router,
    user,
    loading,
    formData,
    success,
    error,
    handleChange,
    handleSave,
    toggleLanguage,
  } = useSettings();

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>

          {/* Header */}
          <Animated.View entering={FadeInDown.delay(100)} style={s.header}>
            <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
              <ChevronLeft size={24} color={C.slate900} />
            </TouchableOpacity>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={s.headerTitle}>{t('settings.title')}</Text>
              <Text style={s.headerSub}>{t('settings.subtitle')}</Text>
            </View>
            {success && (
              <View style={s.successBadge}>
                <CheckCircle2 size={16} color={C.green} />
                <Text style={s.successText}>{t('settings.saved')}</Text>
              </View>
            )}
          </Animated.View>

          {/* Avatar Section */}
          <Animated.View entering={FadeInDown.delay(200)} style={s.avatarSection}>
            <View style={s.avatarWrap}>
              <Image
                source={{ uri: user?.profileImage || `https://ui-avatars.com/api/?name=${user?.name || 'U'}&background=random&size=200` }}
                style={s.avatar}
              />
              <TouchableOpacity style={s.cameraBtn}>
                <Camera size={16} color={C.white} />
              </TouchableOpacity>
            </View>
            <View>
              <Text style={s.avatarName}>{user?.name || 'Your Name'}</Text>
              <Text style={s.avatarSince}>
                {t('settings.member_since')} {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '...'}
              </Text>
              <View style={s.badgesRow}>
                <View style={s.verifiedBadge}>
                  <Text style={s.verifiedText}>✓ {t('settings.verified')}</Text>
                </View>
                <View style={s.roleBadge}>
                  <Text style={s.roleText}>{user?.role || 'Patient'}</Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Error */}
          {error ? (
            <View style={s.errorBox}>
              <AlertCircle size={16} color={C.red} />
              <Text style={s.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* Form Fields */}
          <View style={s.formSection}>
            <Text style={s.formSectionLabel}>{t('settings.personal_info')}</Text>
            <View style={s.card}>
              {FIELDS.map((field: any, i: any) => {
                const Icon = field.icon;
                return (
                  <Animated.View key={field.key} entering={FadeInUp.delay(i * 50 + 300)}>
                    <View style={[s.fieldWrap, s.fieldBorder]}>
                      <Text style={s.fieldLabel}>{t(field.labelKey)}</Text>
                      <View style={s.inputRow}>
                        <Icon size={16} color={C.slate400} />
                        <TextInput
                          style={s.input}
                          value={(formData as any)[field.key]}
                          onChangeText={(v) => handleChange(field.key, v)}
                          keyboardType={field.type}
                          autoCapitalize={field.type === 'email-address' ? 'none' : 'words'}
                          placeholderTextColor={C.slate400}
                          placeholder={`${t(field.labelKey)}`}
                        />
                      </View>
                    </View>
                  </Animated.View>
                );
              })}

              {/* Language Switcher */}
              <View style={s.fieldWrap}>
                <Text style={s.fieldLabel}>{t('settings.language')}</Text>
                <TouchableOpacity style={[s.inputRow, { justifyContent: 'space-between' }]} onPress={toggleLanguage}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <Globe size={16} color={C.slate400} />
                    <Text style={{ fontSize: 15, fontWeight: '600', color: C.slate900 }}>
                      {t('settings.language_name')}
                    </Text>
                  </View>
                  <ChevronRight size={18} color={C.slate400} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Bio / Condition */}
          <View style={s.formSection}>
            <Text style={s.formSectionLabel}>
              {user?.role === 'doctor' ? t('settings.professional_info') : t('settings.health_info')}
            </Text>
            <View style={s.card}>
              <View style={s.fieldWrap}>
                <Text style={s.fieldLabel}>
                  {user?.role === 'doctor' ? t('auth.complete.specialty') : t('settings.health_info')}
                </Text>
                <TextInput
                  style={[s.input, { paddingLeft: 0, marginTop: 8 }]}
                  value={user?.role === 'doctor' ? formData.specialty : formData.condition}
                  onChangeText={(v) => handleChange(user?.role === 'doctor' ? 'specialty' : 'condition', v)}
                  placeholder={user?.role === 'doctor' ? 'Cardiology' : 'Diabetes'}
                  placeholderTextColor={C.slate400}
                />
              </View>
              <View style={[s.fieldWrap, s.fieldBorderTop]}>
                <Text style={s.fieldLabel}>{t('settings.bio')}</Text>
                <TextInput
                  style={[s.input, { paddingLeft: 0, marginTop: 8, minHeight: 80 }]}
                  value={formData.bio}
                  onChangeText={(v) => handleChange('bio', v)}
                  placeholder="..."
                  placeholderTextColor={C.slate400}
                  multiline
                  textAlignVertical="top"
                />
              </View>
            </View>
          </View>

          {/* Help Card */}
          <View style={[s.formSection, { marginBottom: 0 }]}>
            <View style={s.helpCard}>
              <View style={s.helpIcon}>
                <HelpCircle size={24} color={C.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.helpTitle}>{t('settings.need_help')}</Text>
                <Text style={s.helpText}>{t('settings.need_help_sub')}</Text>
              </View>
              <ChevronRight size={18} color={C.slate400} />
            </View>
          </View>

          {/* Save Button */}
          <View style={s.saveSection}>
            <TouchableOpacity
              style={[s.saveBtn, loading && { opacity: 0.7 }]}
              onPress={handleSave}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color={C.white} />
                : <Save size={18} color={C.white} />}
              <Text style={s.saveBtnText}>{t('settings.save_changes')}</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
