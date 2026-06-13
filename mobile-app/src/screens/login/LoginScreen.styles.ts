import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate900 },
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 48 },

  hero: { alignItems: 'center', paddingTop: 64, paddingBottom: 48 },
  logoWrap: {
    width: 88, height: 88, borderRadius: 32,
    backgroundColor: C.primary,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 20,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  appName: { color: C.white, fontSize: 32, fontWeight: '900', letterSpacing: -0.5, marginBottom: 8 },
  tagline: { color: C.slate400, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5 },

  card: {
    backgroundColor: C.white,
    borderRadius: 40,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.15,
    shadowRadius: 48,
    elevation: 20,
  },
  cardTitle: { fontSize: 28, fontWeight: '900', color: C.slate900, marginBottom: 6 },
  cardSub: { color: C.slate400, fontWeight: '600', fontSize: 14, marginBottom: 28 },

  errorBox: { backgroundColor: '#fff1f2', borderRadius: 16, padding: 14, marginBottom: 20, borderWidth: 1, borderColor: '#fee2e2' },
  errorText: { color: C.red, fontWeight: '700', fontSize: 13 },

  fieldGroup: { marginBottom: 20 },
  fieldLabel: { color: C.slate900, fontWeight: '900', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: C.slate50, borderRadius: 20,
    borderWidth: 2, borderColor: C.slate100,
    paddingHorizontal: 18, paddingVertical: 16,
  },
  input: { flex: 1, color: C.slate900, fontSize: 16, fontWeight: '600' },
  eyeBtn: { padding: 4 },

  forgotWrap: { alignItems: 'flex-end', marginBottom: 28, marginTop: -8 },
  forgotText: { color: C.primary, fontWeight: '700', fontSize: 12 },

  loginBtn: {
    backgroundColor: C.slate900, borderRadius: 20,
    paddingVertical: 20, alignItems: 'center', justifyContent: 'center',
    shadowColor: C.slate900,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
    marginBottom: 24,
  },
  loginBtnText: { color: C.white, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 2, fontSize: 13 },

  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: C.slate100 },
  dividerText: { color: C.slate400, fontWeight: '900', fontSize: 10, letterSpacing: 1.5 },

  demoSection: { gap: 12 },
  demoTitle: { color: C.slate400, fontWeight: '900', fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, textAlign: 'center', marginBottom: 4 },
  demoBtn: { borderRadius: 16, paddingVertical: 14, borderWidth: 2, alignItems: 'center' },
  demoBtnText: { fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1, fontSize: 11 },

  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 32 },
  footerText: { color: C.slate400, fontWeight: '600' },
  footerLink: { color: C.primary, fontWeight: '900' },
});
