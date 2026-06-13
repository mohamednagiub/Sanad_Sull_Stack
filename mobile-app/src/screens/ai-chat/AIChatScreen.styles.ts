import { StyleSheet } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: C.slate900,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingBottom: 30,
  },
  backBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  botIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: C.white, fontSize: 18, fontWeight: '900' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
  onlineText: { color: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: '900', textTransform: 'uppercase' },
  refreshBtn: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },

  chatBody: { flex: 1 },
  messageRow: { flexDirection: 'row', gap: 12, marginBottom: 20, maxWidth: '85%' },
  userRow: { alignSelf: 'flex-end', flexDirection: 'row-reverse' },
  msgAvatar: { width: 32, height: 32, borderRadius: 10, backgroundColor: C.slate900, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  messageBubble: { padding: 16, borderRadius: 24 },
  botBubble: { backgroundColor: C.slate100, borderTopLeftRadius: 4 },
  userBubble: { backgroundColor: C.primary, borderTopRightRadius: 4 },
  messageText: { fontSize: 15, lineHeight: 22, fontWeight: '500' },
  botText: { color: C.slate900 },
  userText: { color: C.white },

  loadingBubble: { padding: 12, backgroundColor: C.slate100, borderRadius: 20, borderTopLeftRadius: 4 },

  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.white, padding: 12, borderRadius: 16, marginTop: 12, borderWidth: 1, borderColor: C.slate200 },
  actionBtnText: { color: C.primary, fontWeight: '900', fontSize: 12 },

  footer: { padding: 20, borderTopWidth: 1, borderTopColor: C.slate100 },
  quickScroll: { marginBottom: 16 },
  quickBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, backgroundColor: C.slate50, borderWidth: 1, borderColor: C.slate100, marginRight: 8 },
  quickText: { fontSize: 12, fontWeight: '700', color: C.slate600 },

  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 12 },
  input: { flex: 1, backgroundColor: C.slate50, borderRadius: 20, paddingHorizontal: 20, paddingVertical: 12, fontSize: 15, fontWeight: '500', color: C.slate900, maxHeight: 120, borderWidth: 1, borderColor: C.slate100 },
  sendBtn: { width: 50, height: 50, borderRadius: 20, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center', shadowColor: C.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  sendDisabled: { backgroundColor: C.slate200, shadowOpacity: 0 },

  footerMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16 },
  footerMetaText: { fontSize: 10, color: C.slate400, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.5 },
});
