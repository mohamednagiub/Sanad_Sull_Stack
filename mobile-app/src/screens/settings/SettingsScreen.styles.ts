import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },
  headerTitle: { fontSize: 28, fontWeight: '900', color: C.slate900 },
  headerSub: { color: C.slate400, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 },
  successBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#f0fdf4', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#bbf7d0' },
  successText: { color: C.green, fontWeight: '900', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.8 },

  avatarSection: { flexDirection: 'row', alignItems: 'center', gap: 20, paddingHorizontal: 20, paddingBottom: 20, paddingTop: 8 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 88, height: 88, borderRadius: 28, borderWidth: 3, borderColor: C.white, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 16, elevation: 6 },
  cameraBtn: { position: 'absolute', bottom: -4, right: -4, backgroundColor: C.primary, padding: 8, borderRadius: 14, borderWidth: 2, borderColor: C.white },
  avatarName: { color: C.slate900, fontSize: 20, fontWeight: '900', marginBottom: 4 },
  avatarSince: { color: C.slate400, fontSize: 11, fontWeight: '600', marginBottom: 8 },
  badgesRow: { flexDirection: 'row', gap: 8 },
  verifiedBadge: { backgroundColor: '#f0fdf4', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, borderWidth: 1, borderColor: '#bbf7d0' },
  verifiedText: { color: C.green, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8 },
  roleBadge: { backgroundColor: 'rgba(14,165,233,0.1)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(14,165,233,0.2)' },
  roleText: { color: C.primary, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8 },

  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff1f2', borderRadius: 16, padding: 14, marginHorizontal: 20, marginBottom: 16, borderWidth: 1, borderColor: '#fecdd3' },
  errorText: { color: C.red, fontWeight: '700', fontSize: 13, flex: 1 },

  formSection: { paddingHorizontal: 20, marginBottom: 20 },
  formSectionLabel: { fontSize: 11, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 },
  card: { backgroundColor: C.white, borderRadius: 28, borderWidth: 1, borderColor: C.slate100, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  fieldWrap: { paddingHorizontal: 20, paddingVertical: 16 },
  fieldBorder: { borderBottomWidth: 1, borderBottomColor: C.slate50 },
  fieldBorderTop: { borderTopWidth: 1, borderTopColor: C.slate50 },
  fieldLabel: { color: C.slate400, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, color: C.slate900, fontSize: 15, fontWeight: '600', paddingVertical: 4 },

  helpCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.white, borderRadius: 24, padding: 20, borderWidth: 1, borderColor: C.slate100 },
  helpIcon: { backgroundColor: '#eff6ff', padding: 12, borderRadius: 18 },
  helpTitle: { color: C.slate900, fontWeight: '900', fontSize: 15, marginBottom: 4 },
  helpText: { color: C.slate400, fontSize: 11, fontWeight: '600', lineHeight: 16 },

  saveSection: { paddingHorizontal: 20, marginTop: 8 },
  saveBtn: { backgroundColor: C.slate900, borderRadius: 24, paddingVertical: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, shadowColor: C.slate900, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  saveBtnText: { color: C.white, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, fontSize: 13 },
});
