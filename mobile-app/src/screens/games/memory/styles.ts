// Stylesheet for Memory Card Game
import { StyleSheet } from 'react-native';

const C = {
  primary: '#0ea5e9',
  secondary: '#f97316',
  slate50: '#f8fafc',
  slate100: '#f1f5f9',
  slate200: '#e2e8f0',
  slate400: '#94a3b8',
  slate600: '#475569',
  slate900: '#0f172a',
  white: '#ffffff',
  green: '#22c55e',
};

export const memoryStyles = StyleSheet.create({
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
  resetBtn: {
    width: 40, height: 40, borderRadius: 12, borderWidth: 1,
    borderColor: C.slate100, justifyContent: 'center', alignItems: 'center',
    backgroundColor: C.white,
  },
  headerTitle: {
    fontSize: 18, fontWeight: '900', color: C.slate900,
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  statsBar: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: C.white, paddingVertical: 12,
    marginHorizontal: 20, marginTop: 20, borderRadius: 20,
    borderWidth: 1, borderColor: C.slate100,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02, shadowRadius: 8, elevation: 2,
  },
  statBox: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statLabel: { fontSize: 12, fontWeight: '600', color: C.slate400 },
  statValue: { fontSize: 13, fontWeight: '900', color: C.slate900 },
  gridContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  card: {
    borderRadius: 16, justifyContent: 'center', alignItems: 'center',
    borderWidth: 1.5,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04, shadowRadius: 6, elevation: 2,
  },
  cardBack: { backgroundColor: C.primary, borderColor: 'rgba(255,255,255,0.2)' },
  cardFlipped: { backgroundColor: C.white, borderColor: C.primary },
  cardMatched: { backgroundColor: '#f0fdf4', borderColor: C.green, opacity: 0.8 },
  cardCoverPattern: {
    width: '40%', height: '40%', borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  emojiText: { fontSize: 32 },
  instructionContainer: { paddingHorizontal: 30, paddingBottom: 40 },
  instructionText: {
    fontSize: 12, color: C.slate400, textAlign: 'center',
    lineHeight: 18, fontWeight: '600',
  },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(15,23,42,0.75)',
    justifyContent: 'center', alignItems: 'center', padding: 20,
  },
  victoryCard: {
    backgroundColor: C.white, borderRadius: 36, padding: 32,
    width: '100%', maxWidth: 340, alignItems: 'stretch', gap: 20,
  },
  victoryTitle: { fontSize: 24, fontWeight: '900', color: C.slate900, textAlign: 'center' },
  victorySubtitle: {
    fontSize: 13, color: C.slate600, textAlign: 'center', lineHeight: 20, marginTop: -8,
  },
  victoryStats: { flexDirection: 'row', gap: 12, marginVertical: 12 },
  victoryStatItem: {
    flex: 1, backgroundColor: C.slate50, borderWidth: 1, borderColor: C.slate100,
    borderRadius: 20, padding: 16, alignItems: 'center', gap: 4,
  },
  victoryStatLabel: { fontSize: 9, fontWeight: '900', color: C.slate400, letterSpacing: 1 },
  victoryStatValue: { fontSize: 18, fontWeight: '900', color: C.slate900 },
  modalPlayAgainBtn: {
    backgroundColor: C.primary, borderRadius: 20, paddingVertical: 16, alignItems: 'center',
  },
  modalPlayAgainText: {
    color: C.white, fontWeight: '900', fontSize: 14,
    textTransform: 'uppercase', letterSpacing: 1,
  },
  modalBackBtn: {
    backgroundColor: C.white, borderWidth: 1.5, borderColor: C.slate200,
    borderRadius: 20, paddingVertical: 16, alignItems: 'center',
  },
  modalBackText: {
    color: C.slate600, fontWeight: '900', fontSize: 14,
    textTransform: 'uppercase', letterSpacing: 1,
  },
});
