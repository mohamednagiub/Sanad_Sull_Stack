import { StyleSheet, Platform } from 'react-native';
import { theme } from '../../theme';

const C = theme.colors;

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.slate900 },
  mainVideoContainer: { flex: 1, position: 'relative' },
  mainVideo: { width: '100%', height: '100%' },
  videoOverlay: { ...StyleSheet.absoluteFillObject, padding: 24, justifyContent: 'space-between', flexDirection: 'row', alignItems: 'flex-end' },
  remoteInfo: { gap: 8 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(239, 68, 68, 0.8)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.white },
  liveText: { color: C.white, fontSize: 10, fontWeight: '900' },
  remoteName: { color: C.white, fontSize: 20, fontWeight: '900', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
  expandBtn: { padding: 12, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 16 },

  pipContainer: { position: 'absolute', top: 120, right: 20, width: 120, height: 180, borderRadius: 24, overflow: 'hidden', borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 10 },
  pipFrame: { flex: 1, backgroundColor: C.slate900 },
  pipVideo: { width: '100%', height: '100%' },
  videoOffOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },

  topBar: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? 40 : 0 },
  iconBtn: { padding: 12, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 16 },
  meetingInfo: { alignItems: 'center' },
  meetingId: { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  participantCount: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  participantText: { color: C.white, fontSize: 12, fontWeight: '800' },

  bottomArea: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  controlsContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', paddingVertical: 20, paddingBottom: 40, backgroundColor: 'rgba(15,23,42,0.8)' },
  controlBtn: { width: 56, height: 56, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  controlBtnActive: { backgroundColor: C.red },
  endCallBtn: { width: 72, height: 72, borderRadius: 28, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center', shadowColor: C.red, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 12 },
});
