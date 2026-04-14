import { ReactNode } from 'react';
import { 
  Zap, 
  Calendar, 
  User, 
  Activity, 
  Coffee, 
  Leaf, 
  LineChart, 
  RefreshCw 
} from 'lucide-react';
import { Step } from './types';
import React from 'react'; // For JSX in constants if needed, though we'll use components

// Note: Icons are passed as components to be rendered
export const STEPS_DATA: Step[] = [
  {
    id: 1,
    name: "Kayıt",
    title: "🚀 Longevity Guide GPT'ye Kayıt",
    icon: React.createElement(Zap, { className: "w-4 h-4" }),
    link: "https://chatgpt.com/g/g-GKsuaDZUU-longevity-guide",
  },
  {
    id: 2,
    name: "Tablo",
    title: "📝 Günlük Beslenme Tablosu Oluşturma",
    icon: React.createElement(Calendar, { className: "w-4 h-4" }),
    prompts: [
      {
        id: "step2-p1",
        title: "Günlük Plan Tablosu",
        targetGpt: "Longevity Guide",
        content: `📅 Günlük Aktivite & Beslenme Tablosu – 11.04.2026 (Cumartesi)

🎯 Amaç: Yağ yakımı • IF uyumu • Düşük insülin • Kas korunumu • Ödem azaltma • Enerji yönetimi

🕐 Saat, 📝 Öğün / Aktivite, İçerik (kalem kalem), 💬 Notlar & Hedefler, 🔥 Kalori (yaklaşık), 💪 Protein

Burada tablo olarak yazar mısın?

📋 Aktivite İçerik Detayı sütununda 🥚 1 yumurta -> 🥚 1 yumurta (70 kalori) gibi düzenler misin?`
      }
    ]
  },
  {
    id: 3,
    name: "Bilgi Gir",
    title: "📋 Kendi Bilgilerinizi Girin",
    icon: React.createElement(User, { className: "w-4 h-4" }),
    prompts: [
      {
        id: "step3-p1",
        title: "Günlük Veri Girişi",
        targetGpt: "Longevity Guide",
        note: "Boşlukları kendi bilgilerinizle doldurun",
        content: `Bugünkü bilgilerim:

Dün akşam saat _____ de yattım
Bu sabah saat _____ de kalktım

Yediklerim:
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)
___:___ - (ne yediyseniz yazın)`
      }
    ]
  },
  {
    id: 4,
    name: "Analiz",
    title: "🌙 Gün Kapanışı Analizi (6 Metrik)",
    icon: React.createElement(Activity, { className: "w-4 h-4" }),
    prompts: [
      {
        id: "step4-p1",
        title: "Kapsamlı Gün Sonu Analizi",
        targetGpt: "Longevity Guide",
        content: `Bugünkü tüm yediklerimi ve aktivitelerimi analiz et.

Şu başlıklarda değerlendirme yap:

⏳ IF (Intermittent Fasting) Analizi
- Yeme pencereme uydum mu?
- Oruç saatlerinde kural dışı bir şey yedim/içtim mi?
- IF skorum kaç?

🍭 Glisemik Yük Değerlendirmesi
- Bugün kan şekerimi ne kadar yükselttim?
- Yüksek glisemik indeksli ne tükettim?
- İnsülin direnci açısından durum nedir?

🧬 Longevity Uyumluluk Puanı
- Bugün hücre yenilenmesine katkı sağladım mı?
- Anti-aging besinler tükettim mi?
- Oksidatif stres yaratan ne yedim?

🎯 Genel Longevity Skoru (100 üzerinden)
- Tüm faktörleri değerlendirerek puan ver
- Güçlü yönlerim neler?
- Zayıf yönlerim neler?

📉 Kilo Yorumu (çok önemli)
- Bugünkü beslenme kilo hedefime uygun mu?
- Kalori açığı/fazlası var mı?
- Yarın ne yapmalıyım?

🧠 Günün Özeti (net ve dürüst)
- Bugün genel olarak nasıl geçti?
- En büyük başarım ne?
- En büyük hatam ne?
- Yarın için 1 öncelikli hedef`
      }
    ]
  },
  {
    id: 5,
    name: "IF Sorgu",
    title: "🍫 IF Analizi ve Yiyecek Sorguları",
    icon: React.createElement(Coffee, { className: "w-4 h-4" }),
    info: {
      text: `🟢 YEME PENCERESİ İÇİNDE (örn: 09:00-17:00 veya 12:00-20:00)
   → Kola, çerez, boza bile tüketseniz IF BOZULMAZ!

🔴 YEME PENCERESİ DIŞINDA
   → Sadece su, sade çay, sade kahve`,
      type: 'green'
    },
    prompts: [
      {
        id: "step5-p1",
        title: "Günlük Plan Sorgusu",
        content: `Bugün (___/___/2026) IF ve longevity için ne yapayım?`
      },
      {
        id: "step5-p2",
        title: "Çerez Analizi",
        content: `Çerez yemek istiyorum.
IF için analiz eder misin?`
      },
      {
        id: "step5-p3",
        title: "Kola Analizi",
        content: `Kola içmek istiyorum.
IF için analiz eder misin?`
      },
      {
        id: "step5-p4",
        title: "Boza Analizi",
        content: `Boza içmek istiyorum.
IF için analiz eder misin?`
      }
    ]
  },
  {
    id: 6,
    name: "İlkeler",
    title: "🌿 Longevity'nin 11 Temel İlkesi",
    icon: React.createElement(Leaf, { className: "w-4 h-4" }),
    link: "https://www.instagram.com/longevity.story/",
  },
  {
    id: 7,
    name: "Grafik",
    title: "📊 Kilo Takip Grafiği (MS Project Pro)",
    icon: React.createElement(LineChart, { className: "w-4 h-4" }),
    link: "https://chatgpt.com/g/g-SZqNg3QPk-msproject-pro",
    prompts: [
      {
        id: "step7-p1",
        title: "Grafik Şablonu",
        targetGpt: "MS Project Pro",
        content: `Benim için burada bir kilo takip grafiği oluştur.

📊 GRAFİK ÖZELLİKLERİ:
- Çizgi grafik (Line Chart) olsun

📈 VERİ YAPISI:
- Başlangıç kilosu: {XX,X} kg
- Hedef: Haftalık 0.5 kg kayıp
- Süre: 24 hafta (168 gün)
- Başlangıç tarihi: XX Nisan 2026

📉 İKİ ÇİZGİ OLACAK:
1. Planlanan Kilo (Mavi çizgi): XX kg'dan başlayıp her hafta 0.5 kg düşen düz çizgi
2. Gerçekleşen Kilo (Kırmızı çizgi): Günlük tartı değerleri, noktalarla
   - XX Nisan 2026: XX.X kg
   - Her noktanın yanında değeri yazsın (örn: XX.X kg)

📅 EK ÖZELLİKLER:
- Her 2 haftada (14 günde) bir dikey kesikli kırmızı çizgi (diyetisyen randevusu)
- Y ekseni: XX-XX kg arası
- X ekseni: Tarihler
- Başlık: "24 Haftalık Kilo Takibi - Güncel Gerçekleşen Tartılar"
- Türkçe etiketler

Bugün XX.XX.2026 itibariyle kilo takibine başladık.`
      },
      {
        id: "step7-p2",
        title: "Örnek (Dolu Hali)",
        targetGpt: "MS Project Pro",
        content: `Benim için burada bir kilo takip grafiği oluştur.

📊 GRAFİK ÖZELLİKLERİ:
- Çizgi grafik (Line Chart) olsun

📈 VERİ YAPISI:
- Başlangıç kilosu: 99,9 kg
- Hedef: Haftalık 0.5 kg kayıp
- Süre: 24 hafta (168 gün)
- Başlangıç tarihi: 11 Nisan 2026

📉 İKİ ÇİZGİ OLACAK:
1. Planlanan Kilo (Mavi çizgi): 100 kg'dan başlayıp her hafta 0.5 kg düşen düz çizgi
2. Gerçekleşen Kilo (Kırmızı çizgi): Günlük tartı değerleri, noktalarla
   - 11 Nisan 2026: 99.9 kg
   - Her noktanın yanında değeri yazsın (örn: 99.9 kg)

📅 EK ÖZELLİKLER:
- Her 2 haftada (14 günde) bir dikey kesikli kırmızı çizgi (diyetisyen randevusu)
- Y ekseni: 85-100 kg arası
- X ekseni: Tarihler
- Başlık: "24 Haftalık Kilo Takibi - Güncel Gerçekleşen Tartılar"
- Türkçe etiketler

Bugün 11.04.2026 itibariyle kilo takibine başladık.`
      }
    ]
  },
  {
    id: 8,
    name: "Ay Geçişi",
    title: "🔄 Ay Geçişi - Veri Taşıma",
    icon: React.createElement(RefreshCw, { className: "w-4 h-4" }),
    info: {
      text: "ChatGPT'nin belleği sınırlıdır. Her ay yeni bir sohbet açıp eski verileri taşımalısınız.",
      type: 'yellow'
    },
    prompts: [
      {
        id: "step8-p1",
        title: "Kilo Verileri",
        content: `GG.AA.YYYY – GG.AA.YYYY Tarih Günlük Değişim bilgilerini yazar mısın?`
      },
      {
        id: "step8-p2",
        title: "Tüm Oturum Analizi",
        content: `Tüm oturumu analiz eder misin?`
      },
      {
        id: "step8-p3",
        title: "Protein Tablosu",
        content: `GG.AA.YYYY – GG.AA.YYYY Tarih Bazlı Öğün & Protein Tablosu burada tablo olarak yazar mısın?`
      },
      {
        id: "step8-p4",
        title: "Uyku Tablosu",
        content: `GG.AA.YYYY – GG.AA.YYYY Tüm tarihleri, Tarih, öğün saatleri, uyku uyuma saatleri tablo olarak burada yazar mısın?`
      },
      {
        id: "step8-p5",
        title: "Yeni Sohbet Analizi",
        content: `Analiz eder misin?`
      }
    ]
  }
];
