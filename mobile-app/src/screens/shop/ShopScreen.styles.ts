import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  headerSub: { fontSize: 12, fontWeight: '700', color: C.slate400, marginTop: 2 },
  backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },
  cartBtn: { width: 48, height: 48, borderRadius: 16, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },
  cartBadge: { position: 'absolute', top: -4, right: -4, backgroundColor: C.primary, width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.white },
  cartBadgeText: { color: C.white, fontSize: 8, fontWeight: '900' },

  searchRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 12, marginBottom: 20 },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 12, gap: 10, borderWidth: 1, borderColor: C.slate100 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '700', color: C.slate900 },
  filterBtn: { width: 52, height: 52, borderRadius: 20, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.slate100 },

  catList: { paddingHorizontal: 20, gap: 10, marginBottom: 20 },
  catChip: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 16, backgroundColor: C.white, borderWidth: 1, borderColor: C.slate100 },
  catChipActive: { backgroundColor: C.slate900, borderColor: C.slate900 },
  catText: { fontSize: 11, fontWeight: '900', color: C.slate400, textTransform: 'uppercase' },
  catTextActive: { color: C.white },

  list: { padding: 12 },
  columnWrapper: { justifyContent: 'space-between' },
  productWrapper: { width: '48%', marginBottom: 16 },
  productCard: { backgroundColor: C.white, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: C.slate100, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  imageContainer: { height: 140, backgroundColor: C.slate50, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  productImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  discountBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: C.red, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  discountText: { color: C.white, fontSize: 9, fontWeight: '900' },
  wishlistBtn: { position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.8)', alignItems: 'center', justifyContent: 'center' },

  productInfo: { padding: 12 },
  productCat: { fontSize: 8, fontWeight: '900', color: C.primary, marginBottom: 4 },
  productName: { fontSize: 13, fontWeight: '900', color: C.slate900, marginBottom: 10, height: 34 },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  priceText: { fontSize: 16, fontWeight: '900', color: C.slate900 },
  currency: { fontSize: 9, color: C.slate400 },
  oldPrice: { fontSize: 10, color: C.slate300, textDecorationLine: 'line-through' },
  addCartBtn: { width: 36, height: 36, borderRadius: 12, backgroundColor: C.slate900, alignItems: 'center', justifyContent: 'center' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 100 },
  emptyText: { color: C.slate200, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1, marginTop: 16 },
});
