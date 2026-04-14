export const Footer = () => (
  <footer className="mt-16 text-center">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      {[
        { name: "Longevity Guide", url: "https://chatgpt.com/g/g-GKsuaDZUU-longevity-guide" },
        { name: "MS Project Pro", url: "https://chatgpt.com/g/g-SZqNg3QPk-msproject-pro" },
        { name: "Instagram", url: "https://www.instagram.com/longevity.story/" },
        { name: "NotebookLM", url: "https://notebooklm.google.com/" }
      ].map((link, i) => (
        <a
          key={i}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 bg-white/5 border border-white/10 rounded-xl text-white/80 text-xs font-bold hover:bg-white/10 transition-all"
        >
          {link.name}
        </a>
      ))}
    </div>
    <div className="space-y-1">
      <p className="text-white/40 text-sm font-medium">
        Hazırlayan: <span className="text-gold">Cemil Aksel</span> | Üretken Yapay Zeka Eğitimi
      </p>
      <p className="text-white/20 text-[10px] uppercase tracking-widest">
        © 2026 Longevity Guide Prompt Koleksiyonu
      </p>
    </div>
  </footer>
);
