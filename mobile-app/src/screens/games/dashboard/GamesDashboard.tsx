// Games Dashboard Screen View
import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  SafeAreaView, StatusBar,
} from 'react-native';
import { Stack } from 'expo-router';
import {
  ArrowLeft, Brain, Trophy, Lock, Sparkles, ChevronRight, Gamepad,
} from 'lucide-react-native';
import { useGamesDashboard } from './useGamesDashboard';
import { gamesDashboardStyles as styles } from './styles';

const GAME_ICON_MAP: Record<string, any> = {
  Brain, Trophy, Gamepad,
};

export default function GamesDashboard() {
  const { t, games, handleGoBack, handleNavigate } = useGamesDashboard();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleGoBack}>
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('games.dashboard_title')}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeOverlay} />
          <Sparkles size={24} color="#fff" style={styles.sparkleIcon} />
          <Text style={styles.welcomeTitle}>{t('games.train_mind')}</Text>
          <Text style={styles.welcomeSub}>{t('games.train_sub')}</Text>
        </View>

        <Text style={styles.sectionTitle}>{t('games.select_game')}</Text>

        {/* Games List */}
        <View style={styles.gamesList}>
          {games.map((game) => {
            const Icon = GAME_ICON_MAP[game.icon] ?? Brain;
            return (
              <TouchableOpacity
                key={game.id}
                style={[styles.gameCard, !game.enabled && styles.disabledCard]}
                disabled={!game.enabled}
                onPress={() => game.enabled && handleNavigate(game.route)}
              >
                <View style={[styles.iconContainer, { backgroundColor: game.enabled ? game.bg : '#94a3b8' }]}>
                  <Icon size={28} color="#fff" />
                </View>
                <View style={styles.gameInfo}>
                  <Text style={styles.gameTitle}>{game.title}</Text>
                  <Text style={styles.gameDescription}>{game.description}</Text>
                  <Text style={[styles.gameStats, { color: game.enabled ? game.bg : '#94a3b8' }]}>
                    {game.stats}
                  </Text>
                </View>
                <View style={styles.actionColumn}>
                  {game.enabled ? (
                    <ChevronRight size={20} color="#94a3b8" />
                  ) : (
                    <Lock size={18} color="#94a3b8" />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
