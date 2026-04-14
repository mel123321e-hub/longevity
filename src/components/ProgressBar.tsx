import { motion } from 'motion/react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar = ({ current, total }: ProgressBarProps) => (
  <div className="mb-8">
    <div className="flex justify-between items-center mb-2">
      <span className="text-white/60 text-sm font-medium">İlerleme Durumu</span>
      <span className="text-gold text-sm font-bold">Adım {current}/{total}</span>
    </div>
    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
      <motion.div 
        className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600"
        initial={{ width: 0 }}
        animate={{ width: `${(current / total) * 100}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
  </div>
);
