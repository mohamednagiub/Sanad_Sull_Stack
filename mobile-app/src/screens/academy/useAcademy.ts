import { useState } from 'react';
import { useRouter } from 'expo-router';

export function useAcademy() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'encyclopedia' | 'tips' | 'courses'>('encyclopedia');
  const [selectedCase, setSelectedCase] = useState<any>(null);

  const handleCaseSelect = (item: any) => {
    setSelectedCase(item);
  };

  const handleTabSelect = (tab: 'encyclopedia' | 'tips' | 'courses') => {
    setActiveTab(tab);
    setSelectedCase(null);
  };

  return {
    router,
    activeTab,
    selectedCase,
    setSelectedCase,
    handleCaseSelect,
    handleTabSelect,
  };
}
