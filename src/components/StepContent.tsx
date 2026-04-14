import { 
  Clipboard, 
  Check, 
  ExternalLink, 
  BookOpen, 
  Zap, 
  Instagram 
} from 'lucide-react';
import { Step } from '../types';

interface StepContentProps {
  step: Step;
  copyStatus: string | null;
  handleCopy: (text: string, id: string) => void;
}

export const StepContent = ({ step, copyStatus, handleCopy }: StepContentProps) => {
  // Special content for Step 1 (Kayıt)
  if (step.id === 1) {
    return (
      <div className="space-y-4">
        <ol className="list-decimal list-inside space-y-2 text-slate-700">
          <li>ChatGPT hesabınıza giriş yapın.</li>
          <li>Gmail ile üye olma adımlarını tamamlayın.</li>
          <li>Aşağıdaki butona tıklayarak GPT'ye erişin.</li>
        </ol>
        <a 
          href="https://chatgpt.com/g/g-GKsuaDZUU-longevity-guide" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:from-emerald-600 hover:to-emerald-700 transition-all transform hover:scale-[1.02] active:scale-95"
        >
          Longevity Guide'a Git <ExternalLink className="ml-2 w-5 h-5" />
        </a>
      </div>
    );
  }

  // Special content for Step 6 (İlkeler)
  if (step.id === 6) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { icon: "🏃♂️", text: "Hareketli yaşam" },
            { icon: "💪", text: "Kas kütlesi" },
            { icon: "🛌", text: "Uyku kalitesi" },
            { icon: "❤️", text: "Kardiyorespiratuvar sağlık" },
            { icon: "🧠", text: "Duygusal sağlamlık" },
            { icon: "🤗", text: "Güçlü sosyal bağlar" },
            { icon: "💃🏻", text: "Stres yönetimi + iyimserlik" },
            { icon: "🥗", text: "Kişiye özgü beslenme + mikrobiyom" },
            { icon: "🌿", text: "Toksik yüklerin azaltılması" },
            { icon: "🌳", text: "Sirkadiyen ritim" },
            { icon: "💊", text: "Vitamin-mineral dengesi" }
          ].map((item, i) => (
            <div key={i} className="flex items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-xl mr-3">{item.icon}</span>
              <span className="text-slate-700 font-medium">{item.text}</span>
            </div>
          ))}
        </div>
        <a 
          href="https://www.instagram.com/longevity.story/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full py-3 px-6 bg-pink-600 text-white font-bold rounded-xl shadow-lg hover:bg-pink-700 transition-all"
        >
          Instagram'da Takip Et <Instagram className="ml-2 w-5 h-5" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Info Box */}
      {step.info && (
        <div className={`p-4 rounded-2xl border ${
          step.info.type === 'green' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' :
          step.info.type === 'yellow' ? 'bg-amber-50 border-amber-100 text-amber-800' :
          'bg-blue-50 border-blue-100 text-blue-800'
        }`}>
          <div className="flex items-start">
            <BookOpen className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
            <p className="text-sm font-medium whitespace-pre-line leading-relaxed">
              {step.info.text}
            </p>
          </div>
        </div>
      )}

      {/* Prompts */}
      {step.prompts && (
        <div className="space-y-6">
          {step.prompts.map((prompt) => (
            <div key={prompt.id} className="group">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                  {prompt.title}
                </h3>
                {prompt.targetGpt && (
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                    HEDEF: {prompt.targetGpt}
                  </span>
                )}
              </div>
              
              <div className="relative">
                <pre className="bg-slate-900 text-emerald-400 p-5 rounded-2xl overflow-x-auto text-sm font-mono leading-relaxed border border-slate-800 shadow-inner max-h-[300px] scrollbar-thin scrollbar-thumb-slate-700">
                  {prompt.content}
                </pre>
                
                <button
                  onClick={() => handleCopy(prompt.content, prompt.id)}
                  className={`absolute top-3 right-3 flex items-center px-3 py-1.5 rounded-lg font-bold text-xs transition-all ${
                    copyStatus === prompt.id 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-white/10 text-white/70 hover:bg-white/20 backdrop-blur-md'
                  }`}
                >
                  {copyStatus === prompt.id ? (
                    <><Check className="w-3.5 h-3.5 mr-1.5" /> Kopyalandı!</>
                  ) : (
                    <><Clipboard className="w-3.5 h-3.5 mr-1.5" /> Kopyala</>
                  )}
                </button>
              </div>
              
              {prompt.note && (
                <p className="mt-2 text-xs text-amber-600 font-medium italic">
                  * {prompt.note}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
