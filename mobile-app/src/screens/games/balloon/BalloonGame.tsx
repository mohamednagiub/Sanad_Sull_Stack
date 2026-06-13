// Balloon Pop Game Screen View
import React from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, Animated,
} from 'react-native';
import { Stack } from 'expo-router';
import { ArrowLeft, Play, Trophy } from 'lucide-react-native';
import { useBalloonGame } from './useBalloonGame';
import { balloonStyles as styles } from './styles';

export default function BalloonPopGame() {
  const {
    t, isAr, isPlaying, score, timeLeft, balloons, gameOver,
    startGame, popBalloon, router,
  } = useBalloonGame();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('games.balloon_title')}</Text>
        <View style={{ width: 40 }} />
      </View>

      {!isPlaying && !gameOver ? (
        /* Intro Screen */
        <View style={styles.introScreen}>
          <Text style={styles.introEmoji}>🎈</Text>
          <Text style={styles.introTitle}>{t('games.balloon_title')}</Text>
          <Text style={styles.introSub}>{t('games.balloon_sub')}</Text>
          <Text style={styles.instructions}>{t('games.instructions_balloon')}</Text>
          <TouchableOpacity style={styles.startBtn} onPress={startGame}>
            <Play size={22} color="#fff" fill="#fff" />
            <Text style={styles.startBtnText}>
              {isAr ? 'ابدأ اللعب' : 'Start Playing'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : isPlaying ? (
        /* Game Screen */
        <View style={styles.gameArea}>
          <View style={styles.balloonArea} pointerEvents="box-none">
            {balloons.map((balloon) => (
              <Animated.View
                key={balloon.id}
                style={[
                  styles.balloonContainer,
                  { left: balloon.x, transform: [{ translateY: balloon.yAnim }] },
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => popBalloon(balloon)}
                  style={[styles.balloon, { backgroundColor: balloon.color }]}
                >
                  <Text style={styles.balloonEmoji}>{balloon.emoji}</Text>
                </TouchableOpacity>
                <View style={styles.balloonString} />
              </Animated.View>
            ))}
          </View>

          {/* Stats Bar */}
          <View style={styles.statsBar}>
            <Text style={styles.statsText}>
              {t('games.score')} <Text style={styles.boldText}>{score}</Text>
            </Text>
            <Text style={styles.statsText}>
              ⏱️ <Text style={styles.boldText}>{timeLeft}s</Text>
            </Text>
          </View>
        </View>
      ) : (
        /* Game Over Screen */
        <View style={styles.victoryScreen}>
          <Trophy size={80} color="#eab308" />
          <Text style={styles.victoryTitle}>{t('games.game_over')}</Text>
          <Text style={styles.victorySub}>{t('games.victory_sub')}</Text>

          <View style={styles.victoryStatsCard}>
            <View style={styles.victoryStatItem}>
              <Text style={styles.victoryStatLabel}>{t('games.final_score')}</Text>
              <Text style={styles.victoryStatVal}>{score}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.actionBtn} onPress={startGame}>
            <Text style={styles.actionBtnText}>{t('games.play_again')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, styles.secondaryActionBtn]}
            onPress={() => router.back()}
          >
            <Text style={[styles.actionBtnText, styles.secondaryActionBtnText]}>
              {t('games.back_to_games')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
