import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backBtn: { padding: 8, backgroundColor: C.white, borderRadius: 12, borderWidth: 1, borderColor: C.slate100 },
  headerTitle: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  scroll: { flex: 1 },

  profileCard: { backgroundColor: C.white, margin: 20, padding: 24, borderRadius: 36, borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 4 },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 18, marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 28, borderWidth: 4, borderColor: C.slate50 },
  profileMeta: { gap: 6 },
  name: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.slate50, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontSize: 9, fontWeight: '900', color: C.primary, textTransform: 'uppercase' },

  contactRow: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  contactItem: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  contactText: { fontSize: 12, fontWeight: '600', color: C.slate600 },
  locationItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },

  vitalsGrid: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginBottom: 24 },
  vitalBox: { flex: 1, padding: 16, borderRadius: 24, alignItems: 'center', borderWidth: 1, borderColor: C.slate100 },
  vitalIcon: { padding: 10, borderRadius: 14, marginBottom: 8 },
  vitalLabel: { fontSize: 8, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', marginBottom: 2 },
  vitalValue: { fontSize: 14, fontWeight: '900', color: C.slate900 },

  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 13, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 },
  diagnosisCard: { backgroundColor: C.white, borderRadius: 28, padding: 20, borderWidth: 1, borderColor: C.slate100 },
  diagHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  diagTitle: { fontSize: 16, fontWeight: '900', color: C.slate900 },
  diagDetails: { fontSize: 13, color: C.slate600, lineHeight: 20, fontWeight: '500' },

  gridRow: { flexDirection: 'row' },
  listCard: { backgroundColor: C.white, borderRadius: 24, padding: 12, gap: 8, borderWidth: 1, borderColor: C.slate100 },
  listItem: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.slate50, padding: 10, borderRadius: 12 },
  listDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.primary },
  listText: { fontSize: 11, fontWeight: '900', color: C.slate900 },
  emptyText: { textAlign: 'center', color: C.slate200, fontSize: 10, fontWeight: '900', textTransform: 'uppercase', paddingVertical: 10 },
});
