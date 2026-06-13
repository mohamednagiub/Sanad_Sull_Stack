// Stylesheet for Balloon Pop Game
import { StyleSheet } from 'react-native';

const C = {
  primary: '#0ea5e9',
  slate50: '#f8fafc',
  slate100: '#f1f5f9',
  slate200: '#e2e8f0',
  slate400: '#94a3b8',
  slate600: '#475569',
  slate900: '#0f172a',
  white: '#ffffff',
};

export const balloonStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.slate100,
    zIndex: 10,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 12,
    borderWidth: 1, borderColor: C.slate100,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: C.white,
  },
  headerTitle: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  introScreen: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    padding: 32, gap: 16,
  },
  introEmoji: { fontSize: 80, marginBottom: 8 },
  introTitle: { fontSize: 28, fontWeight: '900', color: C.slate900 },
  introSub: {
    fontSize: 14, color: C.slate400, fontWeight: '700',
    textAlign: 'center', lineHeight: 20,
  },
  instructions: {
    fontSize: 13, color: C.slate600, backgroundColor: C.white,
    padding: 16, borderRadius: 20, borderWidth: 1, borderColor: C.slate100,
    textAlign: 'center', lineHeight: 20, fontWeight: '700', marginTop: 8,
  },
  startBtn: {
    backgroundColor: C.primary, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: 10,
    paddingVertical: 18, paddingHorizontal: 36, borderRadius: 24,
    width: '100%', marginTop: 24,
    shadowColor: C.primary, shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25, shadowRadius: 16, elevation: 4,
  },
  startBtnText: { color: C.white, fontSize: 16, fontWeight: '900' },
  gameArea: { flex: 1, position: 'relative', overflow: 'hidden' },
  balloonArea: {
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 1,
  },
  statsBar: {
    position: 'absolute', top: 10, left: 10, right: 10,
    backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 20,
    paddingHorizontal: 20, paddingVertical: 12,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    zIndex: 10, borderWidth: 1, borderColor: C.slate100,
  },
  statsText: { fontSize: 14, color: C.slate600, fontWeight: '700' },
  boldText: { color: C.slate900, fontWeight: '900' },
  balloonContainer: { position: 'absolute', alignItems: 'center', width: 80 },
  balloon: {
    width: 70, height: 85, borderRadius: 35,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 8, elevation: 3,
  },
  balloonEmoji: { fontSize: 32 },
  balloonString: { width: 2, height: 40, backgroundColor: C.slate400 },
  victoryScreen: {
    flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32,
  },
  victoryTitle: {
    fontSize: 28, fontWeight: '900', color: C.slate900, marginTop: 24, marginBottom: 8,
  },
  victorySub: {
    fontSize: 14, color: C.slate400, fontWeight: '700',
    textAlign: 'center', marginBottom: 32,
  },
  victoryStatsCard: {
    backgroundColor: C.white, borderRadius: 24, padding: 24,
    borderWidth: 1, borderColor: C.slate100, width: '100%', marginBottom: 32,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02, shadowRadius: 8, elevation: 2,
  },
  victoryStatItem: { alignItems: 'center', gap: 4 },
  victoryStatLabel: { fontSize: 10, fontWeight: '800', color: C.slate400, letterSpacing: 1 },
  victoryStatVal: { fontSize: 28, fontWeight: '900', color: C.slate900 },
  actionBtn: {
    backgroundColor: C.slate900, paddingVertical: 18,
    borderRadius: 20, width: '100%', alignItems: 'center', marginBottom: 12,
  },
  actionBtnText: { color: C.white, fontSize: 15, fontWeight: '900' },
  secondaryActionBtn: {
    backgroundColor: 'transparent', borderWidth: 2, borderColor: C.slate200,
  },
  secondaryActionBtnText: { color: C.slate600 },
});
