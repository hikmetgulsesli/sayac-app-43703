# sayac-app-43703 — Ürün Gereksinimleri Dokümanı (PRD)

## 1. Genel Bakış

sayac-app-43703, kullanıcıların artırma, azaltma ve sıfırlama işlemleri yapabileceği basit bir sayaç uygulamasıdır. React + Vite + TypeScript + Tailwind CSS ile geliştirilmiş, tek sayfalı (SPA) bir web uygulamasıdır. Türkçe arayüze sahiptir ve masaüstü ile mobil tarayıcılarda sorunsuz çalışır. Hedef kitle: temel matematiksel sayma ihtiyacı olan son kullanıcılar, öğrenciler ve iş ortamlarında basit metrik takibi yapan profesyoneller.

---

## 2. Hedefler

1. Kullanıcı sayıyı 1 (bir) artırabilmeli.
2. Kullanıcı sayıyı 1 (bir) azaltabilmeli.
3. Kullanıcı sayıyı sıfırlayabilmeli.
4. Sayı negatif değere düşebilmeli (aşağı yönde sınır yok).
5. Sayı 0 ile 999.999 arasında kalabilmeli (yukarı yönde sınır).
6. Erişilebilir ve WCAG 2.1 AA uyumlu arayüz sunulmalı.
7. Mobil uyumlu (responsive) tasarım, 320px'den 1920px'e kadar.
8. İlk yükleme 2 saniyenin altında tamamlanmalı.
9. Klavye ile tam navigasyon desteği sağlanmalı.
10. localStorage ile sayı değeri kalıcı olarak saklanmalı.

---

## 3. Tech Stack Detayı

| Katman       | Seçim                                      |
|--------------|-------------------------------------------|
| Framework    | React 18.2+                               |
| Build Tool   | Vite 5.x                                  |
| Dil          | TypeScript 5.x                            |
| Styling      | Tailwind CSS 3.x                          |
| State Yönetimi | useState / useReducer (yerleşik React) |
| Storage      | localStorage                              |
| Routing      | Yok (tek sayfa, React Router gereksiz)    |
| Package Mgr  | npm                                       |

---

## 4. Fonksiyonel Gereksinimler

### 4.1 Sayıyı Artırma
- "Arttır" butonuna basıldığında sayaç değeri 1 artar.
- Maksimum değer olan 999.999'a ulaşılınca buton devre dışı kalır ve kullanıcıya Türkçe bilgi mesajı gösterilir: "Maksimum değere ulaştınız."
- Arttırma işlemi localStorage'a anlık olarak yansıtılır.

### 4.2 Sayıyı Azaltma
- "Azalt" butonuna basıldığında sayaç değeri 1 azalır.
- Negatif değerlere izin verilir; alt sınır yoktur.
- Negatif değere düşüldüğünde görsel bir uyarı rengi devreye girer (opsiyonel zıtlık).

### 4.3 Sayıyı Sıfırlama
- "Sıfırla" butonuna basıldığında sayaç değeri 0 olur.
- Onay gerektirmez; doğrudan sıfırlar.
- Sıfırlama işlemi localStorage'a anlık olarak yansıtılır.

### 4.4 Sayı Görüntüleme
- Sayaç değeri büyük, okunaklı font ile ekranda gösterilir.
- Değer değiştiğinde hafif bir animasyon (scale pulse) uygulanır.

### 4.5 Kalıcı Depolama (localStorage)
- Sayfa her yüklendiğinde son kaydedilen değer otomatik yüklenir.
- "sayac-deger" anahtarı altında integer değer saklanır.
- localStorage erişim hatası durumunda sessizce devam eder, hata konsola yazılır.

---

## 5. Veri Modeli

### Entity: Sayac (Counter)

| Alan      | Tip      | Açıklama                                      |
|-----------|----------|-----------------------------------------------|
| value     | number   | Sayaç değeri (integer), varsayılan: 0         |
| min       | number   | Minimum değer (sabit: -infinite)              |
| max       | number   | Maksimum değer (sabit: 999999)               |

### localStorage Şeması

```
Key: "sayac-deger"
Value: integer (string olarak saklanır, örn: "42")
```

---

## 6. UI/UX Gereksinimler

### 6.1 Design System

#### Aesthetic
- **Minimal** — temiz çizgiler, bol beyaz alan, sade tipografi

#### Renk Paleti

| Rol          | Hex Değeri  | Kullanım Alanı                      |
|--------------|-------------|--------------------------------------|
| Primary      | #2563EB     | Arttır butonu, vurgu                 |
| Secondary    | #64748B     | Azalt butonu, alt tonlar             |
| Background   | #F8FAFC     | Sayfa zemin                         |
| Surface      | #FFFFFF     | Kart, container zemin               |
| Text         | #0F172A     | Ana metin                           |
| Text Muted   | #64748B     | Yardımcı metin                      |
| Border       | #E2E8F0     | Çizgiler, ayırıcılar               |
| Success      | #10B981     | Başarı mesajları, sıfır göstergesi  |
| Error        | #EF4444     | Hata mesajları, maksimum uyarısı   |
| Warning      | #F59E0B     | Negatif değer uyarısı               |
| Focus Ring   | #2563EB40   | Klavye odak sarılığı (40% opak)     |

#### Tipografi

| Rol       | Font               | Ağırlık | Boyut       |
|-----------|--------------------|---------|-------------|
| Heading   | Inter              | 700     | 48px        |
| Body      | Inter              | 400     | 16px        |
| Button    | Inter              | 600     | 16px        |

#### Icon Library
- **Lucide React** — artı, eksi ve yeniden başlatma ikonları için

### 6.2 Spacing & Components

#### Spacing Scale (px)
4 / 8 / 16 / 24 / 32 / 48 / 64

#### Border Radius
- Container: 12px
- Button: 8px
- Input display: 8px

#### Shadow
- Kart gölgesi: `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)`

#### Buton Pattern
- Minimum touch hedefi: 44x44px
- Padding: 12px 24px
- Active state: scale(0.97) + koyu ton
- Focus state: 3px focus ring (#2563EB40)

---

## 7. Non-Functional Requirements

### 7.1 Performans
- İlk yükleme (Lighthouse): < 2 saniye (mobil 3G)
- Bundle size hedefi: < 100KB (gzipped)
- Interaction feedback: < 100ms

### 7.2 Erişilebilirlik (WCAG 2.1 AA)
- Tüm butonlarda `aria-label` mevcut
- Ekran okuyucu uyumlu: JAWS, NVDA, VoiceOver testleri pozitif
- Kontrast oranı: metin >= 4.5:1, büyük metin >= 3:1
- Focus state: tüm etkileşimli öğelerde görünür
- Touch hedefleri: >= 44x44px
- Klavye navigasyonu: Tab / Shift+Tab ile sıralı gezinme, Enter ile tetikleme

### 7.3 Tarayıcı Desteği
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- iOS Safari 14+, Android Chrome 90+
- Responsive: 320px (mobil) → 1920px (masaüstü)

---

## 8. Proje Yapısı

```
sayac-app-43703/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CounterDisplay.tsx    # Sayı gösterim bileşeni
│   │   ├── CounterControls.tsx  # Arttır/Azalt/Sıfırla butonları
│   │   └── Button.tsx            # Yeniden kullanılabilir buton
│   ├── hooks/
│   │   └── useCounter.ts         # Sayaç mantığı hook'u
│   ├── utils/
│   │   └── storage.ts            # localStorage yardımcı
│   ├── types/
│   │   └── index.ts              # TypeScript tipleri
│   ├── App.tsx                   # Ana uygulama bileşeni
│   ├── main.tsx                  # Vite giriş noktası
│   └── index.css                 # Tailwind yönergeleri
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

---

## 9. window.app State (testing/dogfood)

```typescript
window.app = {
  state: 'idle',         // idle | loading | success | error
  counter: 0,            // Mevcut sayaç değeri
  direction: 'up',        // up | down | reset
  lastAction: null,      // null | 'increment' | 'decrement' | 'reset'
  localStorageStatus: 'ok' // ok | error | unavailable
}
```

---

## 10. Ekranlar

| # | Ekran Adı     | Tür         | Açıklama                                              |
|---|---------------|-------------|------------------------------------------------------|
| 1 | Ana Sayfa     | dashboard   | Sayaç değeri + kontrol butonları tek kartta          |
| 2 | Maksimum Uyarı | modal      | Sayaç 999.999'e ulaşınca gösterilen bilgi modalı     |
| 3 | Sıfır Durumu  | empty-state | Sayaç sıfırlandığında gösterilen hafif başarı bildirimi |
