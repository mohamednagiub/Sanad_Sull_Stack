import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

interface PuzzleWord {
  answerEn: string;
  answerAr: string;
  scrambledEn: string;
  scrambledAr: string;
  hintEn: string;
  hintAr: string;
}

const PUZZLE_WORDS: PuzzleWord[] = [
  { answerEn: 'HEALTH', answerAr: 'صحة', scrambledEn: 'HTLEAH', scrambledAr: 'حةص', hintEn: 'General well-being of body and mind', hintAr: 'الحالة العامة للجسم والعقل' },
  { answerEn: 'DOCTOR', answerAr: 'طبيب', scrambledEn: 'OTCORD', scrambledAr: 'بيبط', hintEn: 'A qualified practitioner of medicine', hintAr: 'ممارس مؤهل لمهنة الطب' },
  { answerEn: 'NURSE', answerAr: 'ممرض', scrambledEn: 'URSNE', scrambledAr: 'ضرمم', hintEn: 'A person trained to care for the sick', hintAr: 'شخص مدرب لرعاية المرضى' },
  { answerEn: 'HEART', answerAr: 'قلب', scrambledEn: 'ERATH', scrambledAr: 'بلق', hintEn: 'Organ that pumps blood', hintAr: 'العضو الذي يضخ الدم في الجسم' },
  { answerEn: 'WATER', answerAr: 'ماء', scrambledEn: 'TAREW', scrambledAr: 'امء', hintEn: 'Drink 2 liters of this daily', hintAr: 'ينصح بشرب ٢ لتر منه يومياً' },
  { answerEn: 'SLEEP', answerAr: 'نوم', scrambledEn: 'LEPSE', scrambledAr: 'مون', hintEn: 'Essential for brain rest (7-8 hours)', hintAr: 'أساسي لراحة الدماغ والجسم' },
];

export function usePuzzleGame() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isAr = i18n.language === 'ar';

  const [wordsList, setWordsList] = useState<PuzzleWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => { initGame(); }, []);

  const initGame = () => {
    setWordsList([...PUZZLE_WORDS].sort(() => 0.5 - Math.random()));
    setCurrentIndex(0);
    setUserInput('');
    setScore(0);
    setShowHint(false);
    setGameOver(false);
  };

  const handleCheckAnswer = () => {
    const current = wordsList[currentIndex];
    const correctAnswer = isAr ? current.answerAr : current.answerEn;

    if (userInput.trim().toUpperCase() === correctAnswer.toUpperCase()) {
      setScore((prev) => prev + 20);

      if (currentIndex < wordsList.length - 1) {
        Alert.alert(
          isAr ? 'إجابة صحيحة! 🎉' : 'Correct! 🎉',
          isAr ? '+20 نقطة' : '+20 Points',
          [{
            text: isAr ? 'الكلمة التالية' : 'Next Word',
            onPress: () => {
              setCurrentIndex((prev) => prev + 1);
              setUserInput('');
              setShowHint(false);
            },
          }],
        );
      } else {
        setGameOver(true);
      }
    } else {
      Alert.alert(
        isAr ? 'إجابة خاطئة ❌' : 'Incorrect ❌',
        isAr ? 'حاول مجدداً وترتيب الحروف بشكل صحيح.' : 'Try again and arrange letters correctly.',
      );
    }
  };

  const currentWord = wordsList[currentIndex];

  return {
    t, isAr, wordsList, currentIndex, userInput, setUserInput,
    score, showHint, setShowHint, gameOver,
    handleCheckAnswer, initGame, currentWord, router,
  };
}
