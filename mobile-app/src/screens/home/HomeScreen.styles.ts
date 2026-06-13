import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  scroll: { flex: 1 },
  section: { paddingHorizontal: 20, marginBottom: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '900', color: C.slate900, marginBottom: 16, letterSpacing: -0.3, textTransform: 'uppercase' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  seeAllBtn: { padding: 8, backgroundColor: C.white, borderRadius: 12, borderWidth: 1, borderColor: C.slate100 },
  card: { backgroundColor: C.white, borderRadius: 32, borderWidth: 1, borderColor: C.slate100, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 16, elevation: 3 },

  // Hero
  hero: { backgroundColor: C.slate900, borderBottomLeftRadius: 48, borderBottomRightRadius: 48, padding: 32, paddingTop: 20, marginBottom: 28, overflow: 'hidden', position: 'relative' },
  heroOverlay1: { position: 'absolute', top: -60, right: -60, width: 200, height: 200, backgroundColor: 'rgba(14,165,233,0.2)', borderRadius: 100 },
  heroOverlay2: { position: 'absolute', bottom: -40, left: -40, width: 150, height: 150, backgroundColor: 'rgba(249,115,22,0.1)', borderRadius: 75 },
  heroContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: 'flex-start', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  heroDot: { width: 8, height: 8, backgroundColor: '#4ade80', borderRadius: 4, marginRight: 8 },
  heroBadgeText: { color: C.white, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5 },
  heroTitle: { color: C.white, fontSize: 26, fontWeight: '900', letterSpacing: -0.5, lineHeight: 32, marginBottom: 8 },
  heroSub: { color: C.slate400, fontSize: 12, fontWeight: '700' },
  heroAvatar: { width: 72, height: 72, borderRadius: 22, borderWidth: 3, borderColor: 'rgba(255,255,255,0.15)' },

  // Stats
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { backgroundColor: C.white, borderRadius: 28, borderWidth: 1, borderColor: C.slate100, padding: 20, flex: 1, minWidth: '45%', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  statIcon: { padding: 12, borderRadius: 16, marginBottom: 12, alignSelf: 'flex-start' },
  statLabel: { color: C.slate400, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 4 },
  statValue: { color: C.slate900, fontSize: 28, fontWeight: '900', letterSpacing: -0.5 },
  growthBadge: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  growthText: { color: C.green, fontSize: 10, fontWeight: '900' },

  // Bookings
  bookingRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, gap: 14 },
  bookingBorder: { borderBottomWidth: 1, borderBottomColor: C.slate50 },
  bookingAvatar: { width: 48, height: 48, borderRadius: 16 },
  bookingName: { color: C.slate900, fontWeight: '900', fontSize: 14, marginBottom: 3 },
  bookingMeta: { color: C.slate400, fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  statusText: { fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.5 },
  joinBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, gap: 5 },
  joinBtnText: { color: C.white, fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
  emptyContainer: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: { color: C.slate400, fontWeight: '700', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },

  // Quick Actions
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 16, gap: 12 },
  actionBtn: { flex: 1, minWidth: '40%', alignItems: 'center', backgroundColor: C.slate50, borderRadius: 24, padding: 20, borderWidth: 1, borderColor: C.slate100, gap: 10 },
  actionIcon: { padding: 14, borderRadius: 18 },
  actionLabel: { color: C.slate600, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1, textAlign: 'center' },

  // Performance
  perfCard: { backgroundColor: C.primary, borderRadius: 40, padding: 32, overflow: 'hidden', position: 'relative' },
  perfOverlay: { position: 'absolute', top: -40, right: -40, width: 150, height: 150, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 75 },
  perfTitle: { color: C.white, fontSize: 20, fontWeight: '900', marginBottom: 10 },
  perfSub: { color: 'rgba(255,255,255,0.7)', fontWeight: '600', fontSize: 14, lineHeight: 22, marginBottom: 20 },
  perfBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  perfBtnText: { color: C.white, fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, textDecorationLine: 'underline' },

  // Services
  serviceCard: { width: 160, backgroundColor: C.white, borderRadius: 28, padding: 20, borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  serviceIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  serviceTitle: { fontSize: 13, fontWeight: '900', color: C.slate900, marginBottom: 4 },
  serviceDesc: { fontSize: 10, fontWeight: '700', color: C.slate400, lineHeight: 14 },

  // Doctor Cards (Patient View)
  doctorCard: { backgroundColor: C.white, borderRadius: 32, padding: 20, width: 160, borderWidth: 1, borderColor: C.slate100, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  doctorAvatar: { width: 80, height: 80, borderRadius: 24, marginBottom: 12, borderWidth: 3, borderColor: C.slate50 },
  doctorName: { color: C.slate900, fontWeight: '900', fontSize: 14, textAlign: 'center', marginBottom: 4 },
  doctorSub: { color: C.slate400, fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 },
  doctorRating: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: C.slate50, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  ratingText: { fontSize: 9, fontWeight: '900', color: C.slate900 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: C.white, borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 32, paddingBottom: 48 },
  modalHandle: { width: 40, height: 4, backgroundColor: C.slate200, borderRadius: 2, alignSelf: 'center', marginBottom: 28 },
  modalTitle: { fontSize: 22, fontWeight: '900', color: C.slate900, marginBottom: 24 },
  modalPatient: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: C.slate50, borderRadius: 24, padding: 20, marginBottom: 20 },
  modalAvatar: { width: 64, height: 64, borderRadius: 20 },
  modalPatientName: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  modalPatientRole: { color: C.slate400, fontWeight: '700', fontSize: 12, marginTop: 3 },
  modalInfo: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  modalInfoItem: { flex: 1, backgroundColor: C.white, borderWidth: 1, borderColor: C.slate100, borderRadius: 20, padding: 16, gap: 6 },
  modalInfoLabel: { color: C.primary, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
  modalInfoValue: { color: C.slate900, fontWeight: '900', fontSize: 14 },
  approveBtn: { backgroundColor: C.green, borderRadius: 20, paddingVertical: 18, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 12 },
  approveBtnText: { color: C.white, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, fontSize: 12 },
  rejectBtn: { backgroundColor: C.white, borderRadius: 20, paddingVertical: 18, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, borderWidth: 2, borderColor: C.slate100 },
  rejectBtnText: { color: C.red, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, fontSize: 12 },

  floatingAI: { position: 'absolute', bottom: 30, right: 30, width: 64, height: 64, borderRadius: 32, backgroundColor: C.slate900, alignItems: 'center', justifyContent: 'center', shadowColor: C.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 16, elevation: 10 },
  aiGlow: { ...StyleSheet.absoluteFillObject, borderRadius: 32, backgroundColor: C.primary, opacity: 0.2, transform: [{ scale: 1.2 }] },
});
