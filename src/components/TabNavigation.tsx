import { Step } from '../types';

interface TabNavigationProps {
  steps: Step[];
  activeTab: number;
  setActiveTab: (id: number) => void;
}

export const TabNavigation = ({ steps, activeTab, setActiveTab }: TabNavigationProps) => (
  <nav className="mb-8 overflow-x-auto hide-scrollbar flex space-x-2 pb-2">
    {steps.map((step) => (
      <button
        key={step.id}
        onClick={() => setActiveTab(step.id)}
        className={`flex-shrink-0 flex items-center px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
          activeTab === step.id 
            ? 'bg-gold text-teal-dark shadow-lg shadow-gold/20 scale-105' 
            : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
        }`}
      >
        <span className="mr-2">{step.icon}</span>
        {step.name}
      </button>
    ))}
  </nav>
);
