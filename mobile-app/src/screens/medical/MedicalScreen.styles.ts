import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  body: { paddingHorizontal: 20 },
  sectionLabel: { fontSize: 11, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12, marginTop: 24 },

  // Hero
  hero: { backgroundColor: C.slate900, paddingTop: 40, paddingBottom: 32, paddingHorizontal: 24, overflow: 'hidden', position: 'relative', marginBottom: 8 },
  heroOverlay1: { position: 'absolute', top: -50, right: -50, width: 200, height: 200, backgroundColor: 'rgba(14,165,233,0.2)', borderRadius: 100 },
  heroOverlay2: { position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, backgroundColor: 'rgba(249,115,22,0.1)', borderRadius: 80 },
  heroContent: { flexDirection: 'row', gap: 16, alignItems: 'flex-start' },
  avatarWrap: { position: 'relative' },
  avatar: { width: 88, height: 88, borderRadius: 28, borderWidth: 3, borderColor: 'rgba(255,255,255,0.15)' },
  verifiedBadge: { position: 'absolute', bottom: -4, right: -4, backgroundColor: C.green, padding: 6, borderRadius: 12, borderWidth: 2, borderColor: C.slate900 },
  heroInfo: { flex: 1 },
  heroName: { color: C.white, fontSize: 22, fontWeight: '900', marginBottom: 8 },
  heroBadge: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 12 },
  heroBadgeText: { color: 'rgba(255,255,255,0.7)', fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
  heroContactRow: { gap: 6 },
  heroContact: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  heroContactText: { color: C.slate400, fontSize: 11, fontWeight: '600', flex: 1 },
  statusChip: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: 'rgba(34,197,94,0.1)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, alignSelf: 'flex-start', marginTop: 16, borderWidth: 1, borderColor: 'rgba(34,197,94,0.2)' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.green },
  statusText: { color: C.green, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.2 },

  // Vitals
  vitalsRow: { flexDirection: 'row', gap: 12 },
  vitalCard: { flex: 1, backgroundColor: C.white, borderRadius: 24, padding: 16, alignItems: 'center', gap: 8, borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  vitalIcon: { padding: 10, borderRadius: 16 },
  vitalLabel: { color: C.slate400, fontSize: 8, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8, textAlign: 'center' },
  vitalValue: { color: C.slate900, fontSize: 18, fontWeight: '900', textAlign: 'center' },

  // Card
  card: { backgroundColor: C.white, borderRadius: 32, borderWidth: 1, borderColor: C.slate100, padding: 24, marginTop: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  cardHeaderIcon: { padding: 10, borderRadius: 16 },
  cardTitle: { color: C.slate900, fontSize: 18, fontWeight: '900' },
  diagnosisBox: { backgroundColor: C.slate50, borderRadius: 20, padding: 16, borderLeftWidth: 4, borderLeftColor: C.red },
  diagnosisText: { color: C.slate600, fontSize: 16, fontWeight: '700' },
  diagnosisDetails: { color: C.slate400, fontStyle: 'italic', marginTop: 8, fontSize: 14 },
  divider: { height: 1, backgroundColor: C.slate100, marginVertical: 20 },

  // Allergies
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  allergyTag: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#fff1f2', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14, borderWidth: 1, borderColor: '#fecdd3' },
  allergyTagText: { color: C.red, fontSize: 11, fontWeight: '900' },
  noDataText: { color: C.slate400, fontStyle: 'italic', fontWeight: '600', fontSize: 13 },

  // Medications
  medicationRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: 'rgba(14,165,233,0.05)', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: 'rgba(14,165,233,0.1)' },
  medicationText: { color: C.slate600, fontWeight: '700', fontSize: 14 },

  // Emergency
  emergencyCard: { backgroundColor: '#dc2626', borderRadius: 36, padding: 28, marginTop: 16, alignItems: 'center', overflow: 'hidden', position: 'relative', shadowColor: '#dc2626', shadowOffset: { width: 0, height: 16 }, shadowOpacity: 0.35, shadowRadius: 32, elevation: 10 },
  emergencyOverlay: { position: 'absolute', top: -40, right: -40, width: 130, height: 130, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 65 },
  emergencyTitle: { color: C.white, fontSize: 20, fontWeight: '900', marginBottom: 6 },
  emergencySub: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '600', marginBottom: 16 },
  emergencyNumber: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, paddingHorizontal: 24, paddingVertical: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', width: '100%', alignItems: 'center' },
  emergencyNumberText: { color: C.white, fontSize: 22, fontWeight: '900', letterSpacing: 2 },

  // Documents
  documentRow: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.slate50, borderRadius: 20, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: C.slate100 },
  documentIcon: { backgroundColor: C.white, padding: 12, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  documentName: { color: C.slate900, fontWeight: '900', fontSize: 14, marginBottom: 2 },
  documentStatus: { color: C.green, fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8 },
  uploadBtn: { backgroundColor: C.slate900, borderRadius: 20, paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  uploadBtnText: { color: C.white, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 11 },

  // Note
  noteCard: { flexDirection: 'row', gap: 12, backgroundColor: C.slate50, borderRadius: 24, padding: 20, marginTop: 16, borderWidth: 2, borderColor: C.slate100, borderStyle: 'dashed', marginBottom: 0 },
  noteText: { flex: 1, color: C.slate400, fontSize: 12, fontWeight: '600', lineHeight: 18 },

  // Sensor styles
  sensorHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  sensorSubtitle: { color: C.slate400, fontSize: 12, fontWeight: '600', marginTop: 2 },
  connRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  ipInput: { flex: 1, backgroundColor: C.slate50, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1, borderColor: C.slate200, color: C.slate900, fontWeight: '700', fontSize: 14, textAlign: 'center' },
  connBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 16, minWidth: 120 },
  connBtnInactive: { backgroundColor: C.primary },
  connBtnActive: { backgroundColor: '#fee2e2', borderWidth: 1, borderColor: '#fecdd3' },
  connBtnText: { fontWeight: '900', fontSize: 12, textTransform: 'uppercase' },
  liveContainer: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  liveBox: { flex: 1, backgroundColor: C.slate50, borderRadius: 20, padding: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },
  liveIconHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  liveLabel: { color: C.slate400, fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8 },
  liveValue: { color: C.slate900, fontSize: 32, fontWeight: '900', marginVertical: 4 },
  liveUnit: { color: C.slate400, fontSize: 10, fontWeight: '700' },
  fingerPrompt: { color: C.red, fontSize: 9, fontWeight: '700', marginTop: 4 },
  saveBtn: { backgroundColor: '#0d9488', borderRadius: 18, paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: C.slate200, opacity: 0.8 },
  saveBtnText: { color: C.white, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.2, fontSize: 11 },
  statusSuccessText: { color: C.green, fontSize: 12, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  statusErrorText: { color: C.red, fontSize: 12, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  historySection: { marginTop: 24, borderTopWidth: 1, borderTopColor: C.slate100, paddingTop: 20 },
  historyHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 16 },
  historyTitle: { color: C.slate600, fontSize: 13, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
  noHistoryText: { color: C.slate400, fontStyle: 'italic', fontWeight: '600', fontSize: 12, textAlign: 'center', marginVertical: 12 },
  historyList: { gap: 8 },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.slate50, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.slate100 },
  historyLeft: { gap: 2 },
  historyIndex: { color: C.slate400, fontSize: 10, fontWeight: '900' },
  historyDate: { color: C.slate600, fontSize: 11, fontWeight: '700' },
  historyRight: { flexDirection: 'row', gap: 14 },
  historyDataPoint: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  historyDataText: { color: C.slate900, fontSize: 13, fontWeight: '900' },
});
