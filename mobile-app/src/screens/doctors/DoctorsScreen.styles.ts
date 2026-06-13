import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 15 },
  backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },
  headerTitle: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  headerSub: { fontSize: 13, fontWeight: '700', color: C.slate400 },

  searchContainer: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, gap: 10, borderWidth: 1, borderColor: C.slate100 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '700', color: C.slate900 },
  filterBtn: { width: 50, height: 50, borderRadius: 20, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },

  list: { padding: 20, paddingTop: 0 },
  doctorCard: { backgroundColor: C.white, borderRadius: 32, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
  avatar: { width: 70, height: 70, borderRadius: 24 },
  doctorInfo: { flex: 1 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  ratingText: { fontSize: 10, fontWeight: '900', color: C.slate400 },
  doctorName: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  specialization: { fontSize: 12, fontWeight: '800', color: C.primary, textTransform: 'uppercase', letterSpacing: 0.5 },
  priceTag: { backgroundColor: '#f0fdf4', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  priceText: { fontSize: 14, fontWeight: '900', color: C.green },

  doctorMeta: { flexDirection: 'row', gap: 15, marginBottom: 20, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: C.slate50 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: { fontSize: 11, fontWeight: '800', color: C.slate400 },

  bookBtn: { backgroundColor: C.slate900, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  bookBtnText: { color: C.white, fontWeight: '900', fontSize: 14 },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyState: { alignItems: 'center', padding: 40 },
  emptyText: { color: C.slate400, fontWeight: '900' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.6)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: C.white, borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 24, paddingBottom: 40 },
  modalHandle: { width: 40, height: 4, backgroundColor: C.slate100, borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 22, fontWeight: '900', color: C.slate900, textAlign: 'center', marginBottom: 24 },
  selectedDoc: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.slate50, padding: 16, borderRadius: 24, marginBottom: 24 },
  modalAvatar: { width: 50, height: 50, borderRadius: 15 },
  modalDocName: { fontSize: 16, fontWeight: '900', color: C.slate900 },
  modalDocSpec: { fontSize: 12, fontWeight: '800', color: C.primary },

  priceBadge: { backgroundColor: '#f0fdf4', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignItems: 'center' },
  priceBadgeLabel: { fontSize: 8, fontWeight: '900', color: C.slate400, textTransform: 'uppercase' },
  priceBadgeValue: { fontSize: 13, fontWeight: '900', color: C.green },

  inputGroup: { marginBottom: 20 },
  inputLabel: { fontSize: 12, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', marginBottom: 8, marginLeft: 4 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderWidth: 2, borderColor: C.slate100, borderRadius: 16, paddingHorizontal: 16, gap: 12 },
  input: { flex: 1, height: 50, fontSize: 14, fontWeight: '700', color: C.slate900 },

  typeSelector: { flexDirection: 'row', gap: 10 },
  typeBtn: { flex: 1, height: 48, borderRadius: 16, borderStyle: 'solid', borderWidth: 2, borderColor: C.slate100, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: C.white },
  typeBtnActive: { backgroundColor: C.primary, borderColor: C.primary },
  typeBtnText: { fontSize: 13, fontWeight: '900', color: C.slate600 },
  typeBtnTextActive: { color: C.white },

  dateScroll: { gap: 12, paddingRight: 20 },
  dateItem: { width: 64, height: 74, borderRadius: 20, backgroundColor: C.white, borderWidth: 2, borderColor: C.slate100, alignItems: 'center', justifyContent: 'center' },
  dateItemActive: { backgroundColor: C.primary, borderColor: C.primary },
  dateDay: { fontSize: 10, fontWeight: '900', color: C.slate400, textTransform: 'uppercase', marginBottom: 4 },
  dateNum: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  dateTextActive: { color: C.white },

  slotsWrapper: { maxHeight: 180 },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slotItem: { width: '31%', height: 46, borderRadius: 12, backgroundColor: C.white, borderWidth: 2, borderColor: C.slate100, alignItems: 'center', justifyContent: 'center' },
  slotItemActive: { backgroundColor: C.slate900, borderColor: C.slate900 },
  slotText: { fontSize: 13, fontWeight: '900', color: C.slate600 },
  slotTextActive: { color: C.white },

  emptySlots: { height: 60, borderRadius: 16, borderWidth: 2, borderStyle: 'dashed', borderColor: C.slate100, alignItems: 'center', justifyContent: 'center' },
  emptySlotsText: { fontSize: 12, fontWeight: '800', color: C.slate300 },

  confirmBtn: { backgroundColor: C.primary, borderRadius: 20, paddingVertical: 18, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 10 },
  confirmBtnText: { color: C.white, fontWeight: '900', fontSize: 14 },
  btnDisabled: { opacity: 0.6 },
  cancelBtn: { paddingVertical: 18, alignItems: 'center' },
  cancelBtnText: { fontSize: 14, fontWeight: '900', color: C.slate400 },
});
