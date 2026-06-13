// Word Puzzle Game Screen View
import React from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView,
  TextInput, ScrollView,
} from 'react-native';
import { Stack } from 'expo-router';
import { ArrowLeft, RefreshCw, Trophy, CheckCircle2 } from 'lucide-react-native';
import { usePuzzleGame } from './usePuzzleGame';
import { puzzleStyles as styles } from './styles';

export default function WordPuzzleGame() {
  const {
    t, isAr, wordsList, currentIndex, userInput, setUserInput,
    score, showHint, setShowHint, gameOver,
    handleCheckAnswer, initGame, currentWord, router,
  } = usePuzzleGame();

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('games.word_title')}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={initGame}>
          <RefreshCw size={18} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {!gameOver && currentWord ? (
        <ScrollView
          contentContainerStyle={styles.gameContainer}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.instructions}>
            {isAr
              ? 'قم بإعادة ترتيب الحروف لتكوين الكلمة الصحيحة:'
              : 'Rearrange the letters to form the correct word:'}
          </Text>

          {/* Scrambled Word Card */}
          <View style={styles.wordCard}>
            <Text style={styles.scrambledWord}>
              {(isAr ? currentWord.scrambledAr : currentWord.scrambledEn).split('').join('  ')}
            </Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <Text style={styles.statsText}>
              {t('games.score')} <Text style={styles.boldText}>{score}</Text>
            </Text>
            <Text style={styles.statsText}>{currentIndex + 1} / {wordsList.length}</Text>
          </View>

          {/* Hint */}
          <View style={styles.hintContainer}>
            {showHint ? (
              <View style={styles.hintBox}>
                <Text style={styles.hintText}>
                  💡 {isAr ? currentWord.hintAr : currentWord.hintEn}
                </Text>
              </View>
            ) : (
              <TouchableOpacity style={styles.hintBtn} onPress={() => setShowHint(true)}>
                <Text style={styles.hintBtnText}>
                  {isAr ? 'عرض تلميح 💡' : 'Show Hint 💡'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Input */}
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder={isAr ? 'اكتب إجابتك هنا...' : 'Type your answer here...'}
              value={userInput}
              onChangeText={setUserInput}
              autoCapitalize="characters"
              autoCorrect={false}
            />
          </View>

          {/* Check Button */}
          <TouchableOpacity style={styles.checkBtn} onPress={handleCheckAnswer}>
            <CheckCircle2 size={22} color="#fff" />
            <Text style={styles.checkBtnText}>
              {isAr ? 'تحقق من الإجابة' : 'Check Answer'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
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
          </View>

          <TouchableOpacity style={styles.actionBtn} onPress={initGame}>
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
