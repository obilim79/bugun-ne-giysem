# Bugün Ne Giysem? — Canlı Pencere & Pixar Stil Rehberi

**YZ API anahtarı gerektirmeden** çalışan, otomatik konum bulmalı, rastgele karakter üretebilen ve pencere arkasında 14 farklı canlı hava durumu animasyonu oynatan akıllı kombin uygulaması.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fobilim79%2Fbugun-ne-giysem)

## Özellikler

- **3 Katmanlı Canlı Pixar Sahnesi (`PixarStage`):**
  1. **Pencere Arkası 60fps Canvas Hava Motoru (`WeatherWindowCanvas`):** Güneşli (ışık hüzmeleri), Kavurucu Güneş, Parçalı Bulutlu, Bulutlu, Sisli, Rüzgarlı (uçuşan sonbahar yaprakları ve sallanan ağaçlar), Hafif Çisenti, Yağmurlu (camdan süzülen gerçekçi damlalar), Sağanak / Fırtına (şimşek çakması + oda flaşı), Dolu, Kasırga, Karlı, Tipi / Kar Fırtınası ve Açık Gece (yıldızlar, ay ve sıcak abajur ışığı).
  2. **Şeffaf Camlı Pixar Oturma Odası:** Önceden gömülü `src/assets/room.webp`.
  3. **Gömülü Pixar Kombin Kataloğu (`src/assets/outfits/`):** Sıfır YZ API maliyeti, anında tepki.
- **Otomatik Konum Bulma & Anahtarsız Hava Durumu:** Tarayıcı Geolocation API + %100 ücretsiz, API anahtarı gerektirmeyen [Open-Meteo](https://open-meteo.com/) entegrasyonu.
- **Tek Tıkla "Beni Şaşırt":** Rastgele karakter oluşturur, konumu otomatik bulur ve kombini anında sahneye getirir.

## Yerel Kurulum

```bash
npm install
npm run dev
```

## Kendi Yeni Pixar Kombin Görsellerini Ekleme

1. Şeffaf arka planlı `.webp` veya `.png` görselini `src/assets/outfits/` klasörüne ekle.
2. `src/data/catalog.js` içinde görseli import edip `OUTFIT_CATALOG` dizisinde ilgili kaydın `image` alanına bağla (veya yeni kayıt ekle).
3. `git push` yaptığında Vercel otomatik olarak yeni kombinle yayınlar.
