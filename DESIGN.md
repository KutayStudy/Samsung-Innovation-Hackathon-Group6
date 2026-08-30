# Dijital Denge Asistanı - Tasarım Sistemi (DESIGN.md)

Bu doküman, uygulamanın UI/UX standartlarını, Tailwind CSS konfigürasyonunu ve bileşen hiyerarşisini belirler. Tüm geliştirmeler bu kurallara sadık kalınarak yapılmalıdır.

## 1. Design Tokens & Palette

### Temel Renk Paleti (Tailwind `colors`)
Projede Material Design 3 (MD3) renk sisteminden ilham alan özel bir palet kullanılmaktadır. Tailwind konfigürasyonuna eklenecek olan `colors` objesi şöyledir:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        // Primary
        "primary": "#336479",
        "on-primary": "#ffffff",
        "primary-container": "#a7d8f0",
        "on-primary-container": "#2d5f74",
        "primary-fixed": "#bde9ff",
        "primary-fixed-dim": "#9dcde5",
        "on-primary-fixed": "#001f2a",
        "on-primary-fixed-variant": "#164c60",
        "inverse-primary": "#9dcde5",
        
        // Secondary
        "secondary": "#5b5f61",
        "on-secondary": "#ffffff",
        "secondary-container": "#dde0e2",
        "on-secondary-container": "#5f6365",
        "secondary-fixed": "#e0e3e5",
        "secondary-fixed-dim": "#c4c7c9",
        "on-secondary-fixed": "#181c1e",
        "on-secondary-fixed-variant": "#434749",
        
        // Tertiary
        "tertiary": "#006689",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#96d9ff",
        "on-tertiary-container": "#006081",
        "tertiary-fixed": "#c2e8ff",
        "tertiary-fixed-dim": "#78d1ff",
        "on-tertiary-fixed": "#001e2c",
        "on-tertiary-fixed-variant": "#004d68",
        
        // Background & Surface
        "background": "#f8fafb",
        "on-background": "#191c1d",
        "surface": "#f8fafb",
        "on-surface": "#191c1d",
        "surface-variant": "#e0e3e4",
        "on-surface-variant": "#41484c",
        "surface-dim": "#d8dadb",
        "surface-bright": "#f8fafb",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f4f5",
        "surface-container": "#eceeef",
        "surface-container-high": "#e6e8e9",
        "surface-container-highest": "#e0e3e4",
        "inverse-surface": "#2d3132",
        "inverse-on-surface": "#eff1f2",
        "surface-tint": "#336479",
        
        // Error / Validation
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        
        // Outline
        "outline": "#71787c",
        "outline-variant": "#c0c7cc"
      }
    }
  }
}
```

## 2. Tipografi & Spacing

### Font Ailesi
- **Ana Font:** `Manrope` (Google Fonts)

### Tipografi Hiyerarşisi (`fontSize`)
- **h1:** `26px`, line-height: `34px`, letter-spacing: `-0.02em`, weight: `600` (Sayfa ve Ana Başlıklar)
- **h1-mobile:** `22px`, line-height: `28px`, weight: `600` (Mobil Başlıklar)
- **section-title:** `18px`, line-height: `24px`, weight: `600` (Kart ve Bölüm Başlıkları)
- **body:** `15px`, line-height: `22px`, weight: `400` (Genel Metinler, Input içleri)
- **caption:** `13px`, line-height: `18px`, weight: `400` (Küçük metinler, etiketler)

### Boşluk Sistemi (`spacing`)
- `xs`: 4px
- `sm`: 8px
- `unit`: 4px
- `md`: 16px
- `lg`: 24px
- `gutter`: 20px
- `container-padding`: 32px
- `xl`: 40px

### Border Radius
- `DEFAULT`: 0.25rem (4px)
- `lg`: 0.5rem (8px) - (Inputlar, butonlar)
- `xl`: 0.75rem (12px)
- Kartlar için özel kullanımlar: `rounded-2xl` (16px), `rounded-[20px]`, `rounded-[2rem]` (32px)
- Tam yuvarlak elemanlar: `rounded-full`

---

## 3. Bileşen Hiyerarşisi (Component Breakdown)

### 3.1. Layout & Header
- **Sidebar (Aside):** Sabit (`fixed`), 72px (18rem/288px) genişlik. İçerisinde navigasyon menüsü (`Girdi`, `Yansıma`). Aktif state `bg-primary-container text-on-primary-container` class'ları alır.
- **Header:** Üstte sabit (`fixed top-0`), 64px yükseklik, arkaplanı `bg-background/80 backdrop-blur-xl`. Profil ve bildirim butonları içerir.
- **Main:** İçerik alanı `max-w-[1100px]` ve ortalanmış (`mx-auto`), kenarlardan `px-container-padding` boşluklu.

### 3.2. Form Alanları (Girdi Ekranı)
- **Hero Alanı & İsim Girişi:** 
  - "Sana nasıl hitap edelim?" inputu: Focus olduğunda `shadow`, `ring` ve yeşil check (`check_circle`) ikonu belirir. Yanında nefes animasyonlu (pulse) bir dekoratif SVG illüstrasyonu.
- **Dinamik Aktivite Giriş Satırları:**
  - Kapsayıcı: `bg-surface-container-lowest rounded-[2rem] p-container-padding`.
  - Kartlar (Satırlar): `bg-background rounded-2xl p-lg`. Üzerine gelindiğinde (hover): `hover:shadow-md hover:bg-surface-container-lowest`. Silme butonu hover durumunda görünür olur.
  - Alanlar (Grid): Uygulama Adı, Harcanan Süre, Ne Yaptın? Input focus efekti: `focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/30`.
- **Günün Bağlamı (Context):**
  - Textarea: `bg-background p-lg rounded-xl`, focus efekti mevcut.
  - Duygu Hapları (Mood Pills): Seçili olmayanlar `bg-secondary-container/50`, seçili olanlar (tıklandığında) `bg-primary-container text-on-primary-container`.

### 3.3. Yansıma (AI Sonuç) Ekranı
- **Welcome Card:** `bg-primary-container rounded-[20px] p-[32px]`. Arkada absolute konumlu, blur (3xl/2xl) verilmiş dekoratif daireler.
- **Alışkanlık Kalıpları (Habits):** `bg-surface-container-lowest rounded-[20px]`. İkon `bg-surface-container` içinde. Liste elemanlarının başında hover olunca büyüyen ufak daireler (`w-2 h-2`).
- **Olası Tetikleyiciler (Triggers):** Hata/uyarı temalı (`error`, `error-container`). Tetikleyici maddeler kendi içinde satırlar (`bg-surface rounded-xl`), hover olunca renk değiştiren `arrow_right_alt` oku içerir.
- **Farkındalık Soruları (Reflection):** `bg-primary-container` arkaplan. Sorular numara ikonlu (örn "1", "2") kapsayıcılar içinde sunulur. Yanlarında "Yeni Bir Gün Değerlendir" aksiyon butonu bulunur (hover olunca rotasyon efekti olan).

---

## 4. State Yönetimi ve UI Davranışları

### 4.1. Input State
- **Boş Durum:** Inputların arka planı `bg-surface-container-low`, placeholder renkleri saydam `on-surface-variant/50`.
- **Focus Durumu:** Input zemin rengi `bg-surface-container-lowest`'a döner, hafif bir gölge ve `ring-1 ring-primary/30` kazanır. Transition ile (0.3s) yavaş geçiş.
- **Doldurulmuş Durum (Valid):** Özellikle profil adı inputunda, içine yazı girildiğinde "check" ikonu `opacity-100` olur ve input kenarlığı kalınlaşır (`ring-2`).

### 4.2. Loading State (Aksiyon Butonu)
- **Normal Durum:** Buton `bg-primary-container text-on-primary-container`. "Yansımayı Gör" metni ve sağ ok ikonu içerir. Hover yapıldığında buton hafif yukarı kalkar (`-translate-y-1`) ve ok sağa kayar (`translate-x-1`).
- **Yükleniyor (Loading):** 
  - Buton tıklatıldıktan sonra metin "Analiz Ediliyor..." gibi bir ifadeye dönmeli.
  - İkon yerine dönen bir spinner (Örn: `animate-spin` class'lı bir SVG veya Material Symbol `sync`) gelmelidir.
  - Buton tıklanabilirliği kapatılmalı (`disabled:opacity-70 disabled:cursor-not-allowed`).

### 4.3. Result State (AI JSON Render Görünümü)
- Yansıma Ekranı, Gemini AI'dan dönecek yapılandırılmış JSON verisi üzerinden doldurulacaktır.
- Beklenen JSON Yapısı (Konsept):
  ```json
  {
    "patterns": ["Sabah saatlerinde sosyal medya kullanımı yoğunlaşıyor...", "..."],
    "triggers": [
      { "context": "Stresli anlar", "action": "Haber akışında kaybolma" },
      { "context": "Yorgunluk", "action": "Pasif video izleme" }
    ],
    "reflections": [
      "Bu alışkanlıkları değiştirmek için bugün atabileceğin en küçük adım ne olurdu?",
      "Ekransız geçirdiğin 10 dakika sana ne hissettirirdi?"
    ]
  }
  ```
- Bu JSON, Ekran 2'de tanımlı olan Alışkanlık Kalıpları, Olası Tetikleyiciler ve Farkındalık Soruları kartlarına dinamik map() foksiyonları ile basılmalıdır. Herhangi bir veri boş gelirse ilgili kart gizlenmeli veya empty state gösterilmelidir.
