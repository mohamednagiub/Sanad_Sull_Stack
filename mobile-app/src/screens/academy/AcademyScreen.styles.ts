import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  headerSub: { fontSize: 13, fontWeight: '700', color: C.slate400, marginTop: 2 },
  searchBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },

  tabBar: { flexDirection: 'row', paddingHorizontal: 20, gap: 8, marginBottom: 20 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12, borderRadius: 16, backgroundColor: C.white, borderWidth: 1, borderColor: C.slate100 },
  tabActive: { backgroundColor: C.slate900, borderColor: C.slate900 },
  tabText: { fontSize: 10, fontWeight: '900', color: C.slate400, textTransform: 'uppercase' },
  tabTextActive: { color: C.white },

  scroll: { flex: 1 },
  section: { paddingHorizontal: 20 },
  sectionTitle: { fontSize: 11, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 },

  // Encyclopedia
  caseCard: { height: 200, borderRadius: 32, overflow: 'hidden', marginBottom: 20, position: 'relative' },
  caseImage: { width: '100%', height: '100%' },
  caseOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)', padding: 24, justifyContent: 'space-between' },
  caseBadge: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  caseBadgeText: { color: C.white, fontSize: 8, fontWeight: '900', textTransform: 'uppercase' },
  caseCatText: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '900', textTransform: 'uppercase' },
  caseTitleText: { color: C.white, fontSize: 22, fontWeight: '900' },

  // Tips
  tipCard: { flexDirection: 'row', gap: 16, backgroundColor: C.white, padding: 20, borderRadius: 24, marginBottom: 12, borderWidth: 1, borderColor: C.slate100 },
  tipIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  tipTitle: { fontSize: 15, fontWeight: '900', color: C.slate900, marginBottom: 4 },
  tipContent: { fontSize: 13, color: C.slate600, fontWeight: '500', lineHeight: 20 },

  proCard: { backgroundColor: C.slate900, padding: 24, borderRadius: 32, flexDirection: 'row', gap: 20, alignItems: 'center', marginTop: 12 },
  proTitle: { color: C.white, fontSize: 16, fontWeight: '900', marginBottom: 4 },
  proDesc: { color: C.slate400, fontSize: 12, fontWeight: '500', lineHeight: 18 },

  // Courses
  courseCard: { backgroundColor: C.white, borderRadius: 32, overflow: 'hidden', borderWidth: 1, borderColor: C.slate100, position: 'relative' },
  courseImg: { width: '100%', height: 160 },
  courseInfo: { padding: 20 },
  courseTag: { fontSize: 9, fontWeight: '900', color: C.primary, textTransform: 'uppercase', marginBottom: 6 },
  courseTitle: { fontSize: 18, fontWeight: '900', color: C.slate900, marginBottom: 10 },
  courseMeta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  courseMetaText: { fontSize: 11, fontWeight: '700', color: C.slate400 },
  metaDot: { width: 3, height: 3, backgroundColor: C.slate200, borderRadius: 2 },
  playBtn: { position: 'absolute', top: 135, right: 20, width: 50, height: 50, borderRadius: 25, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: C.white },

  certSection: { alignItems: 'center', padding: 32, backgroundColor: C.slate100, borderRadius: 32, marginTop: 24 },
  certTitle: { fontSize: 18, fontWeight: '900', color: C.slate900, marginTop: 16, marginBottom: 8 },
  certDesc: { fontSize: 12, color: C.slate600, textAlign: 'center', lineHeight: 20, fontWeight: '600', marginBottom: 20 },
  certBtn: { backgroundColor: C.slate900, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 16 },
  certBtnText: { color: C.white, fontWeight: '900', fontSize: 11, textTransform: 'uppercase' },

  // Detail View
  detailHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },
  detailHeaderTitle: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  detailImage: { width: '100%', height: 250 },
  detailContent: { padding: 24, marginTop: -40, backgroundColor: C.slate50, borderTopLeftRadius: 40, borderTopRightRadius: 40 },
  detailIcon: { width: 64, height: 64, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.1, shadowRadius: 16 },
  detailCategory: { fontSize: 10, fontWeight: '900', color: C.primary, textTransform: 'uppercase', marginBottom: 8 },
  detailTitle: { fontSize: 32, fontWeight: '900', color: C.slate900, marginBottom: 4 },
  detailSub: { fontSize: 16, fontWeight: '700', color: C.slate400, marginBottom: 32 },

  infoSection: { marginBottom: 32 },
  infoTitle: { fontSize: 13, fontWeight: '900', color: C.slate900, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  infoText: { fontSize: 15, color: C.slate600, lineHeight: 24, fontWeight: '500' },

  handlingCard: { backgroundColor: C.slate900, borderRadius: 32, padding: 24 },
  handlingHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  handlingTitle: { color: C.white, fontSize: 18, fontWeight: '900' },
  stepRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  stepNum: { width: 28, height: 28, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  stepNumText: { color: C.primary, fontSize: 12, fontWeight: '900' },
  stepText: { flex: 1, color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600', lineHeight: 22 },
});
