// Stylesheet for Word Puzzle Game
import { StyleSheet } from 'react-native';

const C = {
  primary: '#0ea5e9',
  purple: '#a855f7',
  slate50: '#f8fafc',
  slate100: '#f1f5f9',
  slate200: '#e2e8f0',
  slate400: '#94a3b8',
  slate600: '#475569',
  slate900: '#0f172a',
  white: '#ffffff',
};

export const puzzleStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate50 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.slate100,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 12, borderWidth: 1,
    borderColor: C.slate100, justifyContent: 'center', alignItems: 'center',
    backgroundColor: C.white,
  },
  headerTitle: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  gameContainer: { padding: 24, alignItems: 'center', gap: 20 },
  instructions: {
    fontSize: 14, color: C.slate600, textAlign: 'center', fontWeight: '700', lineHeight: 20,
  },
  wordCard: {
    backgroundColor: C.white, borderRadius: 28, borderWidth: 2, borderColor: C.purple,
    width: '100%', paddingVertical: 32, alignItems: 'center',
    shadowColor: C.purple, shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08, shadowRadius: 16, elevation: 4,
  },
  scrambledWord: { fontSize: 36, fontWeight: '900', color: C.purple, letterSpacing: 2 },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingHorizontal: 8,
  },
  statsText: { fontSize: 14, color: C.slate600, fontWeight: '700' },
  boldText: { color: C.slate900, fontWeight: '900' },
  hintContainer: { width: '100%' },
  hintBtn: { alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 20 },
  hintBtnText: { color: C.primary, fontWeight: '800', fontSize: 14 },
  hintBox: {
    backgroundColor: 'rgba(14,165,233,0.08)', borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: 'rgba(14,165,233,0.15)',
  },
  hintText: { color: C.slate600, fontWeight: '700', fontSize: 13, lineHeight: 18, textAlign: 'center' },
  inputWrap: {
    width: '100%', backgroundColor: C.white, borderRadius: 20,
    borderWidth: 1, borderColor: C.slate200, paddingHorizontal: 20, paddingVertical: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02, shadowRadius: 8, elevation: 1,
  },
  input: { fontSize: 18, fontWeight: '900', color: C.slate900, textAlign: 'center' },
  checkBtn: {
    backgroundColor: C.slate900, borderRadius: 20, width: '100%',
    paddingVertical: 18, flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', gap: 10,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 4,
  },
  checkBtnText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  victoryScreen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  victoryTitle: {
    fontSize: 28, fontWeight: '900', color: C.slate900, marginTop: 24, marginBottom: 8,
  },
  victorySub: {
    fontSize: 14, color: C.slate400, fontWeight: '700',
    textAlign: 'center', marginBottom: 32,
  },
  victoryStatsCard: {
    backgroundColor: C.white, borderRadius: 24, padding: 24, borderWidth: 1,
    borderColor: C.slate100, width: '100%', marginBottom: 32,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02, shadowRadius: 8, elevation: 2,
  },
  victoryStatItem: { alignItems: 'center', gap: 4 },
  victoryStatLabel: { fontSize: 10, fontWeight: '800', color: C.slate400, letterSpacing: 1 },
  victoryStatVal: { fontSize: 28, fontWeight: '900', color: C.slate900 },
  actionBtn: {
    backgroundColor: C.slate900, paddingVertical: 18, borderRadius: 20,
    width: '100%', alignItems: 'center', marginBottom: 12,
  },
  actionBtnText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  secondaryActionBtn: { backgroundColor: 'transparent', borderWidth: 2, borderColor: C.slate200 },
  secondaryActionBtnText: { color: C.slate600 },
});
