# Triple Gravity Horse Racing

Vue 3 + Vite ile geliştirilmiş, 6 turluk bir at yarışı şampiyonası simülatörü. Atları geliştirir, yarış programını oluşturur ve sezonu tamamlayıp şampiyonu belirlersiniz.

## Demo

- GitHub Pages (bu repo): https://osmcgrgenc.github.io/horce-race-vue/
- Alternatif yayın (manuel dist kopyası): https://osmcgrgenc.github.io/horce-race/

## Özellikler

- 20 atlık kadro, rastgele üretilen performans istatistikleri
- 6 yarışlık program ve canlı yarış simülasyonu
- Gelişim puanı (DP) ile istatistik geliştirme
- Tur bazlı sonuçlar ve genel şampiyon ekranı
- Mobil ve masaüstü uyumlu arayüz
- Responsive tasarım ve touch gesture desteği
- Accessibility (ARIA) desteği

## Teknoloji Stack

### Frontend Framework & Build
- **Vue 3.5.24** - Composition API ile modern component yapısı
- **Vite 7.2.4** - Hızlı build tool ve HMR (Hot Module Replacement) desteği
- **Vuex 4.0.2** - Merkezi state yönetimi

### Test & QA
- **Vitest 4.0.16** - Unit ve component testleri için
- **Playwright 1.48.2** - E2E (End-to-End) testleri
- **@vue/test-utils 2.4.6** - Vue component test utilities
- **jsdom 25.0.1** - DOM simülasyonu için test environment

### Stil ve Tasarım
- CSS Variables ile tema sistemi
- Responsive design (mobile-first yaklaşım)
- Custom CSS animasyonları ve transitions
- Glassmorphism efektleri

## Proje Mimarisi ve Design Patterns

### 1. State Management Pattern (Vuex)

Proje, Vuex ile merkezi state yönetimi kullanır. Bu pattern sayesinde:

- **State**: Uygulamanın tüm global durumu tek bir yerden yönetilir
  - `horses`: At listesi ve istatistikleri
  - `schedule`: Yarış programı
  - `currentRound`: Aktif tur bilgisi
  - `results`: Tur sonuçları
  - `isGenerated`, `isRunning`: Oyun durumu flagleri

- **Mutations**: State değişiklikleri sadece mutations üzerinden yapılır (synchronous)
  - `SET_HORSES`, `SET_SCHEDULE`: İlk veri yükleme
  - `UPDATE_HORSE_POSITION`: Yarış sırasında pozisyon güncelleme
  - `UPGRADE_STAT`: At istatistiklerini geliştirme
  - `ADD_POINTS`: Puan ekleme

- **Actions**: Asenkron işlemler ve business logic
  - `generateGameData`: Yeni oyun verileri oluşturma
  - `startNextRound`: Bir sonraki turu başlatma
  - `finishRound`: Tur sonuçlarını işleme ve puanlama

- **Getters**: Türetilmiş state'ler (computed state)
  - `currentRaceHorses`: Aktif turda yarışacak atları filtreleme

### 2. Component-Based Architecture

Vue 3 Composition API kullanılarak modüler component yapısı:

- **Container Components**: 
  - `App.vue`: Ana container, routing ve layout yönetimi
  - `ControlPanel.vue`: Oyun kontrolleri ve durum göstergeleri

- **Feature Components**:
  - `HorseList.vue`: At listesi ve filtreleme
  - `RaceTrack.vue`: Canlı yarış simülasyonu ve animasyonlar
  - `RaceSchedule.vue`: Yarış programı görünümü
  - `ResultsPanel.vue`: Sonuçlar ve puan tablosu

- **Modal Components**:
  - `HorseDetailPopup.vue`: At detay ve istatistik geliştirme
  - `ChampionshipCeremony.vue`: Şampiyonluk töreni modalı

Her component kendi scope'unda stil tanımları (scoped CSS) içerir ve Vuex store'dan sadece ihtiyaç duyduğu state'leri alır.

### 3. Factory Pattern

`src/utils/gameLogic.js` içinde factory fonksiyonları:

```javascript
generateHorses() // 20 at nesnesi oluşturur (rastgele istatistiklerle)
generateSchedule(horses) // 6 tur için yarış programı oluşturur
```

Bu pattern sayesinde:
- At ve program üretimi merkezi bir yerden yönetilir
- Test edilebilirlik artar
- Gelecekte farklı üretim stratejileri kolayca eklenebilir

### 4. Separation of Concerns

Kod organizasyonu katmanlara ayrılmıştır:

- **Presentation Layer** (`src/components/`): UI componentleri
- **Business Logic Layer** (`src/utils/gameLogic.js`): Oyun kuralları ve hesaplamalar
- **State Management Layer** (`src/store/index.js`): Veri yönetimi
- **Styling Layer** (`src/styles/main.css`): Global stiller ve tema

### 5. Reactive Programming Pattern

Vue 3'ün reaktif sistemi ile:
- `computed()` properties: State değişikliklerine otomatik tepki
- `watch()`: Belirli değişiklikleri gözleme
- `ref()` / `reactive()`: Reaktif veri yapıları

Örnek: `RaceTrack.vue` içinde `isRunning` değiştiğinde otomatik olarak yarış simülasyonu başlar.

## Kurulum

### Sistem Gereksinimleri

- **Node.js**: 18.x veya 20.x (önerilen: 20.x)
- **npm**: 9.x veya üzeri
- **Modern tarayıcı**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### Adım Adım Kurulum

1. **Projeyi klonlayın:**
```bash
git clone <repository-url>
cd horse-race
```

2. **Bağımlılıkları yükleyin:**
```bash
npm install
```

3. **Geliştirme sunucusunu başlatın:**
```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılacaktır (Vite default portu).

4. **Production build:**
```bash
npm run build
```

Build çıktısı `dist/` klasörüne oluşturulur.

5. **Production önizleme:**
```bash
npm run preview
```

Bu komut production build'i yerel olarak test etmenizi sağlar.

## Geliştirme Aşamaları

### Development Workflow

#### 1. HMR (Hot Module Replacement) ile Geliştirme

Vite'ın HMR özelliği sayesinde kod değişiklikleri tarayıcıda anında yansır:

```bash
npm run dev
```

- Component'lerde yapılan değişiklikler sayfa yenilenmeden güncellenir
- State korunur (örneğin, bir modal açıksa kapalı kalmaz)
- CSS değişiklikleri anında uygulanır

#### 2. Component Geliştirme

Yeni bir component oluştururken:

1. `src/components/` altında `.vue` dosyası oluşturun
2. Composition API (`<script setup>`) kullanın
3. Vuex store'a ihtiyaç varsa `useStore()` hook'unu kullanın
4. Scoped CSS ile stil tanımlayın
5. Accessibility için ARIA attributes ekleyin

Örnek component yapısı:
```vue
<template>
  <!-- Template içeriği -->
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
// Component logic
</script>

<style scoped>
/* Component-specific styles */
</style>
```

#### 3. State Yönetimi Geliştirme

Yeni bir state eklemek için:

1. `src/store/index.js` içinde `createState()` fonksiyonuna state ekleyin
2. Gerekli mutations tanımlayın
3. Async işlemler için actions oluşturun
4. Türetilmiş state'ler için getters ekleyin

**Örnek: Yeni bir state ekleme**
```javascript
// 1. State tanımlama
const createState = () => ({
  // ... mevcut state'ler
  newState: null
});

// 2. Mutation tanımlama
mutations: {
  SET_NEW_STATE(state, value) {
    state.newState = value;
  }
}

// 3. Action tanımlama (gerekiyorsa)
actions: {
  async fetchNewState({ commit }) {
    // Async işlem
    commit('SET_NEW_STATE', result);
  }
}
```

#### 4. Stil Geliştirme

Stil sistemi CSS Variables üzerine kuruludur:

- **Global değişkenler**: `src/styles/main.css` içinde `:root` selector'ünde tanımlı
- **Tema renkleri**: Hipodrom temalı renk paleti
- **Responsive breakpoints**: Mobile-first yaklaşım
- **Utility classes**: Tekrar kullanılabilir stil sınıfları

Yeni bir stil eklemek için:
1. Global değişken gerekliyse `main.css` içine ekleyin
2. Component-specific stil için `<style scoped>` kullanın
3. Responsive tasarım için media queries kullanın

#### 5. Oyun Mantığı Geliştirme

Oyun kuralları `src/utils/gameLogic.js` içinde tutulur:

- İstatistik hesaplamaları
- Yarış simülasyon algoritmaları
- Puanlama sistemi
- Rastgele veri üretimi

Yeni bir oyun mekaniği eklemek için bu dosyayı genişletin ve ilgili fonksiyonları export edin.

### Debugging

#### Browser DevTools

1. **Vue DevTools Extension**: Vue component tree'yi incelemek için
2. **Vuex DevTools**: State değişikliklerini takip etmek için
3. **Browser Console**: Console.log ile debug yapabilirsiniz

#### Vite DevTools

Vite development server çalışırken:
- Network tab: HMR bağlantısını kontrol eder
- Console: Build hatalarını gösterir

#### Source Maps

Production build'de source map'ler varsayılan olarak kapalıdır. Geliştirme için:

`vite.config.js` içinde source map ayarları mevcuttur (development modunda otomatik açık).

## Test Aşamaları

Proje, kapsamlı bir test stratejisi kullanır: Unit testler, Component testleri ve E2E testleri.

### Test Mimarisi

#### 1. Unit Testler (Vitest)

**Konum**: `src/__tests__/`

**Kapsam**:
- `gameLogic.spec.js`: Oyun mantığı fonksiyonları (at üretimi, program oluşturma)
- `store.spec.js`: Vuex store mutations, actions ve getters
- `utils/gameLogic.spec.js`: Utility fonksiyonları

**Çalıştırma**:
```bash
npm run test          # Tek seferlik çalıştırma
npm run test:watch    # Watch mode (dosya değişikliklerinde otomatik test)
```

**Test Environment**:
- `jsdom` ile DOM simülasyonu
- `@vue/test-utils` ile Vue component test utilities
- `setup.js` ile global test konfigürasyonu (window.matchMedia mock'u vb.)

**Örnek Test Yapısı**:
```javascript
import { describe, it, expect } from 'vitest';
import { generateHorses } from '../utils/gameLogic';

describe('generateHorses', () => {
  it('should generate 20 horses', () => {
    const horses = generateHorses();
    expect(horses).toHaveLength(20);
  });
  
  it('should have required properties', () => {
    const horses = generateHorses();
    horses.forEach(horse => {
      expect(horse).toHaveProperty('id');
      expect(horse).toHaveProperty('name');
      expect(horse).toHaveProperty('stats');
    });
  });
});
```

#### 2. Component Testleri (Vitest + Vue Test Utils)

**Konum**: `src/__tests__/components/`

**Kapsam**:
- Her component için ayrı test dosyası
- Component rendering testleri
- User interaction testleri
- Props ve events testleri
- Vuex integration testleri

**Test Edilen Componentler**:
- `App.spec.js`: Ana uygulama component'i
- `ChampionshipCeremony.spec.js`: Şampiyonluk modalı
- `ControlPanel.spec.js`: Kontrol paneli
- `HorseDetailPopup.spec.js`: At detay popup'ı
- `HorseList.spec.js`: At listesi
- `RaceSchedule.spec.js`: Yarış programı
- `RaceTrack.spec.js`: Yarış pisti ve simülasyon
- `ResultsPanel.spec.js`: Sonuçlar paneli

**Örnek Component Testi**:
```javascript
import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { createStore } from 'vuex';
import HorseList from '../../components/HorseList.vue';

describe('HorseList', () => {
  it('should render horse list', () => {
    const store = createStore({
      state: { horses: [...] },
      mutations: {},
      actions: {}
    });
    
    const wrapper = mount(HorseList, {
      global: { plugins: [store] }
    });
    
    expect(wrapper.find('.horse-list').exists()).toBe(true);
  });
});
```

#### 3. E2E Testler (Playwright)

**Konum**: `e2e/`

**Kapsam**: Kullanıcı akışlarının end-to-end testleri

**Test Senaryoları**:
- `championship-completion.spec.js`: Şampiyonluk tamamlama akışı
- `championship.spec.js`: Şampiyonluk genel testleri
- `horse-management.spec.js`: At yönetimi (görüntüleme, filtreleme)
- `horse-upgrade.spec.js`: At geliştirme (DP kullanımı)
- `race-simulation.spec.js`: Yarış simülasyonu
- `results-display.spec.js`: Sonuç görüntüleme
- `schedule-display.spec.js`: Program görüntüleme

**Çalıştırma**:
```bash
# İlk kurulum (Playwright browserlarını yükle)
npx playwright install

# Tüm E2E testleri çalıştır
npm run test:e2e

# UI mode ile interaktif test
npm run test:e2e:ui
```

**Playwright Konfigürasyonu** (`playwright.config.js`):
- Test timeout: 30 saniye
- Base URL: `http://localhost:4173` (veya `PLAYWRIGHT_PORT` env variable)
- Web server otomatik başlatma: Development server'ı testler için başlatır
- Retry: CI ortamında 1 retry, lokal'de 0
- Trace: İlk retry'da trace kaydı

**Örnek E2E Test**:
```javascript
import { test, expect } from '@playwright/test';

test('should complete championship and show ceremony', async ({ page }) => {
  await page.goto('/');
  
  // Oyunu başlat
  await page.click('button:has-text("INITIALIZE CHAMPIONSHIP")');
  
  // 6 tur yarış yap
  for (let i = 0; i < 6; i++) {
    await page.click('button:has-text("START NEXT RACE")');
    await page.waitForSelector('.race-complete', { timeout: 30000 });
  }
  
  // Şampiyonluk modalının görünmesini bekle
  await expect(page.locator('[role="dialog"]')).toBeVisible();
});
```

### Test Stratejisi

#### Test Piramidi

```
        /\
       /  \     E2E Tests (Playwright)
      /____\    - Kullanıcı akışları
     /      \   - Integration testleri
    /________\  Component Tests (Vitest)
   /          \ - Component rendering
  /____________\ - User interactions
 Unit Tests (Vitest)
 - Business logic
 - Utility functions
```

#### Test Coverage

Coverage raporları oluşturmak için:

```bash
# Vitest ile coverage
npm run test -- --coverage
```

Coverage çıktıları:
- `text`: Terminal'de text formatında
- `json`: JSON formatında
- `html`: HTML raporu (browser'da açılabilir)

Coverage exclude edilenler:
- `node_modules/`
- `src/__tests__/`
- `e2e/`
- `*.config.js`

### CI/CD Pipeline

GitHub Actions ile otomatik test ve deployment:

#### 1. CI Pipeline (`.github/workflows/ci.yml`)

Her push ve pull request'te çalışır:
- Node.js 20 kurulumu
- Bağımlılık yükleme (`npm ci`)
- Unit testler (`npm run test`)
- Playwright browser kurulumu
- E2E testler (`npm run test:e2e`)
- Production build (`npm run build`)

#### 2. Test Pipeline (`.github/workflows/test.yml`)

Ayrıntılı test raporlama:
- **Unit Tests Job**:
  - Vitest testleri
  - Codecov ile coverage raporu yükleme
- **E2E Tests Job**:
  - Playwright testleri
  - Test raporlarını artifact olarak kaydetme

#### 3. Deployment Pipeline (`.github/workflows/deploy-pages.yml`)

`main` branch'e push edildiğinde:
- Production build oluşturma
- GitHub Pages'e deployment
- Base path konfigürasyonu (`VITE_BASE_PATH`)

### Test Best Practices

1. **Unit Testler**: Hızlı, izole, deterministic olmalı
2. **Component Testler**: Gerçek kullanıcı etkileşimlerini simüle etmeli
3. **E2E Testler**: Kritik kullanıcı akışlarını kapsamalı
4. **Test Data**: Her test için temiz, öngörülebilir test verisi kullanın
5. **Assertions**: Anlamlı assertion mesajları yazın
6. **Async Handling**: Async işlemler için uygun wait stratejileri kullanın

## Komutlar

```bash
# Geliştirme
npm run dev              # Geliştirme sunucusu (HMR ile)
npm run build            # Production build
npm run preview          # Production build önizleme

# Test
npm run test             # Vitest unit testleri (tek seferlik)
npm run test:watch       # Vitest watch mode
npm run test:e2e         # Playwright E2E testleri
npm run test:e2e:ui      # Playwright UI mode (interaktif)

# İlk Kurulum
npx playwright install   # Playwright browserlarını yükle (ilk E2E test öncesi)
```

## GitHub Pages Deployment

Bu projede otomatik GitHub Pages deployment için GitHub Actions kullanılır.

### Otomatik Deployment

- `main` branch'e push edildiğinde otomatik olarak build alınır ve `dist` klasörü GitHub Pages'e yüklenir
- Workflow dosyası: `.github/workflows/deploy-pages.yml`

### Manuel Build ve Base Path

Farklı base path'ler için build:

```bash
# Repo sayfası (osmcgrgenc.github.io/horce-race-vue)
VITE_BASE_PATH=/horce-race-vue/ npm run build

# Manuel yayın (osmcgrgenc.github.io/horce-race)
VITE_BASE_PATH=/horce-race/ npm run build
```

**Not**: Repo adını değiştirirseniz `VITE_BASE_PATH` ve `.github/workflows/deploy-pages.yml` içindeki yolu güncelleyin.

### Vite Base Path Konfigürasyonu

`vite.config.js` içinde base path dinamik olarak normalize edilir:
- Leading slash kontrolü
- Trailing slash kontrolü
- Environment variable'dan okunur

## Proje Yapısı

```
horse-race/
├── src/
│   ├── components/          # Vue componentleri
│   │   ├── App.vue          # Ana container component
│   │   ├── ControlPanel.vue # Kontrol paneli
│   │   ├── HorseList.vue    # At listesi
│   │   ├── RaceTrack.vue    # Yarış pisti ve simülasyon
│   │   ├── RaceSchedule.vue # Yarış programı
│   │   ├── ResultsPanel.vue # Sonuçlar paneli
│   │   ├── HorseDetailPopup.vue    # At detay modal
│   │   └── ChampionshipCeremony.vue # Şampiyonluk modal
│   ├── store/
│   │   └── index.js         # Vuex store (state, mutations, actions, getters)
│   ├── utils/
│   │   └── gameLogic.js     # Oyun mantığı (factory fonksiyonlar)
│   ├── styles/
│   │   └── main.css         # Global stiller ve tema
│   ├── __tests__/           # Unit ve component testleri
│   │   ├── setup.js         # Test setup konfigürasyonu
│   │   ├── App.spec.js
│   │   ├── store.spec.js
│   │   ├── gameLogic.spec.js
│   │   └── components/      # Component testleri
│   ├── App.vue              # Root component
│   └── main.js              # Application entry point
├── e2e/                     # E2E testler (Playwright)
│   ├── championship-completion.spec.js
│   ├── horse-management.spec.js
│   ├── horse-upgrade.spec.js
│   ├── race-simulation.spec.js
│   ├── results-display.spec.js
│   └── schedule-display.spec.js
├── .github/
│   └── workflows/           # CI/CD pipeline'ları
│       ├── ci.yml           # Ana CI pipeline
│       ├── test.yml         # Test pipeline
│       └── deploy-pages.yml # GitHub Pages deployment
├── public/                  # Static assets
├── dist/                    # Production build çıktısı
├── vite.config.js           # Vite konfigürasyonu
├── vitest.config.js         # Vitest konfigürasyonu
├── playwright.config.js     # Playwright konfigürasyonu
└── package.json             # Dependencies ve scripts
```

## Geliştirme Notları

### Performance Optimizasyonları

- **Lazy Loading**: Modal componentler gerektiğinde yüklenir
- **Computed Properties**: Gereksiz re-render'ları önlemek için computed kullanımı
- **CSS Transitions**: GPU-accelerated animasyonlar
- **Vite Build**: Tree-shaking ve code splitting ile optimize bundle

### Accessibility (A11y)

- ARIA attributes (role, aria-label, aria-live)
- Keyboard navigation desteği
- Screen reader uyumluluğu
- Semantic HTML kullanımı

### Browser Support

- Modern ES6+ syntax kullanılır
- Polyfill gerekmez (modern browser hedefli)
- CSS Grid ve Flexbox kullanımı
- CSS Variables desteği gerekir

## Lisans

Bu proje kişisel kullanım amacıyla hazırlanmıştır.
