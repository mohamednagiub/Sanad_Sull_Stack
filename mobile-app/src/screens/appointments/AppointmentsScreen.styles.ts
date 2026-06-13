import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { backgroundColor: C.white, paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.slate100 },
  headerTitle: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  headerSub: { color: C.slate400, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 },
  headerStats: { flexDirection: 'row', gap: 8, marginTop: 12 },
  statPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.white, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#fed7aa' },
  statPillText: { fontSize: 11, fontWeight: '900' },
  scroll: { flex: 1 },
  section: { paddingHorizontal: 20, marginTop: 20 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '900', color: C.slate900, textTransform: 'uppercase', letterSpacing: 0.5 },
  orangeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.orange },

  // Calendar
  calendarCard: { backgroundColor: C.white, borderRadius: 32, borderWidth: 1, borderColor: C.slate100, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 2 },
  calendarHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  calNavBtn: { padding: 8, backgroundColor: C.slate50, borderRadius: 12 },
  calMonthText: { color: C.slate900, fontWeight: '900', fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 },
  dayPill: { alignItems: 'center', paddingHorizontal: 12, paddingVertical: 14, borderRadius: 24, minWidth: 52, position: 'relative' },
  dayPillActive: { backgroundColor: C.primary, shadowColor: C.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 6 },
  dayName: { color: C.slate400, fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 },
  dayNameActive: { color: 'rgba(255,255,255,0.8)' },
  dayNum: { color: C.slate900, fontSize: 18, fontWeight: '900' },
  dayNumActive: { color: C.white },
  todayDot: { position: 'absolute', bottom: 6, width: 4, height: 4, borderRadius: 2, backgroundColor: C.primary },

  // Search
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.white, borderRadius: 20, borderWidth: 1, borderColor: C.slate100, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 14 },
  searchInput: { flex: 1, color: C.slate900, fontSize: 14, fontWeight: '600' },

  // Empty
  emptyBox: { alignItems: 'center', paddingVertical: 48, backgroundColor: C.white, borderRadius: 32, borderWidth: 2, borderColor: C.slate100, borderStyle: 'dashed', gap: 12 },
  emptyText: { color: C.slate400, fontWeight: '700', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 },

  // Booking Card
  bookingCard: { backgroundColor: C.white, borderRadius: 28, borderWidth: 1, borderColor: C.slate100, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  bookingCardPending: { borderColor: '#fed7aa', backgroundColor: '#fffbf5' },
  timeBadge: { backgroundColor: C.slate50, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 12, alignItems: 'center', minWidth: 52, borderWidth: 1, borderColor: C.slate100 },
  timeBadgePending: { backgroundColor: C.orange, borderColor: C.orange },
  timeText: { color: C.slate900, fontSize: 15, fontWeight: '900' },
  timeAmpm: { color: C.slate400, fontSize: 9, fontWeight: '700', textTransform: 'uppercase', marginTop: 2 },
  bookingInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  bookingAvatar: { width: 44, height: 44, borderRadius: 14 },
  bookingName: { color: C.slate900, fontWeight: '900', fontSize: 14, marginBottom: 4 },
  bookingMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bookingMetaText: { color: C.slate400, fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  metaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: C.slate200 },
  bookingActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  statusText: { fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.5 },
  actionIconBtn: { padding: 8, borderRadius: 14 },
  joinBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.primary, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 12, gap: 4 },
  joinBtnText: { color: C.white, fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
});
