import React from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, Animated,
} from 'react-native';
import { Stack } from 'expo-router';
import { ArrowLeft, CheckCircle2, XCircle, RefreshCw, Trophy } from 'lucide-react-native';
import { useMatchingGame } from './useMatchingGame';
import { matchingStyles as styles } from './styles';

export default function MatchingGame() {
  const {
    t, isAr, gameItems, currentIndex, score,
    selectedCategory, showFeedback, isCorrect, gameOver,
    fadeAnim, handleChoice, shuffleItems, currentItem, router,
  } = useMatchingGame();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('games.matching_title')}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={shuffleItems}>
          <RefreshCw size={18} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${((currentIndex + (showFeedback ? 1 : 0)) / (gameItems.length || 1)) * 100}%` },
            ]}
          />
        </View>
        <View style={styles.statsRow}>
          <Text style={styles.statsText}>
            {t('games.score')} <Text style={styles.boldText}>{score}</Text>
          </Text>
          <Text style={styles.statsText}>{currentIndex + 1} / {gameItems.length}</Text>
        </View>
      </View>

      {!gameOver && currentItem ? (
        <View style={styles.gameContainer}>
          <Text style={styles.instructions}>{t('games.instructions_matching')}</Text>

          {/* Item Card */}
          <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
            <Text style={styles.emoji}>{currentItem.emoji}</Text>
            <Text style={styles.itemName}>
              {isAr ? currentItem.nameAr : currentItem.nameEn}
            </Text>
            {showFeedback && (
              <View
                style={[
                  styles.feedbackOverlay,
                  { backgroundColor: isCorrect ? 'rgba(34,197,94,0.9)' : 'rgba(239,68,68,0.9)' },
                ]}
              >
                {isCorrect
                  ? <><CheckCircle2 size={48} color="#fff" /><Text style={styles.feedbackText}>+10</Text></>
                  : <><XCircle size={48} color="#fff" /><Text style={styles.feedbackText}>+0</Text></>
                }
              </View>
            )}
          </Animated.View>

          {/* Choice Buttons */}
          <View style={styles.choicesRow}>
            <TouchableOpacity
              style={[
                styles.choiceBtn,
                { backgroundColor: '#f0fdf4', borderColor: '#22c55e' },
                selectedCategory === 'healthy' && { backgroundColor: '#22c55e' },
              ]}
              onPress={() => handleChoice('healthy')}
              disabled={showFeedback}
            >
              <CheckCircle2 size={24} color={selectedCategory === 'healthy' ? '#fff' : '#22c55e'} />
              <Text style={[
                styles.choiceBtnText,
                { color: '#22c55e' },
                selectedCategory === 'healthy' && { color: '#fff' },
              ]}>
                {isAr ? 'صحي' : 'Healthy'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.choiceBtn,
                { backgroundColor: '#fff1f2', borderColor: '#ef4444' },
                selectedCategory === 'unhealthy' && { backgroundColor: '#ef4444' },
              ]}
              onPress={() => handleChoice('unhealthy')}
              disabled={showFeedback}
            >
              <XCircle size={24} color={selectedCategory === 'unhealthy' ? '#fff' : '#ef4444'} />
              <Text style={[
                styles.choiceBtnText,
                { color: '#ef4444' },
                selectedCategory === 'unhealthy' && { color: '#fff' },
              ]}>
                {isAr ? 'غير صحي' : 'Unhealthy'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* Game Over */
        <View style={styles.victoryScreen}>
          <Trophy size={80} color="#eab308" />
          <Text style={styles.victoryTitle}>{t('games.congrats')}</Text>
          <Text style={styles.victorySub}>{t('games.victory_sub')}</Text>

          <View style={styles.victoryStatsCard}>
            <View style={styles.victoryStatItem}>
              <Text style={styles.victoryStatLabel}>{t('games.final_score')}</Text>
              <Text style={styles.victoryStatVal}>{score}</Text>
            </View>
            <View style={styles.victoryStatItem}>
              <Text style={styles.victoryStatLabel}>{isAr ? 'الدقة' : 'ACCURACY'}</Text>
              <Text style={[styles.victoryStatVal, { color: '#22c55e' }]}>
                {((score / (gameItems.length * 10)) * 100).toFixed(0)}%
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.actionBtn} onPress={shuffleItems}>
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
