import { useState, useEffect } from 'react';
import { Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

const EMOJIS = ['🧠', '🩺', '💊', '🍎', '🧬', '🧪', '🩹', '❤️'];

export const GRID_SIZE = 4;
export const CARD_SIZE = (Dimensions.get('window').width - 40 - 24) / GRID_SIZE;

export interface MemoryCard {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export function useMemoryGame() {
  const { t } = useTranslation();
  const router = useRouter();

  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const initGame = () => {
    const duplicated = [...EMOJIS, ...EMOJIS];
    const shuffled = duplicated
      .map((emoji, idx) => ({ id: idx, emoji, isFlipped: false, isMatched: false }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setSelectedIndices([]);
    setMoves(0);
    setMatches(0);
    setSeconds(0);
    setIsGameOver(false);
    setHasStarted(false);
  };

  useEffect(() => { initGame(); }, []);

  // Timer
  useEffect(() => {
    let interval: any;
    if (hasStarted && !isGameOver) {
      interval = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [hasStarted, isGameOver]);

  const handleCardPress = async (index: number) => {
    if (!hasStarted) setHasStarted(true);
    if (
      cards[index].isFlipped ||
      cards[index].isMatched ||
      selectedIndices.length >= 2 ||
      selectedIndices.includes(index)
    ) return;

    try {
      const Haptics = require('expo-haptics');
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (_) {}

    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = nextSelected;

      if (cards[firstIdx].emoji === cards[secondIdx].emoji) {
        setTimeout(async () => {
          updatedCards[firstIdx].isMatched = true;
          updatedCards[secondIdx].isMatched = true;
          setCards([...updatedCards]);
          setSelectedIndices([]);
          setMatches((prev) => {
            const next = prev + 1;
            if (next === EMOJIS.length) setIsGameOver(true);
            return next;
          });
          try {
            const Haptics = require('expo-haptics');
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          } catch (_) {}
        }, 300);
      } else {
        setTimeout(() => {
          updatedCards[firstIdx].isFlipped = false;
          updatedCards[secondIdx].isFlipped = false;
          setCards([...updatedCards]);
          setSelectedIndices([]);
        }, 1000);
      }
    }
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    t, cards, moves, matches, seconds, isGameOver,
    handleCardPress, initGame, formatTime, router,
  };
}
