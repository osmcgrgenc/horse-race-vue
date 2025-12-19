# Triple Gravity Horse Racing

Vue 3 + Vite ile gelistirilmis, 6 turluk bir at yarisi sampiyonasi simulatoru. Atlari gelistirir, yaris programini olusturur ve sezonu tamamlayip sampiyonu belirlersiniz.

## Demo
- GitHub Pages (bu repo): https://osmcgrgenc.github.io/horce-race-vue/
- Alternatif yayin (manuel dist kopyasi): https://osmcgrgenc.github.io/horce-race/

## Ozellikler
- 20 atlik kadro, rastgele uretilen performans istatistikleri
- 6 yarislik program ve canli yaris simulasyonu
- Gelisim puani (DP) ile istatistik gelistirme
- Tur bazli sonuclar ve genel sampiyon ekrani
- Mobil ve masaustu uyumlu arayuz

## Teknoloji
- Vue 3, Vuex 4
- Vite 7
- Vitest

## Kurulum

```bash
npm install
npm run dev
```

## Komutlar

```bash
npm run dev      # gelistirme sunucusu
npm run build    # production build
npm run preview  # production onizleme
npm run test     # vitest
npm run test:e2e # playwright e2e
npm run test:e2e:ui # playwright UI modu
```

## E2E Testler

Ilk calistirma icin Playwright browserlarini yukleyin:

```bash
npx playwright install
```

## GitHub Pages

Bu projede otomatik GitHub Pages deployu icin actionlar vardir:
- `main` branch push oldugunda build alinir ve `dist` GitHub Pages'e yuklenir.

Vite base path ayari `VITE_BASE_PATH` ile yapilir:

```bash
# Repo sayfasi (osmcgrgenc.github.io/horce-race-vue)
VITE_BASE_PATH=/horce-race-vue/ npm run build

# Manuel yayin (osmcgrgenc.github.io/horce-race)
VITE_BASE_PATH=/horce-race/ npm run build
```

Eger repo adini degistirirseniz `VITE_BASE_PATH` ve `.github/workflows/deploy-pages.yml` icindeki yolu guncelleyin.

## Proje Yapisi
- `src/components` : Arayuz bilesenleri
- `src/store` : Vuex store
- `src/utils` : Oyun mantigi
- `src/__tests__` : Vitest testleri

## Lisans
Bu proje kisisel kullanim amacli hazirlanmistir.
