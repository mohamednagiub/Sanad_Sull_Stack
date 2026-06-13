import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';

const C = {
  primary: '#0ea5e9',
  secondary: '#f97316',
  purple: '#a855f7',
};

export function useGamesDashboard() {
  const { t } = useTranslation();
  const router = useRouter();

  const games = [
    {
      id: 'memory',
      title: t('games.memory_title'),
      description: t('games.memory_sub'),
      icon: 'Brain' as const,
      bg: C.primary,
      enabled: true,
      route: '/games/memory',
      stats: t('games.best_score'),
    },
    {
      id: 'puzzle',
      title: t('games.word_title'),
      description: t('games.word_sub'),
      icon: 'Gamepad' as const,
      bg: C.purple,
      enabled: true,
      route: '/games/puzzle',
      stats: t('games.coming_soon'),
    },
    {
      id: 'matching',
      title: t('games.matching_title'),
      description: t('games.matching_sub'),
      icon: 'Trophy' as const,
      bg: C.secondary,
      enabled: true,
      route: '/games/matching',
      stats: t('games.best_score_matching'),
    },
  ];

  const handleGoBack = () => router.back();
  const handleNavigate = (route: string) => router.push(route as any);

  return { t, games, handleGoBack, handleNavigate };
}
