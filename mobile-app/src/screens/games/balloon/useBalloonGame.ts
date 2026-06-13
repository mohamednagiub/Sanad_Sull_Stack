import { useState, useEffect, useRef } from 'react';
import { Dimensions, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface BalloonItem {
  id: number;
  x: number;
  yAnim: Animated.Value;
  emoji: string;
  isHealthy: boolean;
  color: string;
}

const BALLOON_ITEMS = [
  { emoji: '🥦', isHealthy: true, color: '#4ade80' },
  { emoji: '🍎', isHealthy: true, color: '#22c55e' },
  { emoji: '🥑', isHealthy: true, color: '#86efac' },
  { emoji: '🐟', isHealthy: true, color: '#38bdf8' },
  { emoji: '💧', isHealthy: true, color: '#60a5fa' },
  { emoji: '🍩', isHealthy: false, color: '#f87171' },
  { emoji: '🥤', isHealthy: false, color: '#fca5a5' },
  { emoji: '🍟', isHealthy: false, color: '#f97316' },
  { emoji: '🍬', isHealthy: false, color: '#f472b6' },
  { emoji: '🍔', isHealthy: false, color: '#ef4444' },
];

export function useBalloonGame() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isAr = i18n.language === 'ar';

  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [gameOver, setGameOver] = useState(false);

  const timerRef = useRef<any>(null);
  const balloonIntervalRef = useRef<any>(null);
  const nextId = useRef(0);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (balloonIntervalRef.current) clearInterval(balloonIntervalRef.current);
    };
  }, []);

  const spawnBalloon = () => {
    const item = BALLOON_ITEMS[Math.floor(Math.random() * BALLOON_ITEMS.length)];
    const xPos = Math.random() * (SCREEN_WIDTH - 90) + 10;
    const yAnim = new Animated.Value(SCREEN_HEIGHT);
    const id = nextId.current++;

    setBalloons((prev) => [
      ...prev,
      { id, x: xPos, yAnim, emoji: item.emoji, isHealthy: item.isHealthy, color: item.color },
    ]);

    Animated.timing(yAnim, {
      toValue: -120,
      duration: Math.random() * 2500 + 2500,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setBalloons((prev) => prev.filter((b) => b.id !== id));
    });
  };

  const endGame = () => {
    setIsPlaying(false);
    setGameOver(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (balloonIntervalRef.current) clearInterval(balloonIntervalRef.current);
  };

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(30);
    setBalloons([]);
    setGameOver(false);
    nextId.current = 0;

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) { endGame(); return 0; }
        return prev - 1;
      });
    }, 1000);

    if (balloonIntervalRef.current) clearInterval(balloonIntervalRef.current);
    balloonIntervalRef.current = setInterval(spawnBalloon, 900);
  };

  const popBalloon = (balloon: BalloonItem) => {
    if (!isPlaying) return;
    setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));
    if (balloon.isHealthy) {
      setScore((prev) => prev + 10);
    } else {
      setScore((prev) => Math.max(0, prev - 20));
    }
  };

  return {
    t, isAr, isPlaying, score, timeLeft, balloons, gameOver,
    startGame, popBalloon, router,
  };
}
