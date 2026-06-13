import React from 'react';
import {
  View, Text, TouchableOpacity, Image, StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  X, Mic, MicOff, Video, VideoOff,
  MessageSquare, Users, PhoneOff,
  Maximize2, Volume2, MoreHorizontal
} from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSession } from './useSession';
import { styles as s } from './SessionScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function VideoSessionScreen() {
  const {
    router,
    id,
    muted,
    setMuted,
    videoOff,
    setVideoOff,
  } = useSession();

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" />

      {/* Remote Video (Main) */}
      <View style={s.mainVideoContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=2070&auto=format&fit=crop' }}
          style={s.mainVideo}
          resizeMode="cover"
        />
        <View style={s.videoOverlay}>
          <View style={s.remoteInfo}>
            <View style={s.liveBadge}>
              <View style={s.liveDot} />
              <Text style={s.liveText}>LIVE</Text>
            </View>
            <Text style={s.remoteName}>Dr. Mohamed Sherif</Text>
          </View>
          <TouchableOpacity style={s.expandBtn}>
            <Maximize2 size={20} color={C.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Local Video (PIP) */}
      <Animated.View entering={FadeIn.delay(500)} style={s.pipContainer}>
        <View style={s.pipFrame}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop' }}
            style={s.pipVideo}
          />
          {videoOff && (
            <View style={s.videoOffOverlay}>
              <VideoOff size={24} color={C.white} />
            </View>
          )}
        </View>
      </Animated.View>

      {/* Top Bar */}
      <SafeAreaView style={s.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={s.iconBtn}>
          <X size={24} color={C.white} />
        </TouchableOpacity>
        <View style={s.meetingInfo}>
          <Text style={s.meetingId}>Meeting ID: {id?.toString().slice(0, 8)}</Text>
          <View style={s.participantCount}>
            <Users size={12} color={C.white} />
            <Text style={s.participantText}>2 Participants</Text>
          </View>
        </View>
        <TouchableOpacity style={s.iconBtn}>
          <Volume2 size={24} color={C.white} />
        </TouchableOpacity>
      </SafeAreaView>

      {/* Bottom Controls */}
      <SafeAreaView style={s.bottomArea}>
        <View style={s.controlsContainer}>
          <TouchableOpacity
            style={[s.controlBtn, muted && s.controlBtnActive]}
            onPress={() => setMuted(!muted)}
          >
            {muted ? <MicOff size={24} color={C.white} /> : <Mic size={24} color={C.white} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={[s.controlBtn, videoOff && s.controlBtnActive]}
            onPress={() => setVideoOff(!videoOff)}
          >
            {videoOff ? <VideoOff size={24} color={C.white} /> : <Video size={24} color={C.white} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={s.endCallBtn}
            onPress={() => router.back()}
          >
            <PhoneOff size={28} color={C.white} />
          </TouchableOpacity>

          <TouchableOpacity style={s.controlBtn}>
            <MessageSquare size={24} color={C.white} />
          </TouchableOpacity>

          <TouchableOpacity style={s.controlBtn}>
            <MoreHorizontal size={24} color={C.white} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

    </View>
  );
}
