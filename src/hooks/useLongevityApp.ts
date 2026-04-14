import { useState } from 'react';
import { AppState, AppActions } from '../types';

export const useLongevityApp = (totalSteps: number): [AppState, AppActions] => {
  const [activeTab, setActiveTab] = useState(1);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus(id);
      setTimeout(() => setCopyStatus(null), 2000);
    } catch (err) {
      console.error('Kopyalama başarısız:', err);
    }
  };

  const nextStep = () => {
    setActiveTab((prev) => Math.min(totalSteps, prev + 1));
  };

  const prevStep = () => {
    setActiveTab((prev) => Math.max(1, prev - 1));
  };

  return [
    { activeTab, copyStatus },
    { setActiveTab, handleCopy, nextStep, prevStep }
  ];
};
