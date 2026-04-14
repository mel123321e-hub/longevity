import { Hospital } from 'lucide-react';

export const Header = () => (
  <header className="text-center mb-10">
    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4 backdrop-blur-sm border border-white/20">
      <Hospital className="w-10 h-10 text-gold" />
    </div>
    <h1 className="text-3xl md:text-4xl font-bold text-gold mb-2 tracking-tight">
      Longevity Guide - IF ve Kilo Takibi
    </h1>
    <p className="text-teal-50/80 text-lg font-medium">
      Prof. Dr. Müftüoğlu | Peakspan | 5 Altın Kural
    </p>
  </header>
);
