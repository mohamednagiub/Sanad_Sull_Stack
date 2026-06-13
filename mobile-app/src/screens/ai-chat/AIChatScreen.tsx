import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  KeyboardAvoidingView, Platform, ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Send, Bot, Loader2, RefreshCw, ShieldCheck, HeartPulse, ExternalLink,
  ChevronLeft
} from 'lucide-react-native';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';
import { useAIChat } from './useAIChat';
import { styles as s } from './AIChatScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

export default function AIChatScreen() {
  const {
    router,
    input,
    setInput,
    isLoading,
    messages,
    scrollViewRef,
    handleSendMessage,
    handleClearChat,
  } = useAIChat();

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Header */}
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <ChevronLeft size={24} color={C.white} />
          </TouchableOpacity>
          <View style={s.headerInfo}>
            <View style={s.botIcon}>
              <Bot size={20} color={C.white} />
            </View>
            <View>
              <Text style={s.headerTitle}>Sanad AI</Text>
              <View style={s.onlineRow}>
                <View style={s.onlineDot} />
                <Text style={s.onlineText}>Always Active</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity onPress={handleClearChat} style={s.refreshBtn}>
            <RefreshCw size={20} color={C.white} />
          </TouchableOpacity>
        </View>

        {/* Chat Body */}
        <ScrollView
          ref={scrollViewRef}
          style={s.chatBody}
          contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg, i) => (
            <Animated.View
              key={i}
              entering={FadeInUp.delay(i * 50)}
              layout={Layout.springify()}
              style={[s.messageRow, msg.role === 'user' && s.userRow]}
            >
              {msg.role === 'assistant' && (
                <View style={s.msgAvatar}>
                  <Bot size={16} color={C.white} />
                </View>
              )}
              <View style={[s.messageBubble, msg.role === 'user' ? s.userBubble : s.botBubble]}>
                <Text style={[s.messageText, msg.role === 'user' ? s.userText : s.botText]}>
                  {msg.content.replace(/\*\*/g, '')}
                </Text>

                {msg.action === 'BOOK_DOCTOR' && (
                  <TouchableOpacity
                    style={s.actionBtn}
                    onPress={() => router.push('/(tabs)/appointments')}
                  >
                    <HeartPulse size={14} color={C.primary} />
                    <Text style={s.actionBtnText}>Book Appointment</Text>
                    <ExternalLink size={12} color={C.primary} />
                  </TouchableOpacity>
                )}
              </View>
            </Animated.View>
          ))}

          {isLoading && (
            <View style={s.messageRow}>
              <View style={s.msgAvatar}>
                <Bot size={16} color={C.white} />
              </View>
              <View style={s.loadingBubble}>
                <ActivityIndicator size="small" color={C.primary} />
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input Footer */}
        <View style={s.footer}>
          {messages.length <= 1 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.quickScroll}>
              {['Symptoms', 'Care Tips', 'Book Doctor'].map((q) => (
                <TouchableOpacity key={q} style={s.quickBtn} onPress={() => handleSendMessage(q)}>
                  <Text style={s.quickText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <View style={s.inputRow}>
            <TextInput
              style={s.input}
              placeholder="How can I help you today?"
              value={input}
              onChangeText={setInput}
              multiline
              placeholderTextColor={C.slate400}
            />
            <TouchableOpacity
              style={[s.sendBtn, !input.trim() && s.sendDisabled]}
              onPress={() => handleSendMessage()}
              disabled={!input.trim() || isLoading}
            >
              {isLoading ? <Loader2 size={20} color={C.white} /> : <Send size={20} color={C.white} />}
            </TouchableOpacity>
          </View>

          <View style={s.footerMeta}>
            <ShieldCheck size={12} color={C.slate400} />
            <Text style={s.footerMetaText}>Secured by Sanad Health Intelligence</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
