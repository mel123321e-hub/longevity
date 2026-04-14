import { ReactNode } from 'react';

export interface PromptItem {
  id: string;
  title: string;
  content: string;
  targetGpt?: string;
  note?: string;
}

export interface InfoBox {
  text: string;
  type: 'green' | 'yellow' | 'blue';
}

export interface Step {
  id: number;
  name: string;
  title: string;
  icon: ReactNode;
  link?: string;
  prompts?: PromptItem[];
  info?: InfoBox;
  content?: ReactNode;
}

export interface AppState {
  activeTab: number;
  copyStatus: string | null;
}

export interface AppActions {
  setActiveTab: (id: number) => void;
  handleCopy: (text: string, id: string) => Promise<void>;
  nextStep: () => void;
  prevStep: () => void;
}
