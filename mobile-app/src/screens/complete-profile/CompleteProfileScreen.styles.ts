import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  scroll: { padding: 24, paddingBottom: 60 },
  header: { alignItems: 'center', marginBottom: 32 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.white, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: C.slate100, marginBottom: 16 },
  badgeText: { fontSize: 10, fontWeight: '900', color: C.primary, textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 32, fontWeight: '900', color: C.slate900, textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, fontWeight: '700', color: C.slate400, textAlign: 'center', lineHeight: 20 },

  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fef2f2', padding: 16, borderRadius: 20, marginBottom: 24, borderWidth: 1, borderColor: '#fee2e2' },
  errorText: { color: C.red, fontWeight: '800', fontSize: 13, flex: 1 },

  form: { gap: 24 },
  section: { backgroundColor: C.white, borderRadius: 32, padding: 24, borderWidth: 1, borderColor: C.slate100 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  stepNum: { width: 32, height: 32, borderRadius: 10, backgroundColor: 'rgba(14, 165, 233, 0.1)', alignItems: 'center', justifyContent: 'center' },
  stepText: { fontSize: 12, fontWeight: '900', color: C.primary },
  sectionTitle: { fontSize: 18, fontWeight: '900', color: C.slate900 },

  inputGroup: { marginBottom: 16 },
  label: { fontSize: 11, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8, marginLeft: 4 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.slate50, borderRadius: 16, paddingHorizontal: 16, gap: 12, borderWidth: 1, borderColor: C.slate100 },
  input: { flex: 1, height: 52, fontSize: 14, fontWeight: '700', color: C.slate900 },
  row: { flexDirection: 'row', gap: 12 },

  submitBtn: { backgroundColor: C.slate900, borderRadius: 24, height: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 8 },
  submitText: { color: C.white, fontSize: 16, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
  btnDisabled: { opacity: 0.7 }
});
