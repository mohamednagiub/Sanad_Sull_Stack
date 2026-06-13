// Memory Match Game Screen View
import React from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView,
  StatusBar, Modal,
} from 'react-native';
import { Stack } from 'expo-router';
import { ArrowLeft, RefreshCw, Trophy, Sparkles, Timer as TimerIcon } from 'lucide-react-native';
import { useMemoryGame, CARD_SIZE } from './useMemoryGame';
import { memoryStyles as styles } from './styles';

export default function MemoryGame() {
  const {
    t, cards, moves, matches, seconds, isGameOver,
    handleCardPress, initGame, formatTime, router,
  } = useMemoryGame();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('games.memory_title')}</Text>
        <TouchableOpacity style={styles.resetBtn} onPress={initGame}>
          <RefreshCw size={18} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {/* Stats Bar */}
      <View style={styles.statsBar}>
        <View style={styles.statBox}>
          <TimerIcon size={16} color="#0ea5e9" />
          <Text style={styles.statLabel}>{t('games.time')}</Text>
          <Text style={styles.statValue}>{formatTime(seconds)}</Text>
        </View>
        <View style={styles.statBox}>
          <Trophy size={16} color="#f97316" />
          <Text style={styles.statLabel}>{t('games.moves')}</Text>
          <Text style={styles.statValue}>{moves}</Text>
        </View>
        <View style={styles.statBox}>
          <Sparkles size={16} color="#22c55e" />
          <Text style={styles.statLabel}>{t('games.matched')}</Text>
          <Text style={styles.statValue}>{matches}/8</Text>
        </View>
      </View>

      {/* Game Grid */}
      <View style={styles.gridContainer}>
        <View style={styles.grid}>
          {cards.map((card, index) => {
            const showContent = card.isFlipped || card.isMatched;
            return (
              <TouchableOpacity
                key={card.id}
                style={[
                  styles.card,
                  { width: CARD_SIZE, height: CARD_SIZE },
                  showContent ? styles.cardFlipped : styles.cardBack,
                  card.isMatched && styles.cardMatched,
                ]}
                onPress={() => handleCardPress(index)}
                activeOpacity={0.8}
              >
                {showContent ? (
                  <Text style={styles.emojiText}>{card.emoji}</Text>
                ) : (
                  <View style={styles.cardCoverPattern} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Instructions */}
      <View style={styles.instructionContainer}>
        <Text style={styles.instructionText}>{t('games.instructions')}</Text>
      </View>

      {/* Victory Modal */}
      <Modal visible={isGameOver} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.victoryCard}>
            <Sparkles size={48} color="#f97316" style={{ alignSelf: 'center', marginBottom: 16 }} />
            <Text style={styles.victoryTitle}>{t('games.congrats')}</Text>
            <Text style={styles.victorySubtitle}>{t('games.victory_sub')}</Text>

            <View style={styles.victoryStats}>
              <View style={styles.victoryStatItem}>
                <Text style={styles.victoryStatLabel}>{t('games.time_taken')}</Text>
                <Text style={styles.victoryStatValue}>{formatTime(seconds)}</Text>
              </View>
              <View style={styles.victoryStatItem}>
                <Text style={styles.victoryStatLabel}>{t('games.total_moves')}</Text>
                <Text style={styles.victoryStatValue}>{moves}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.modalPlayAgainBtn} onPress={initGame}>
              <Text style={styles.modalPlayAgainText}>{t('games.play_again')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalBackBtn}
              onPress={() => router.push('/games' as any)}
            >
              <Text style={styles.modalBackText}>{t('games.back_to_games')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
