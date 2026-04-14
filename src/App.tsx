/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  ExternalLink, 
  ChevronRight, 
  ChevronLeft 
} from 'lucide-react';

// Model & Types
import { STEPS_DATA } from './constants';

// Controller (Logic)
import { useLongevityApp } from './hooks/useLongevityApp';

// View (Components)
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { TabNavigation } from './components/TabNavigation';
import { StepContent } from './components/StepContent';
import { Footer } from './components/Footer';

export default function App() {
  const [state, actions] = useLongevityApp(STEPS_DATA.length);
  const { activeTab, copyStatus } = state;
  const { setActiveTab, handleCopy, nextStep, prevStep } = actions;

  const currentStep = STEPS_DATA.find(s => s.id === activeTab)!;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <Header />
      
      <ProgressBar current={activeTab} total={STEPS_DATA.length} />

      <TabNavigation 
        steps={STEPS_DATA} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/20"
          >
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-teal-dark flex items-center">
                  {currentStep.title}
                </h2>
                {currentStep.link && (
                  <a 
                    href={currentStep.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
                  >
                    GPT'ye Git <ExternalLink className="ml-1.5 w-4 h-4" />
                  </a>
                )}
              </div>

              <StepContent 
                step={currentStep} 
                copyStatus={copyStatus} 
                handleCopy={handleCopy} 
              />
            </div>

            {/* Navigation Buttons */}
            <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-between items-center">
              <button
                onClick={prevStep}
                disabled={activeTab === 1}
                className="flex items-center px-4 py-2 text-slate-600 font-bold disabled:opacity-30 transition-opacity"
              >
                <ChevronLeft className="mr-1 w-5 h-5" /> Geri
              </button>
              <button
                onClick={nextStep}
                disabled={activeTab === STEPS_DATA.length}
                className="flex items-center px-6 py-2 bg-teal-dark text-white rounded-xl font-bold disabled:opacity-30 transition-all hover:bg-teal-900 shadow-lg"
              >
                İleri <ChevronRight className="ml-1 w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
