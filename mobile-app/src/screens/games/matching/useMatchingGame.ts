import { useState, useEffect, useCallback } from 'react';
import { Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

export interface MatchingItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: 'healthy' | 'unhealthy';
  emoji: string;
}

const ITEMS: MatchingItem[] = [
  { id: '1', nameEn: 'Apple', nameAr: 'تفاح', category: 'healthy', emoji: '🍎' },
  { id: '2', nameEn: 'Soda', nameAr: 'مشروب غازي', category: 'unhealthy', emoji: '🥤' },
  { id: '3', nameEn: 'Broccoli', nameAr: 'بروكلي', category: 'healthy', emoji: '🥦' },
  { id: '4', nameEn: 'Fast Food', nameAr: 'وجبة سريعة', category: 'unhealthy', emoji: '🍔' },
  { id: '5', nameEn: 'Water', nameAr: 'ماء', category: 'healthy', emoji: '💧' },
  { id: '6', nameEn: 'Donut', nameAr: 'دونات', category: 'unhealthy', emoji: '🍩' },
  { id: '7', nameEn: 'Fish', nameAr: 'سمك', category: 'healthy', emoji: '🐟' },
  { id: '8', nameEn: 'Candy', nameAr: 'حلوى', category: 'unhealthy', emoji: '🍬' },
  { id: '9', nameEn: 'Walking', nameAr: 'المشي', category: 'healthy', emoji: '🚶' },
  { id: '10', nameEn: 'Smoking', nameAr: 'التدخين', category: 'unhealthy', emoji: '🚬' },
];

export function useMatchingGame() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isAr = i18n.language === 'ar';

  const [gameItems, setGameItems] = useState<MatchingItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<'healthy' | 'unhealthy' | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(1));

  const shuffleItems = useCallback(() => {
    const shuffled = [...ITEMS].sort(() => 0.5 - Math.random());
    setGameItems(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setSelectedCategory(null);
    setShowFeedback(false);
    setGameOver(false);
    fadeAnim.setValue(1);
  }, [fadeAnim]);

  useEffect(() => {
    shuffleItems();
  }, [shuffleItems]);

  const handleChoice = (choice: 'healthy' | 'unhealthy') => {
    if (showFeedback || gameOver) return;
    setSelectedCategory(choice);
    const currentItem = gameItems[currentIndex];
    const correct = currentItem.category === choice;
    setIsCorrect(correct);
    if (correct) setScore((prev) => prev + 10);
    setShowFeedback(true);

    setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        if (currentIndex < gameItems.length - 1) {
          setCurrentIndex((prev) => prev + 1);
          setSelectedCategory(null);
          setShowFeedback(false);
          fadeAnim.setValue(1);
        } else {
          setGameOver(true);
        }
      });
    }, 1200);
  };

  const currentItem = gameItems[currentIndex];

  return {
    t, isAr, gameItems, currentIndex, score,
    selectedCategory, showFeedback, isCorrect, gameOver,
    fadeAnim, handleChoice, shuffleItems, currentItem, router,
  };
}
