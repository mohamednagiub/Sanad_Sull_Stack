import { StyleSheet, Dimensions } from 'react-native';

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

export const matchingStyles = StyleSheet.create({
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
  progressContainer: {
    padding: 20, backgroundColor: C.white,
    borderBottomWidth: 1, borderBottomColor: C.slate100,
  },
  progressBarBg: {
    height: 8, backgroundColor: C.slate100, borderRadius: 4,
    overflow: 'hidden', marginBottom: 8,
  },
  progressBarFill: { height: '100%', backgroundColor: C.primary, borderRadius: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statsText: { fontSize: 14, color: C.slate600, fontWeight: '700' },
  boldText: { color: C.slate900, fontWeight: '900' },
  gameContainer: {
    flex: 1, padding: 20, justifyContent: 'space-around', alignItems: 'center',
  },
  instructions: { fontSize: 14, color: C.slate600, textAlign: 'center', fontWeight: '700' },
  card: {
    width: Dimensions.get('window').width * 0.75,
    height: Dimensions.get('window').width * 0.75,
    backgroundColor: C.white, borderRadius: 32, borderWidth: 1, borderColor: C.slate100,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04, shadowRadius: 16, elevation: 4,
    position: 'relative', overflow: 'hidden',
  },
  emoji: { fontSize: 80, marginBottom: 16 },
  itemName: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  feedbackOverlay: {
    ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center',
  },
  feedbackText: { color: '#fff', fontSize: 28, fontWeight: '900', marginTop: 8 },
  choicesRow: { flexDirection: 'row', width: '100%', gap: 16 },
  choiceBtn: {
    flex: 1, paddingVertical: 18, borderRadius: 24, borderWidth: 2,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
  },
  choiceBtnText: { fontSize: 16, fontWeight: '900' },
  victoryScreen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  victoryTitle: {
    fontSize: 28, fontWeight: '900', color: C.slate900, marginTop: 24, marginBottom: 8,
  },
  victorySub: {
    fontSize: 14, color: C.slate400, fontWeight: '700',
    textAlign: 'center', marginBottom: 32,
  },
  victoryStatsCard: {
    flexDirection: 'row', backgroundColor: C.white, borderRadius: 24, padding: 20,
    borderWidth: 1, borderColor: C.slate100, width: '100%', marginBottom: 32,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02, shadowRadius: 8, elevation: 2,
  },
  victoryStatItem: { flex: 1, alignItems: 'center', gap: 4 },
  victoryStatLabel: { fontSize: 10, fontWeight: '800', color: C.slate400, letterSpacing: 1 },
  victoryStatVal: { fontSize: 24, fontWeight: '900', color: C.slate900 },
  actionBtn: {
    backgroundColor: C.slate900, paddingVertical: 18, borderRadius: 20,
    width: '100%', alignItems: 'center', marginBottom: 12,
  },
  actionBtnText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  secondaryActionBtn: { backgroundColor: 'transparent', borderWidth: 2, borderColor: C.slate200 },
  secondaryActionBtnText: { color: C.slate600 },
});
