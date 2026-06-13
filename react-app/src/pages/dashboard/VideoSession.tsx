import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { ChevronLeft, ShieldCheck, Video } from 'lucide-react';
import { useAppSelector } from '../../hooks/useAppStore';

const VideoSession: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const roomName = `Sanad_Health_Session_${bookingId}`;

  return (
    <div className="h-screen bg-slate-900 flex flex-col overflow-hidden">
      {/* Header Bar */}
      <div className="bg-slate-900/50 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-between z-10">
        <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all"
          >
            <ChevronLeft size={20} className={isAr ? 'rotate-180' : ''} />
          </button>
          <div>
            <h2 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2">
              <Video size={16} className="text-primary" />
              {isAr ? 'جلسة علاجية مباشرة' : 'Live Medical Session'}
            </h2>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
              {isAr ? 'مشفرة وآمنة تماماً' : 'End-to-End Encrypted & Secure'}
            </p>
          </div>
        </div>

        <div className={`flex items-center gap-3 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full ${isAr ? 'flex-row-reverse' : ''}`}>
          <ShieldCheck size={14} className="text-green-500" />
          <span className="text-green-500 text-[10px] font-black uppercase tracking-widest">
            {isAr ? 'اتصال آمن' : 'Secure Connection'}
          </span>
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-grow relative bg-slate-950">
        {(() => {
          const JitsiMeetingAny = JitsiMeeting as any;
          return (
            <JitsiMeetingAny
              domain="meet.jit.si"
              roomName={roomName}
              configOverwrite={{
                startWithAudioMuted: false,
                startWithVideoMuted: false,
                disableModeratorIndicator: true,
                enableEmailInStats: false,
                prejoinPageEnabled: false,
                toolbarButtons: [
                  'microphone', 'camera', 'closedcaptions', 'desktop', 'fullscreen',
                  'fodeviceselection', 'hangup', 'profile', 'chat', 'recording',
                  'livestreaming', 'etherpad', 'sharedvideo', 'settings', 'raisehand',
                  'videoquality', 'filmstrip', 'invite', 'feedback', 'stats', 'shortcuts',
                  'tileview', 'select-background', 'download', 'help', 'mute-everyone', 'security',
                ],
              }}
              interfaceConfigOverwrite={{
                DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
                SHOW_JITSI_WATERMARK: false,
                SHOW_WATERMARK_FOR_GUESTS: false,
              }}
              userInfo={{
                displayName: user?.name || (isAr ? 'مستخدم سند' : 'Sanad User'),
                email: user?.email || '',
              }}
              onApiReady={(externalApi: any) => {
                externalApi.addEventListener('videoConferenceLeft', () => {
                  navigate('/dashboard/appointments');
                });
              }}
              getIFrameRef={(iframeRef: any) => {
                iframeRef.style.height = '100%';
                iframeRef.style.width = '100%';
                iframeRef.style.border = 'none';
              }}
              loadingComponent={() => (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-white gap-6">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <Video className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary" size={32} />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-black font-display uppercase tracking-widest mb-2">
                      {isAr ? 'جاري تجهيز الغرفة' : 'Preparing Your Room'}
                    </h3>
                    <p className="text-white/30 text-xs font-bold uppercase tracking-widest">
                      {isAr ? 'يرجى السماح بالوصول للكاميرا والميكروفون' : 'Please allow camera and microphone access'}
                    </p>
                  </div>
                </div>
              )}
            />
          );
        })()}
      </div>
    </div>
  );
};

export default VideoSession;
