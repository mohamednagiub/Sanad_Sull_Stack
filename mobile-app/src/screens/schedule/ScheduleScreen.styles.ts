import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16 },
  backBtn: { padding: 8, backgroundColor: C.white, borderRadius: 12, borderWidth: 1, borderColor: C.slate100 },
  headerTitle: { fontSize: 22, fontWeight: '900', color: C.slate900 },
  headerSub: { color: C.slate400, fontSize: 12, fontWeight: '700' },
  scroll: { flex: 1 },

  infoCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.slate900, margin: 20, padding: 16, borderRadius: 24 },
  infoIcon: { backgroundColor: 'rgba(255,255,255,0.1)', padding: 10, borderRadius: 12 },
  infoText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '600', lineHeight: 18 },

  daysList: { paddingHorizontal: 20, gap: 16 },
  dayCard: { backgroundColor: C.white, borderRadius: 32, padding: 20, borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  dayCardDisabled: { backgroundColor: C.slate50, borderStyle: 'dashed', opacity: 0.8 },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  dayInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dayDot: { width: 8, height: 8, borderRadius: 4 },
  dayName: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  dayNameDisabled: { color: C.slate400 },

  timeRow: { flexDirection: 'row', gap: 12 },
  timeInputWrap: { flex: 1, gap: 8 },
  timeLabel: { fontSize: 9, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 1 },
  timeInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.slate50, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10, gap: 8, borderWidth: 1, borderColor: C.slate100 },
  timeInput: { flex: 1, color: C.slate900, fontWeight: '900', fontSize: 14 },

  offContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 10, backgroundColor: 'rgba(148,163,184,0.05)', borderRadius: 20 },
  offText: { color: C.slate400, fontWeight: '900', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },

  footer: { padding: 20 },
  saveBtn: { backgroundColor: C.primary, borderRadius: 24, paddingVertical: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, shadowColor: C.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  saveBtnText: { color: C.white, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, fontSize: 13 },
});
