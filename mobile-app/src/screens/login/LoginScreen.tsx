import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ActivityIndicator,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, Eye, EyeOff, Stethoscope } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useLogin } from './useLogin';
import { styles as s } from './LoginScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function LoginScreen() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    loading,
    error,
    handleLogin,
    setDemoCredentials,
    t,
  } = useLogin();

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

          {/* Logo / Hero */}
          <Animated.View entering={FadeInDown.delay(100)} style={s.hero}>
            <View style={s.logoWrap}>
              <Stethoscope size={40} color={C.white} />
            </View>
            <Text style={s.appName}>{t('login.app_name')}</Text>
            <Text style={s.tagline}>{t('login.tagline')}</Text>
          </Animated.View>

          {/* Card */}
          <Animated.View entering={FadeInUp.delay(200)} style={s.card}>
            <Text style={s.cardTitle}>{t('login.sign_in')}</Text>
            <Text style={s.cardSub}>{t('login.welcome_sub')}</Text>

            {/* Error */}
            {error && (
              <View style={s.errorBox}>
                <Text style={s.errorText}>{error}</Text>
              </View>
            )}

            {/* Email */}
            <View style={s.fieldGroup}>
              <Text style={s.fieldLabel}>{t('login.email')}</Text>
              <View style={s.inputWrap}>
                <Mail size={18} color={C.slate400} />
                <TextInput
                  style={s.input}
                  placeholder={t('login.email_placeholder')}
                  placeholderTextColor={C.slate400}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password */}
            <View style={s.fieldGroup}>
              <Text style={s.fieldLabel}>{t('login.password')}</Text>
              <View style={s.inputWrap}>
                <Lock size={18} color={C.slate400} />
                <TextInput
                  style={s.input}
                  placeholder="••••••••"
                  placeholderTextColor={C.slate400}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={s.eyeBtn}>
                  {showPassword
                    ? <EyeOff size={18} color={C.slate400} />
                    : <Eye size={18} color={C.slate400} />}
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot */}
            <TouchableOpacity style={s.forgotWrap}>
              <Text style={s.forgotText}>{t('login.forgot_password')}</Text>
            </TouchableOpacity>

            {/* Submit */}
            <TouchableOpacity
              style={[s.loginBtn, loading && { opacity: 0.7 }]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading
                ? <ActivityIndicator color={C.white} />
                : <Text style={s.loginBtnText}>{t('login.sign_in')}</Text>}
            </TouchableOpacity>

            {/* Divider */}
            <View style={s.divider}>
              <View style={s.dividerLine} />
              <Text style={s.dividerText}>{t('login.or')}</Text>
              <View style={s.dividerLine} />
            </View>

            {/* Demo accounts */}
            <View style={s.demoSection}>
              <Text style={s.demoTitle}>{t('login.quick_demo')}</Text>
              {[
                { label: t('login.login_patient'), email: 'patient@test.com', role: 'patient', color: C.primary },
                { label: t('login.login_doctor'), email: 'doctor@test.com', role: 'doctor', color: C.purple },
              ].map((demo) => (
                <TouchableOpacity
                  key={demo.role}
                  style={[s.demoBtn, { borderColor: demo.color }]}
                  onPress={() => setDemoCredentials(demo.email)}
                >
                  <Text style={[s.demoBtnText, { color: demo.color }]}>{demo.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Footer */}
          <Animated.View entering={FadeInUp.delay(400)} style={s.footer}>
            <Text style={s.footerText}>{t('login.no_account')}</Text>
            <TouchableOpacity>
              <Text style={s.footerLink}>{t('login.register')}</Text>
            </TouchableOpacity>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
