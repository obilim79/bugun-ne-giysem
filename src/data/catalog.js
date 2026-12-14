import wSummer1 from '../assets/outfits/w_summer_1.webp';
import wSummer2 from '../assets/outfits/w_summer_2.webp';
import wSpring1 from '../assets/outfits/w_spring_1.webp';
import wSpring2 from '../assets/outfits/w_spring_2.webp';
import wAutumn1 from '../assets/outfits/w_autumn_1.webp';
import wAutumn2 from '../assets/outfits/w_autumn_2.webp';
import wRain1 from '../assets/outfits/w_rain_1.webp';
import wRain2 from '../assets/outfits/w_rain_2.webp';
import wWinter1 from '../assets/outfits/w_winter_1.webp';
import wWinter2 from '../assets/outfits/w_winter_2.webp';
import mWinter1 from '../assets/outfits/m_winter_1.webp';

export const WEATHER_CONDITIONS = [
  { label: 'Kavurucu Güneş', color: '#FF5722', category: 'hot' },
  { label: 'Güneşli', color: '#F0A050', category: 'sunny' },
  { label: 'Parçalı Bulutlu', color: '#90CAF9', category: 'partly' },
  { label: 'Bulutlu', color: '#8888A8', category: 'cloudy' },
  { label: 'Sisli', color: '#B0BEC5', category: 'fog' },
  { label: 'Rüzgarlı', color: '#A89AF8', category: 'windy' },
  { label: 'Hafif Çisenti', color: '#64B5F6', category: 'drizzle' },
  { label: 'Yağmurlu', color: '#48B0F7', category: 'rain' },
  { label: 'Sağanak / Fırtına', color: '#5C6BC0', category: 'storm' },
  { label: 'Dolu', color: '#9E9E9E', category: 'hail' },
  { label: 'Kasırga', color: '#455A64', category: 'hurricane' },
  { label: 'Karlı', color: '#FFFFFF', category: 'snow' },
  { label: 'Tipi / Kar Fırtınası', color: '#E0F7FA', category: 'blizzard' },
  { label: 'Açık (Gece)', color: '#3F51B5', category: 'night' },
];

export const TEMPERATURES = [
  { label: 'Çok Sıcak (>30°C)', id: 'hot_plus', type: 'kavurucu' },
  { label: 'Sıcak (20°C - 30°C)', id: 'hot', type: 'yaz' },
  { label: 'Ilık (15°C - 20°C)', id: 'warm', type: 'bahar' },
  { label: 'Serin (5°C - 15°C)', id: 'cool', type: 'güz' },
  { label: 'Soğuk (0°C - 5°C)', id: 'cold', type: 'kis' },
  { label: 'Dondurucu (<0°C)', id: 'freezing', type: 'dondurucu' },
];

export const HAIR_COLORS = [
  { name: 'Siyah', hex: '#1a1a1a' },
  { name: 'Koyu Kahve', hex: '#3b2f2f' },
  { name: 'Kahverengi', hex: '#5c4033' },
  { name: 'Sarı', hex: '#e8c396' },
  { name: 'Kızıl', hex: '#8a3324' },
  { name: 'Platin', hex: '#faf0e6' },
  { name: 'Mavi', hex: '#48B0F7' },
  { name: 'Pembe', hex: '#FF9A9E' },
];

export const CLOTH_COLORS = [
  { name: 'Siyah', hex: '#18181c' },
  { name: 'Beyaz', hex: '#F5F5F5' },
  { name: 'Gri', hex: '#8E939E' },
  { name: 'Mavi', hex: '#2B7FD8' },
  { name: 'Lacivert', hex: '#1D295B' },
  { name: 'Kırmızı', hex: '#D93B3B' },
  { name: 'Bordo', hex: '#7A1C38' },
  { name: 'Bej/Kahve', hex: '#C8A986' },
  { name: 'Yeşil', hex: '#3D8C53' },
  { name: 'Haki', hex: '#556B2F' },
  { name: 'Sarı', hex: '#EAB82E' },
  { name: 'Turuncu', hex: '#E87E2A' },
  { name: 'Pembe', hex: '#E47297' },
  { name: 'Mor', hex: '#7E4BB8' },
];

export const CONFIG = {
  Woman: {
    hair: [
      'Düz omuz hizası',
      'Hafif dalgalı',
      'At kuyruğu',
      'Dağınık topuz',
      'Kıvırcık hacimli',
      'Kısa Bob',
      'Örgülü',
    ],
    upper: [
      'İpek Bluz',
      'Gömlek',
      'Oversize Tişört',
      'V Yaka Tişört',
      'Uzun Kollu Tişört',
      'Crop Top',
      'Askılı Atlet',
      'Şifon Gömlek',
      'Sweatshirt',
      'V Yaka Kazak',
      'Boğazlı Kazak',
      'Kalın Örgü Kazak',
      'Triko Kazak',
      'Polar',
      'Termal İçlik',
    ],
    outer: [
      'Deri Ceket',
      'Kot Ceket',
      'Kürklü Kot Ceket',
      'Blazer Ceket',
      'Rüzgarlık',
      'Softshell Ceket',
      'Kaşe Palto',
      'Trençkot',
      'Şişme Mont',
      'Kışlık Parka',
      'Peluş Mont',
      'Hırka',
      'Panço',
      'Yağmurluk',
      'Yok',
    ],
    lower: [
      'Kumaş Pantolon',
      'Keten Pantolon',
      'İspanyol Paça Pantolon',
      'Mavi Jean',
      'Siyah Jean',
      'Deri Pantolon',
      'Kalın Kadife Pantolon',
      'Kot Şort',
      'Kumaş Şort',
      'Pileli Etek',
      'Mini Etek',
      'Kargo Etek',
      'Spor Tayt',
    ],
    shoes: [
      'Spor Ayakkabı',
      'Klasik Babet',
      'Topuklu Bot',
      'Deri Çizme',
      'Chelsea Bot',
      'Outdoor Bot',
      'Sandalet',
      'Topuklu Sandalet',
      'Terlik',
      'Yağmur Çizmesi',
      'Kar Botu',
      'Ugg Bot',
    ],
  },
  Man: {
    hair: [
      'Kısa modern kesim',
      'Klasik yanlar kısa',
      'Üstler uzun',
      'Geriye taranmış',
      'Orta boy dalgalı',
      'Sıfır numara',
    ],
    upper: [
      'Klasik Gömlek',
      'Keten Gömlek',
      'Oduncu Gömleği',
      'Polo Tişört',
      'Bisiklet Yaka Tişört',
      'V Yaka Tişört',
      'Uzun Kollu Tişört',
      'Askılı Atlet',
      'Hoodie',
      'Sweatshirt',
      'İnce Kazak',
      'Mevsimlik Triko',
      'Boğazlı Kazak',
      'Kalın Örgü Kazak',
      'Polar',
      'Termal İçlik',
    ],
    outer: [
      'Deri Ceket',
      'Deri Kaban',
      'Kot Ceket',
      'Kürklü Kot Ceket',
      'Bomber Ceket',
      'Blazer Ceket',
      'Rüzgarlık',
      'Softshell Ceket',
      'Kaban',
      'Trençkot',
      'Şişme Mont',
      'Kışlık Parka',
      'Yağmurluk',
      'Hırka',
      'Yelek',
      'Yok',
    ],
    lower: [
      'Kumaş Pantolon',
      'Chino Pantolon',
      'Keten Pantolon',
      'Jean',
      'Deri Pantolon',
      'Kalın Kadife Pantolon',
      'Kargo Pantolon',
      'Jogger Pantolon',
      'Şort',
      'Keten Şort',
      'Denim Şort',
      'Eşofman Altı',
    ],
    shoes: [
      'Spor Ayakkabı',
      'Klasik Ayakkabı',
      'Oxford Ayakkabı',
      'Loafer',
      'Makosen',
      'Günlük Bot',
      'Chelsea Bot',
      'Outdoor Bot',
      'Sandalet',
      'Terlik',
      'Yağmur Çizmesi',
      'Kışlık Kar Botu',
    ],
  },
};

/**
 * Önceden üretilip projeye gömülen Pixar karakter kataloğu.
 * `image` alanı dolu olanlar doğrudan şeffaf Pixar WebP görselini render eder;
 * `image: null` olanlar canlı renkli stilize vektör avatarla çizilir (yeni WebP ekleyip
 * yolunu yazdığında anında otomatik olarak o görsele geçer).
 */
export const OUTFIT_CATALOG = [
  // ── KADIN (10 Gerçek Pixar 3D Render) ────────────────────────
  {
    id: 'w_summer_1',
    title: 'Ferah Yaz Kombini',
    modelType: 'Woman',
    image: wSummer1,
    tempTypes: ['kavurucu', 'yaz'],
    weatherTags: ['Kavurucu Güneş', 'Güneşli', 'Parçalı Bulutlu', 'Açık (Gece)'],
    hairStyle: 'At kuyruğu',
    hairColor: 'Sarı',
    upper: 'Askılı Atlet',
    upperColor: 'Beyaz',
    outer: 'Yok',
    outerColor: 'Beyaz',
    lower: 'Kot Şort',
    lowerColor: 'Mavi',
    shoes: 'Sandalet',
    shoeColor: 'Bej/Kahve',
  },
  {
    id: 'w_summer_2',
    title: 'Enerjik Yaz & Gece',
    modelType: 'Woman',
    image: wSummer2,
    tempTypes: ['kavurucu', 'yaz'],
    weatherTags: ['Kavurucu Güneş', 'Güneşli', 'Açık (Gece)', 'Parçalı Bulutlu'],
    hairStyle: 'Hafif dalgalı',
    hairColor: 'Koyu Kahve',
    upper: 'Crop Top',
    upperColor: 'Pembe',
    outer: 'Yok',
    outerColor: 'Beyaz',
    lower: 'Mini Etek',
    lowerColor: 'Beyaz',
    shoes: 'Spor Ayakkabı',
    shoeColor: 'Beyaz',
  },
  {
    id: 'w_spring_1',
    title: 'Zarif Bahar Kombini',
    modelType: 'Woman',
    image: wSpring1,
    tempTypes: ['bahar', 'yaz'],
    weatherTags: ['Güneşli', 'Parçalı Bulutlu', 'Bulutlu', 'Açık (Gece)'],
    hairStyle: 'Düz omuz hizası',
    hairColor: 'Kahverengi',
    upper: 'İpek Bluz',
    upperColor: 'Beyaz',
    outer: 'Kot Ceket',
    outerColor: 'Mavi',
    lower: 'Pileli Etek',
    lowerColor: 'Lacivert',
    shoes: 'Klasik Babet',
    shoeColor: 'Bej/Kahve',
  },
  {
    id: 'w_spring_2',
    title: 'Şehirli Smart Casual',
    modelType: 'Woman',
    image: wSpring2,
    tempTypes: ['bahar', 'güz'],
    weatherTags: ['Güneşli', 'Parçalı Bulutlu', 'Bulutlu', 'Sisli'],
    hairStyle: 'Kısa Bob',
    hairColor: 'Siyah',
    upper: 'Oversize Tişört',
    upperColor: 'Siyah',
    outer: 'Blazer Ceket',
    outerColor: 'Bej/Kahve',
    lower: 'Mavi Jean',
    lowerColor: 'Mavi',
    shoes: 'Spor Ayakkabı',
    shoeColor: 'Beyaz',
  },
  {
    id: 'w_autumn_1',
    title: 'Klasik Sonbahar Trençkot',
    modelType: 'Woman',
    image: wAutumn1,
    tempTypes: ['güz', 'bahar'],
    weatherTags: ['Rüzgarlı', 'Bulutlu', 'Sisli', 'Parçalı Bulutlu', 'Hafif Çisenti'],
    hairStyle: 'Hafif dalgalı',
    hairColor: 'Kızıl',
    upper: 'V Yaka Kazak',
    upperColor: 'Bordo',
    outer: 'Trençkot',
    outerColor: 'Bej/Kahve',
    lower: 'Siyah Jean',
    lowerColor: 'Siyah',
    shoes: 'Chelsea Bot',
    shoeColor: 'Siyah',
  },
  {
    id: 'w_autumn_2',
    title: 'Modern Deri Ceket Stili',
    modelType: 'Woman',
    image: wAutumn2,
    tempTypes: ['güz', 'bahar'],
    weatherTags: ['Rüzgarlı', 'Bulutlu', 'Sisli', 'Açık (Gece)'],
    hairStyle: 'Dağınık topuz',
    hairColor: 'Koyu Kahve',
    upper: 'Sweatshirt',
    upperColor: 'Gri',
    outer: 'Deri Ceket',
    outerColor: 'Siyah',
    lower: 'Kumaş Pantolon',
    lowerColor: 'Siyah',
    shoes: 'Topuklu Bot',
    shoeColor: 'Siyah',
  },
  {
    id: 'w_rain_1',
    title: 'Yağmur Korumalı Sarı Yağmurluk',
    modelType: 'Woman',
    image: wRain1,
    tempTypes: ['güz', 'bahar', 'kis'],
    weatherTags: ['Yağmurlu', 'Hafif Çisenti', 'Sağanak / Fırtına', 'Dolu', 'Kasırga'],
    hairStyle: 'Örgülü',
    hairColor: 'Kahverengi',
    upper: 'Triko Kazak',
    upperColor: 'Beyaz',
    outer: 'Yağmurluk',
    outerColor: 'Sarı',
    lower: 'Mavi Jean',
    lowerColor: 'Mavi',
    shoes: 'Yağmur Çizmesi',
    shoeColor: 'Sarı',
    hasHood: true,
  },
  {
    id: 'w_rain_2',
    title: 'Fırtına & Sağanak Outdoor',
    modelType: 'Woman',
    image: wRain2,
    tempTypes: ['güz', 'kis'],
    weatherTags: ['Sağanak / Fırtına', 'Yağmurlu', 'Dolu', 'Kasırga', 'Rüzgarlı'],
    hairStyle: 'At kuyruğu',
    hairColor: 'Siyah',
    upper: 'Polar',
    upperColor: 'Siyah',
    outer: 'Softshell Ceket',
    outerColor: 'Lacivert',
    lower: 'Deri Pantolon',
    lowerColor: 'Siyah',
    shoes: 'Outdoor Bot',
    shoeColor: 'Siyah',
    hasHood: true,
  },
  {
    id: 'w_winter_1',
    title: 'Sıcak Kışlık Kaşe Palto',
    modelType: 'Woman',
    image: wWinter1,
    tempTypes: ['kis', 'güz'],
    weatherTags: ['Karlı', 'Bulutlu', 'Sisli', 'Rüzgarlı', 'Açık (Gece)'],
    hairStyle: 'Kıvırcık hacimli',
    hairColor: 'Koyu Kahve',
    upper: 'Boğazlı Kazak',
    upperColor: 'Kırmızı',
    outer: 'Kaşe Palto',
    outerColor: 'Bej/Kahve',
    lower: 'Siyah Jean',
    lowerColor: 'Siyah',
    shoes: 'Deri Çizme',
    shoeColor: 'Siyah',
  },
  {
    id: 'w_winter_2',
    title: 'Kar & Tipi Şişme Mont',
    modelType: 'Woman',
    image: wWinter2,
    tempTypes: ['dondurucu', 'kis'],
    weatherTags: ['Karlı', 'Tipi / Kar Fırtınası', 'Dolu'],
    hairStyle: 'Düz omuz hizası',
    hairColor: 'Sarı',
    upper: 'Kalın Örgü Kazak',
    upperColor: 'Beyaz',
    outer: 'Şişme Mont',
    outerColor: 'Bordo',
    lower: 'Kalın Kadife Pantolon',
    lowerColor: 'Bej/Kahve',
    shoes: 'Kar Botu',
    shoeColor: 'Bej/Kahve',
    hasHood: true,
  },

  // ── ERKEK (Kış: Gerçek Pixar 3D Render + Diğer Mevsimler: Canlı Dinamik Stilize Karakter) ──
  {
    id: 'm_winter_1',
    title: 'Klasik Kışlık Kaban',
    modelType: 'Man',
    image: mWinter1,
    tempTypes: ['kis', 'dondurucu', 'güz'],
    weatherTags: ['Karlı', 'Tipi / Kar Fırtınası', 'Bulutlu', 'Sisli', 'Rüzgarlı', 'Açık (Gece)'],
    hairStyle: 'Geriye taranmış',
    hairColor: 'Koyu Kahve',
    upper: 'Boğazlı Kazak',
    upperColor: 'Siyah',
    outer: 'Kaban',
    outerColor: 'Bej/Kahve',
    lower: 'Kumaş Pantolon',
    lowerColor: 'Gri',
    shoes: 'Chelsea Bot',
    shoeColor: 'Siyah',
  },
  {
    id: 'm_summer_1',
    title: 'Ferah Yaz Kombini',
    modelType: 'Man',
    image: null,
    tempTypes: ['kavurucu', 'yaz'],
    weatherTags: ['Kavurucu Güneş', 'Güneşli', 'Parçalı Bulutlu', 'Açık (Gece)'],
    hairStyle: 'Kısa modern kesim',
    hairColor: 'Koyu Kahve',
    upper: 'Bisiklet Yaka Tişört',
    upperColor: 'Beyaz',
    outer: 'Yok',
    outerColor: 'Beyaz',
    lower: 'Şort',
    lowerColor: 'Lacivert',
    shoes: 'Spor Ayakkabı',
    shoeColor: 'Beyaz',
  },
  {
    id: 'm_summer_2',
    title: 'Akdeniz Keten Stili',
    modelType: 'Man',
    image: null,
    tempTypes: ['kavurucu', 'yaz'],
    weatherTags: ['Kavurucu Güneş', 'Güneşli', 'Açık (Gece)'],
    hairStyle: 'Orta boy dalgalı',
    hairColor: 'Kahverengi',
    upper: 'Keten Gömlek',
    upperColor: 'Mavi',
    outer: 'Yok',
    outerColor: 'Beyaz',
    lower: 'Keten Şort',
    lowerColor: 'Bej/Kahve',
    shoes: 'Sandalet',
    shoeColor: 'Bej/Kahve',
  },
  {
    id: 'm_spring_1',
    title: 'Rahat Bahar Kot Ceket',
    modelType: 'Man',
    image: null,
    tempTypes: ['bahar', 'yaz'],
    weatherTags: ['Güneşli', 'Parçalı Bulutlu', 'Bulutlu'],
    hairStyle: 'Klasik yanlar kısa',
    hairColor: 'Siyah',
    upper: 'Polo Tişört',
    upperColor: 'Lacivert',
    outer: 'Kot Ceket',
    outerColor: 'Mavi',
    lower: 'Chino Pantolon',
    lowerColor: 'Bej/Kahve',
    shoes: 'Loafer',
    shoeColor: 'Bej/Kahve',
  },
  {
    id: 'm_spring_2',
    title: 'Smart Casual Blazer',
    modelType: 'Man',
    image: null,
    tempTypes: ['bahar', 'güz'],
    weatherTags: ['Parçalı Bulutlu', 'Güneşli', 'Bulutlu', 'Açık (Gece)'],
    hairStyle: 'Geriye taranmış',
    hairColor: 'Koyu Kahve',
    upper: 'Klasik Gömlek',
    upperColor: 'Beyaz',
    outer: 'Blazer Ceket',
    outerColor: 'Lacivert',
    lower: 'Jean',
    lowerColor: 'Mavi',
    shoes: 'Spor Ayakkabı',
    shoeColor: 'Beyaz',
  },
  {
    id: 'm_autumn_1',
    title: 'Sonbahar Deri Ceket',
    modelType: 'Man',
    image: null,
    tempTypes: ['güz', 'bahar'],
    weatherTags: ['Rüzgarlı', 'Bulutlu', 'Sisli', 'Açık (Gece)'],
    hairStyle: 'Üstler uzun',
    hairColor: 'Koyu Kahve',
    upper: 'İnce Kazak',
    upperColor: 'Gri',
    outer: 'Deri Ceket',
    outerColor: 'Siyah',
    lower: 'Jean',
    lowerColor: 'Siyah',
    shoes: 'Chelsea Bot',
    shoeColor: 'Siyah',
  },
  {
    id: 'm_rain_1',
    title: 'Yağmurlu Gün Koruması',
    modelType: 'Man',
    image: null,
    tempTypes: ['güz', 'bahar', 'kis'],
    weatherTags: ['Yağmurlu', 'Hafif Çisenti', 'Sağanak / Fırtına', 'Dolu', 'Kasırga'],
    hairStyle: 'Kısa modern kesim',
    hairColor: 'Siyah',
    upper: 'Hoodie',
    upperColor: 'Gri',
    outer: 'Yağmurluk',
    outerColor: 'Sarı',
    lower: 'Jean',
    lowerColor: 'Lacivert',
    shoes: 'Yağmur Çizmesi',
    shoeColor: 'Siyah',
    hasHood: true,
  },
  {
    id: 'm_winter_2',
    title: 'Dondurucu Hava Şişme Mont',
    modelType: 'Man',
    image: null,
    tempTypes: ['dondurucu', 'kis'],
    weatherTags: ['Karlı', 'Tipi / Kar Fırtınası', 'Dolu'],
    hairStyle: 'Üstler uzun',
    hairColor: 'Kahverengi',
    upper: 'Kalın Örgü Kazak',
    upperColor: 'Bordo',
    outer: 'Şişme Mont',
    outerColor: 'Lacivert',
    lower: 'Jean',
    lowerColor: 'Lacivert',
    shoes: 'Kışlık Kar Botu',
    shoeColor: 'Siyah',
    hasHood: true,
  },
];

export const getColorHex = (name, palette = CLOTH_COLORS) => {
  return palette.find(c => c.name === name)?.hex || '#888899';
};

/**
 * Hava durumu ve sıcaklığa göre ilgili cinsiyetin kombinlerini uygunluk sırasına göre dizer.
 */
export function rankCatalogForWeather(gender, condition, tempLabel) {
  const tempObj = TEMPERATURES.find(t => t.label === tempLabel);
  const tempType = tempObj ? tempObj.type : 'bahar';

  const pool = OUTFIT_CATALOG.filter(item => item.modelType === gender);

  const scored = pool.map(item => {
    let score = 0;
    if (item.weatherTags.includes(condition)) score += 6;
    if (item.tempTypes.includes(tempType)) score += 5;

    const isWet = ['Yağmurlu', 'Sağanak / Fırtına', 'Hafif Çisenti', 'Dolu', 'Kasırga'].includes(condition);
    const isSnow = ['Karlı', 'Tipi / Kar Fırtınası'].includes(condition);
    if (isWet && item.hasHood && ['Yağmurluk', 'Softshell Ceket', 'Rüzgarlık'].includes(item.outer)) score += 6;
    if (isSnow && (item.tempTypes.includes('dondurucu') || item.tempTypes.includes('kis'))) score += 5;
    if (item.image) score += 1; // Gerçek Pixar görselli kombinlere ufak öncelik

    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.map(s => s.item);
}

/**
 * Kullanıcının manuel olarak seçtiği parçalara en yakın katalog kombinini bulur.
 */
export function findBestMatchingOutfit(sel, condition, tempLabel) {
  const ranked = rankCatalogForWeather(sel.modelType, condition, tempLabel);
  if (!ranked.length) return null;

  let best = ranked[0];
  let bestScore = -1;

  for (const item of ranked) {
    let score = 0;
    if (item.outer === sel.outer) score += 6;
    if (item.upper === sel.upper) score += 5;
    if (item.lower === sel.lower) score += 4;
    if (item.shoes === sel.shoes) score += 3;
    if (item.outerColor === sel.outerColor) score += 2;
    if (item.upperColor === sel.upperColor) score += 2;
    if (item.lowerColor === sel.lowerColor) score += 1;
    if (item.hairStyle === sel.hairStyle) score += 1;
    if (item.hairColor === sel.hairColor) score += 1;

    // Hava durumuna uygunluk bonusu
    if (item.weatherTags.includes(condition)) score += 2;

    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return best;
}
