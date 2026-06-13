import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: '900', color: C.slate900 },
  headerSub: { fontSize: 13, fontWeight: '700', color: C.slate400, marginTop: 4 },
  addBtn: { width: 48, height: 48, borderRadius: 16, backgroundColor: C.slate900, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },

  searchContainer: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, gap: 10, borderWidth: 1, borderColor: C.slate100 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '700', color: C.slate900 },
  filterBtn: { width: 50, height: 50, borderRadius: 20, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },

  list: { padding: 20, paddingTop: 0 },
  patientCard: { backgroundColor: C.white, borderRadius: 32, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 },
  avatar: { width: 60, height: 60, borderRadius: 20 },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  patientPhone: { fontSize: 11, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 4 },

  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statBox: { flex: 1, backgroundColor: C.slate50, borderRadius: 16, padding: 12, alignItems: 'center' },
  statLabel: { fontSize: 8, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  statValue: { fontSize: 12, fontWeight: '900', color: C.slate900 },

  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: C.slate50, paddingTop: 16 },
  footerItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  footerText: { fontSize: 10, fontWeight: '900', color: C.slate400, textTransform: 'uppercase' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 100 },
  emptyText: { color: C.slate200, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 2, marginTop: 16 },
});
