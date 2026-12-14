import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun, Cloud, CloudRain, Snowflake, Wind, Thermometer,
  Users, Shirt, Focus, MapPin, RefreshCw, Check, Eye, X,
  AlertCircle, Sparkles, CloudLightning, Moon, ChevronRight,
  ArrowLeft, Shuffle, LocateFixed
} from 'lucide-react';
import PixarStage from './components/PixarStage';
import {
  WEATHER_CONDITIONS,
  HAIR_COLORS,
  CLOTH_COLORS,
  CONFIG,
  rankCatalogForWeather,
  findBestMatchingOutfit,
} from './data/catalog';
import {
  fetchWeatherByCity,
  fetchWeatherByGeolocation,
  mapTempToLabel,
} from './services/weatherService';

// ─── LIQUID GLASS TOKENS ──────────────────────────────────────────
const G = {
  glassPanel: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 100%)',
  glassBorder: 'rgba(255, 255, 255, 0.12)',
  glassShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
  glassInset: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
  accentGlow: 'rgba(124,106,245,0.45)',
  textDim: 'rgba(255, 255, 255, 0.45)',
};

const WEATHER_ICON_MAP = {
  'Kavurucu Güneş': Sun,
  'Güneşli': Sun,
  'Parçalı Bulutlu': Cloud,
  'Bulutlu': Cloud,
  'Sisli': Cloud,
  'Rüzgarlı': Wind,
  'Hafif Çisenti': CloudRain,
  'Yağmurlu': CloudRain,
  'Sağanak / Fırtına': CloudLightning,
  'Dolu': Snowflake,
  'Kasırga': Wind,
  'Karlı': Snowflake,
  'Tipi / Kar Fırtınası': Snowflake,
  'Açık (Gece)': Moon,
};

const QUICK_WEATHER_PRESETS = [
  { condition: 'Güneşli', tempC: 26, desc: 'Açık ve güneşli' },
  { condition: 'Yağmurlu', tempC: 13, desc: 'Yağmurlu' },
  { condition: 'Sağanak / Fırtına', tempC: 11, desc: 'Gök gürültülü sağanak' },
  { condition: 'Karlı', tempC: -1, desc: 'Kar yağışlı' },
  { condition: 'Rüzgarlı', tempC: 14, desc: 'Serin ve rüzgarlı' },
  { condition: 'Açık (Gece)', tempC: 18, desc: 'Açık gece' },
];

// ─── REUSABLE LIQUID GLASS PRIMITIVES ─────────────────────────────
const Chip = ({ active, onClick, children, size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'px-3 py-2 text-[9px]' : 'px-4 py-3 text-[10px]';
  const activeStyle = active
    ? {
        background: 'rgba(255,255,255,0.16)',
        borderColor: 'rgba(255,255,255,0.45)',
        color: '#FFF',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      }
    : { background: 'transparent', borderColor: G.glassBorder, color: G.textDim };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${sizeClass} font-bold uppercase tracking-widest rounded-xl border transition-all duration-300 leading-none whitespace-nowrap hover:bg-white/10 hover:text-white cursor-pointer`}
      style={activeStyle}
    >
      {children}
    </button>
  );
};

const SectionLabel = ({ children, icon: Icon }) => (
  <div className="flex items-center gap-2 mb-3">
    {Icon && <Icon className="w-3 h-3 text-white/50" />}
    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50">{children}</span>
    <div className="flex-1 h-px bg-white/10" />
  </div>
);

const PanelCard = ({ children, className = '' }) => (
  <div
    className={`rounded-3xl p-5 backdrop-blur-xl border ${className}`}
    style={{
      background: G.glassPanel,
      borderColor: G.glassBorder,
      boxShadow: `${G.glassShadow}, ${G.glassInset}`,
      WebkitBackdropFilter: 'blur(20px)',
    }}
  >
    {children}
  </div>
);

const ColorSwatch = ({ colors, current, onChange, label }) => (
  <div className="mb-2">
    <div className="flex justify-between items-center mb-2">
      <span className="text-[9px] font-black uppercase tracking-widest text-white/50">{label}</span>
      <span className="text-[9px] font-bold text-white/90">{current || '-'}</span>
    </div>
    <div className="flex gap-2 flex-wrap">
      {colors.map((c) => (
        <button
          type="button"
          key={c.name}
          onClick={() => onChange(c.name)}
          className="relative w-7 h-7 rounded-full border border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer"
          style={{
            backgroundColor: c.hex,
            borderColor: current === c.name ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.14)',
            transform: current === c.name ? 'scale(1.15)' : 'scale(1)',
            boxShadow:
              current === c.name
                ? '0 0 16px rgba(255,255,255,0.4), inset 0 2px 4px rgba(255,255,255,0.3)'
                : 'inset 0 2px 4px rgba(255,255,255,0.1)',
          }}
          title={c.name}
        >
          {current === c.name && (
            <Check
              className={`w-3 h-3 drop-shadow-md ${
                ['Beyaz', 'Sarı', 'Platin'].includes(c.name) ? 'text-slate-900' : 'text-white'
              }`}
            />
          )}
        </button>
      ))}
    </div>
  </div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────
const App = () => {
  const [view, setView] = useState('input'); // 'input' | 'result'
  const [error, setError] = useState(null);
  const [showLightbox, setShowLightbox] = useState(false);
  const [showWeatherPopup, setShowWeatherPopup] = useState(false);

  // Hava Durumu State'leri
  const [location, setLocation] = useState('');
  const [isFetchingWeather, setIsFetchingWeather] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [weatherFetchError, setWeatherFetchError] = useState(null);
  const [realTimeInfo, setRealTimeInfo] = useState(null);
  const [weatherData, setWeatherData] = useState({
    condition: 'Güneşli',
    temp: 'Sıcak (20°C - 30°C)',
  });

  // Aktif Kombin Kataloğu ve İndeks
  const [rankedOutfits, setRankedOutfits] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeOutfit, setActiveOutfit] = useState(null);

  const [sel, setSel] = useState({
    modelType: 'Woman',
    hairStyle: 'Düz omuz hizası',
    hairColor: 'Koyu Kahve',
    upper: '',
    upperColor: '',
    outer: '',
    outerColor: '',
    lower: '',
    lowerColor: '',
    shoes: '',
    shoeColor: '',
  });

  const setSels = (updates) =>
    setSel((prev) => (typeof updates === 'function' ? updates(prev) : { ...prev, ...updates }));

  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Profil kalıcılığı
  useEffect(() => {
    const savedProfile = localStorage.getItem('bugunNeGiysemProfile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setSels((prev) => ({
          ...prev,
          modelType: parsed.modelType === 'Man' ? 'Man' : 'Woman',
          hairStyle: parsed.hairStyle || prev.hairStyle,
          hairColor: parsed.hairColor || prev.hairColor,
        }));
      } catch {
        // Bozuk kayıt varsa yoksay
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'bugunNeGiysemProfile',
      JSON.stringify({
        modelType: sel.modelType,
        hairStyle: sel.hairStyle,
        hairColor: sel.hairColor,
      })
    );
  }, [sel.modelType, sel.hairStyle, sel.hairColor]);

  // ── RASTGELE KARAKTER OLUŞTURMA ───────────────────────────────
  const createRandomCharacter = () => {
    const randomGender = getRandom(['Woman', 'Man']);
    const randomHairStyle = getRandom(CONFIG[randomGender].hair);
    const randomHairColor = getRandom(HAIR_COLORS).name;

    const updated = {
      ...sel,
      modelType: randomGender,
      hairStyle: randomHairStyle,
      hairColor: randomHairColor,
    };
    setSel(updated);
    return updated;
  };

  // ── KOMBİNİ SAHNEYE YÜKLEME (0 MS ANLIK) ──────────────────────
  const applyOutfitToSelection = (outfit, baseChar) => {
    if (!outfit) return;
    setActiveOutfit(outfit);
    setSel({
      modelType: outfit.modelType,
      hairStyle: baseChar?.hairStyle || outfit.hairStyle,
      hairColor: baseChar?.hairColor || outfit.hairColor,
      upper: outfit.upper,
      upperColor: outfit.upperColor,
      outer: outfit.outer,
      outerColor: outfit.outerColor,
      lower: outfit.lower,
      lowerColor: outfit.lowerColor,
      shoes: outfit.shoes,
      shoeColor: outfit.shoeColor,
    });
  };

  const launchSceneWithWeather = (nextWeather, nextRealInfo, charOverride = null) => {
    const targetChar = charOverride || sel;
    setWeatherData(nextWeather);
    if (nextRealInfo) setRealTimeInfo(nextRealInfo);

    const ranked = rankCatalogForWeather(targetChar.modelType, nextWeather.condition, nextWeather.temp);
    setRankedOutfits(ranked);
    setCurrentIndex(0);
    applyOutfitToSelection(ranked[0], targetChar);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── ŞEHİR İLE HAVA DURUMU SORGULAMA (OPEN-METEO) ──────────────
  const handleCitySearch = async () => {
    if (!location.trim()) return;
    setIsFetchingWeather(true);
    setWeatherFetchError(null);

    try {
      const { weatherData: wd, realTimeInfo: info } = await fetchWeatherByCity(location);
      setLocation(info.city);
      launchSceneWithWeather(wd, info);
    } catch (err) {
      setWeatherFetchError(err.message || 'Hava durumu alınamadı.');
    } finally {
      setIsFetchingWeather(false);
    }
  };

  // ── OTOMATİK KONUM BULMA (GEOLOCATION + OPEN-METEO) ───────────
  const handleLocateMe = async (charOverride = null) => {
    setIsLocating(true);
    setWeatherFetchError(null);

    try {
      const { weatherData: wd, realTimeInfo: info } = await fetchWeatherByGeolocation();
      setLocation(info.city);
      launchSceneWithWeather(wd, info, charOverride);
    } catch (err) {
      setWeatherFetchError(err.message || 'Konum bilgisi alınamadı.');
    } finally {
      setIsLocating(false);
    }
  };

  // ── TEK TIKLA: RASTGELE KARAKTER + OTOMATİK KONUM ─────────────
  const handleQuickRandomStart = () => {
    const randomChar = createRandomCharacter();
    handleLocateMe(randomChar);
  };

  // ── HIZLI CANLI ÖNİZLEME (ŞEHİR/GPS OLMADAN DENEME) ───────────
  const handleQuickWeatherPreview = (preset) => {
    const nextWeather = {
      condition: preset.condition,
      temp: mapTempToLabel(preset.tempC),
    };
    const simulatedInfo = {
      city: 'Canlı Önizleme',
      temp: preset.tempC,
      desc: preset.desc,
      feelsLike: preset.tempC - 1,
      humidity: preset.condition.includes('Yağmur') || preset.condition.includes('Fırtına') ? 84 : preset.condition.includes('Kar') ? 76 : 48,
      wind: preset.condition === 'Rüzgarlı' ? 38 : preset.condition.includes('Fırtına') ? 45 : 12,
      tempMin: preset.tempC - 3,
      tempMax: preset.tempC + 3,
      visibility: preset.condition === 'Sisli' ? '1.8' : '10.0',
      clouds: preset.condition === 'Güneşli' || preset.condition === 'Açık (Gece)' ? 8 : 82,
    };
    launchSceneWithWeather(nextWeather, simulatedInfo);
  };

  // ── SONUÇ EKRANINDA CANLI HAVA DURUMU DEĞİŞTİRME ──────────────
  const handleSwitchWeatherLive = (condLabel) => {
    const tempHint =
      condLabel === 'Kavurucu Güneş'
        ? 34
        : condLabel === 'Güneşli'
        ? 25
        : condLabel === 'Parçalı Bulutlu'
        ? 19
        : condLabel === 'Karlı'
        ? 0
        : condLabel === 'Tipi / Kar Fırtınası'
        ? -6
        : condLabel === 'Yağmurlu' || condLabel === 'Sağanak / Fırtına' || condLabel === 'Dolu' || condLabel === 'Kasırga'
        ? 11
        : condLabel === 'Açık (Gece)'
        ? 17
        : 13;

    const nextWeather = {
      condition: condLabel,
      temp: mapTempToLabel(tempHint),
    };
    setWeatherData(nextWeather);
    setRealTimeInfo((prev) =>
      prev
        ? { ...prev, temp: tempHint, desc: condLabel }
        : {
            city: 'Canlı Önizleme',
            temp: tempHint,
            desc: condLabel,
            feelsLike: tempHint - 1,
            humidity: 60,
            wind: 16,
            tempMin: tempHint - 3,
            tempMax: tempHint + 3,
            visibility: '10.0',
            clouds: 40,
          }
    );

    const ranked = rankCatalogForWeather(sel.modelType, condLabel, nextWeather.temp);
    setRankedOutfits(ranked);
    setCurrentIndex(0);
    applyOutfitToSelection(ranked[0], sel);
  };

  // ── SONRAKİ KOMBİN (ANLIK DÖNGÜ) ──────────────────────────────
  const handleLoopNext = (e) => {
    if (e) e.stopPropagation();
    if (rankedOutfits.length <= 1) return;
    const nextIdx = (currentIndex + 1) % rankedOutfits.length;
    setCurrentIndex(nextIdx);
    applyOutfitToSelection(rankedOutfits[nextIdx], sel);
  };

  // ── RASTGELE KOMBİN (SONUÇ EKRANI) ────────────────────────────
  const handleRandomOutfitResult = () => {
    if (!rankedOutfits.length) return;
    const candidates = rankedOutfits.filter((_, idx) => idx !== currentIndex);
    const pick = getRandom(candidates.length ? candidates : rankedOutfits);
    const idx = rankedOutfits.findIndex((o) => o.id === pick.id);
    setCurrentIndex(idx >= 0 ? idx : 0);
    applyOutfitToSelection(pick, sel);
  };

  // ── CİNSİYET DEĞİŞTİRME ───────────────────────────────────────
  const handleGenderChange = (m) => {
    const nextChar = { ...sel, modelType: m, hairStyle: CONFIG[m].hair[0] };
    setSel(nextChar);
    if (view === 'result') {
      const ranked = rankCatalogForWeather(m, weatherData.condition, weatherData.temp);
      setRankedOutfits(ranked);
      setCurrentIndex(0);
      applyOutfitToSelection(ranked[0], nextChar);
    }
  };

  // ── MANUEL PARÇA/RENK SEÇİMİ (EN YAKIN PIXAR EŞLEŞMESİ) ───────
  const handleManualOutfitChange = (patch) => {
    const nextSel = { ...sel, ...patch };
    setSel(nextSel);
    const matched = findBestMatchingOutfit(nextSel, weatherData.condition, weatherData.temp);
    if (matched) {
      setActiveOutfit(matched);
      const idx = rankedOutfits.findIndex((o) => o.id === matched.id);
      if (idx >= 0) setCurrentIndex(idx);
    }
  };

  const resetApp = () => {
    setView('input');
    setShowWeatherPopup(false);
    setShowLightbox(false);
  };

  const C = CONFIG[sel.modelType];
  const isBusyWeather = isFetchingWeather || isLocating;
  const ActiveWeatherIcon = useMemo(
    () => WEATHER_ICON_MAP[weatherData.condition] || Sun,
    [weatherData.condition]
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans text-white flex flex-col" style={{ background: '#05050A' }}>
      {/* ── LIQUID GLASS BACKGROUND ORBS ── */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-600/25 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse-slow" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="fixed top-[30%] left-[40%] w-[40vw] h-[40vw] bg-pink-500/15 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 flex-1 flex flex-col w-full">
        {/* ── İLK AÇILIŞ (INPUT) EKRANI ── */}
        {view === 'input' && (
          <div className="max-w-2xl mx-auto w-full p-6 lg:p-10 flex flex-col gap-6 animate-in pb-20">
            {/* Logo / Header */}
            <div className="flex flex-col items-center justify-center text-center mt-2 mb-1">
              <div
                className="w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl mb-4 border border-white/20"
                style={{ background: 'linear-gradient(135deg, #FF9A9E, #FECFEF)' }}
              >
                <Sparkles className="w-8 h-8 text-pink-600" />
              </div>
              <h1 className="text-2xl font-black tracking-[0.15em] uppercase text-white drop-shadow-lg">
                Bugün Ne Giysem?
              </h1>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-violet-300 mt-2 opacity-85">
                Canlı Pencere &amp; Pixar Stil • 0 API
              </p>
            </div>

            {/* Tek Tıkla Hızlı Başlat */}
            <button
              type="button"
              onClick={handleQuickRandomStart}
              disabled={isBusyWeather}
              className="w-full py-4 px-6 rounded-3xl font-black text-[11px] uppercase tracking-[0.14em] flex items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.01] disabled:opacity-50 backdrop-blur-xl cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, rgba(124, 106, 245, 0.9), rgba(236, 72, 153, 0.8))',
                border: '1px solid rgba(255,255,255,0.35)',
                boxShadow: '0 8px 32px rgba(124, 106, 245, 0.35), inset 0 1px 0 rgba(255,255,255,0.3)',
              }}
            >
              {isBusyWeather ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {isLocating
                  ? 'Konum Bulunuyor...'
                  : 'Beni Şaşırt (Otomatik Konum + Rastgele Karakter)'}
              </span>
            </button>

            {/* 1. Karakter Seçimi */}
            <PanelCard>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <p className="text-[14px] font-black text-white mb-1 drop-shadow-md">Kendi Modelini Yarat</p>
                  <p className="text-[10px] text-white/60">
                    İstersen manuel seç, istersen tek tıkla rastgele karakter oluştur.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={createRandomCharacter}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 transition-all text-[10px] font-black uppercase tracking-wider whitespace-nowrap cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5 text-violet-300" />
                  <span>Rastgele</span>
                </button>
              </div>

              <SectionLabel icon={Users}>Cinsiyet</SectionLabel>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {['Woman', 'Man'].map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => handleGenderChange(m)}
                    className="py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all duration-300 cursor-pointer"
                    style={{
                      background: sel.modelType === m ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${sel.modelType === m ? 'rgba(255,255,255,0.6)' : G.glassBorder}`,
                      color: sel.modelType === m ? '#FFF' : 'rgba(255,255,255,0.5)',
                      boxShadow: sel.modelType === m ? '0 0 20px rgba(255,255,255,0.15)' : 'none',
                    }}
                  >
                    {m === 'Woman' ? 'Kadın' : 'Erkek'}
                  </button>
                ))}
              </div>

              <SectionLabel>Saç Stili</SectionLabel>
              <div className="flex flex-wrap gap-2 mb-6">
                {C.hair.map((h) => (
                  <Chip key={h} active={sel.hairStyle === h} onClick={() => setSels({ hairStyle: h })} size="md">
                    {h}
                  </Chip>
                ))}
              </div>

              <ColorSwatch
                colors={HAIR_COLORS}
                current={sel.hairColor}
                onChange={(v) => setSels({ hairColor: v })}
                label="Saç Rengi"
              />
            </PanelCard>

            {/* 2. Şehir & Otomatik Konum Sorgulama */}
            <PanelCard>
              <div className="mb-5">
                <p className="text-[14px] font-black text-white mb-1 drop-shadow-md">Şehrindeki Durum Ne?</p>
                <p className="text-[10px] text-white/60">
                  Konumunu otomatik bul veya şehrini yaz; canlı pencere animasyonu ve kombinin anında açılsın.
                </p>
              </div>
              <SectionLabel icon={MapPin}>Gerçek Zamanlı Hava Durumu</SectionLabel>
              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleLocateMe()}
                    disabled={isBusyWeather}
                    title="Konumumu Otomatik Bul"
                    className="disabled:opacity-50 text-white px-4 rounded-2xl transition-all flex items-center justify-center backdrop-blur-md border border-white/20 bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    <LocateFixed className={`w-5 h-5 text-violet-300 ${isLocating ? 'animate-pulse' : ''}`} />
                  </button>
                  <input
                    type="text"
                    placeholder="Şehir girin (örn: İstanbul, Ankara, İzmir)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCitySearch()}
                    className="flex-1 bg-white/5 border border-white/20 rounded-2xl px-5 py-4 text-[12px] text-white placeholder-white/40 focus:outline-none focus:border-white/60 focus:bg-white/10 transition-all backdrop-blur-md"
                  />
                  <button
                    type="button"
                    onClick={handleCitySearch}
                    disabled={isBusyWeather || !location.trim()}
                    className="disabled:opacity-50 text-white px-6 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all flex items-center justify-center backdrop-blur-md shadow-lg hover:scale-105 cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, rgba(124, 106, 245, 0.9), rgba(155, 140, 247, 0.9))',
                      border: '1px solid rgba(255,255,255,0.4)',
                      boxShadow: '0 4px 20px rgba(124, 106, 245, 0.5)',
                    }}
                  >
                    {isFetchingWeather ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Sorgula'}
                  </button>
                </div>

                {weatherFetchError && (
                  <p className="text-pink-400 text-[10px] mt-1 font-bold leading-relaxed drop-shadow-md px-2">
                    {weatherFetchError}
                  </p>
                )}

                {/* Hızlı Canlı Önizleme Kısayolları */}
                <div className="pt-3 mt-1 border-t border-white/10">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/45 mb-2.5">
                    Veya Canlı Pencereyi Hemen Dene
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_WEATHER_PRESETS.map((preset) => {
                      const Icon = WEATHER_ICON_MAP[preset.condition] || Sun;
                      return (
                        <button
                          type="button"
                          key={preset.condition}
                          onClick={() => handleQuickWeatherPreview(preset)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 hover:border-white/35 transition-all text-[10px] font-bold text-white/85 cursor-pointer"
                        >
                          <Icon className="w-3.5 h-3.5 text-violet-300" />
                          <span>{preset.condition}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </PanelCard>
          </div>
        )}

        {/* ── SONUÇ (RESULT) EKRANI ── */}
        {view === 'result' && (
          <div className="max-w-6xl mx-auto w-full p-5 lg:p-10 flex flex-col lg:flex-row items-start justify-center gap-8 animate-in pb-20">
            {/* SOL TARAF: Canlı 3 Katmanlı Pixar Sahnesi */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:sticky lg:top-8">
              <div className="w-full max-w-[460px] relative">
                {/* Ana Canlı Sahne Çerçevesi */}
                <div
                  className="w-full rounded-[32px] overflow-hidden relative z-10 backdrop-blur-xl border border-white/20 shadow-2xl"
                  style={{
                    aspectRatio: '3/4',
                    boxShadow: `0 0 80px ${G.accentGlow}, inset 0 2px 0 0 rgba(255,255,255,0.2)`,
                  }}
                >
                  <PixarStage condition={weatherData.condition} outfit={activeOutfit} sel={sel} />

                  {/* Sol Üst: Canlı Rozet & Kombin Sayacı */}
                  <div
                    className="absolute top-5 left-5 z-30 flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border border-white/25"
                    style={{ background: 'rgba(10,12,20,0.45)' }}
                  >
                    <ActiveWeatherIcon className="w-3.5 h-3.5 text-amber-300" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-white">
                      {weatherData.condition}
                    </span>
                    {rankedOutfits.length > 1 && (
                      <span className="text-[9px] font-bold text-white/65 pl-1 border-l border-white/20">
                        {currentIndex + 1}/{rankedOutfits.length}
                      </span>
                    )}
                  </div>

                  {/* Sağ Üst: Tam Ekran Önizleme */}
                  <button
                    type="button"
                    onClick={() => setShowLightbox(true)}
                    title="Tam Ekran Canlı Görünüm"
                    className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all hover:scale-105 z-30 cursor-pointer"
                    style={{ background: 'rgba(0,0,0,0.42)', border: '1px solid rgba(255,255,255,0.25)' }}
                  >
                    <Eye className="w-5 h-5 text-white/90" />
                  </button>

                  {/* Alt Banner: Tıklanabilir Hava Durumu & Kombin Özeti */}
                  <div
                    onClick={() => setShowWeatherPopup(true)}
                    className={`absolute bottom-5 left-5 ${
                      rankedOutfits.length > 1 ? 'right-24' : 'right-5'
                    } p-4 rounded-3xl backdrop-blur-md overflow-hidden border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.45)] cursor-pointer hover:bg-white/20 transition-all duration-300 z-30`}
                    style={{ background: 'rgba(15, 18, 30, 0.45)', WebkitBackdropFilter: 'blur(20px)' }}
                  >
                    <p className="text-[12px] font-black text-white drop-shadow-md">
                      {realTimeInfo
                        ? `${realTimeInfo.city} • ${realTimeInfo.temp}°C`
                        : `${weatherData.condition} / ${weatherData.temp}`}
                    </p>
                    <p className="text-[9px] text-white/90 mt-1.5 uppercase tracking-wider line-clamp-1 drop-shadow-md">
                      {[sel.outer && sel.outer !== 'Yok' ? sel.outer : sel.upper, sel.lower]
                        .filter(Boolean)
                        .join(' & ')}
                    </p>
                  </div>

                  {/* Sonraki Kombin Döngü Butonu */}
                  {rankedOutfits.length > 1 && (
                    <div className="absolute right-5 bottom-5 z-30">
                      <button
                        type="button"
                        onClick={handleLoopNext}
                        title="Sonraki Kombin"
                        className="w-14 h-14 rounded-full flex items-center justify-center relative overflow-hidden group shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all hover:scale-110 border border-white/35 cursor-pointer"
                        style={{ background: 'rgba(255, 255, 255, 0.25)', WebkitBackdropFilter: 'blur(20px)' }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        <ChevronRight className="w-7 h-7 text-white group-hover:translate-x-0.5 transition-transform drop-shadow-lg" />
                      </button>
                    </div>
                  )}

                  {/* ── DETAYLI HAVA DURUMU POPUP ── */}
                  {showWeatherPopup && (
                    <div
                      className="absolute inset-0 z-40 flex items-center justify-center p-6 backdrop-blur-xl animate-in"
                      style={{ background: 'rgba(0,0,0,0.48)' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowWeatherPopup(false);
                      }}
                    >
                      <div
                        className="w-full p-6 rounded-[24px] border border-white/25 shadow-2xl relative flex flex-col items-center text-center"
                        style={{ background: 'rgba(20,24,40,0.72)', WebkitBackdropFilter: 'blur(30px)' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                          onClick={() => setShowWeatherPopup(false)}
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>

                        <MapPin className="w-8 h-8 text-violet-300 mb-3 drop-shadow-lg" />
                        <h3 className="text-2xl font-black text-white drop-shadow-md mb-1">
                          {realTimeInfo ? realTimeInfo.city : weatherData.condition}
                        </h3>
                        <p className="text-xs text-white/80 uppercase tracking-widest mb-6">
                          {realTimeInfo ? realTimeInfo.desc : weatherData.temp}
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4 w-full border-t border-white/20 pt-6">
                          <div className="flex flex-col items-center justify-center">
                            <Thermometer className="w-5 h-5 text-white/70 mb-2" />
                            <span className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Hissedilen</span>
                            <span className="text-sm font-bold text-white drop-shadow-md">
                              {realTimeInfo ? `${realTimeInfo.feelsLike}°` : '-'}
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center border-l sm:border-r border-white/10">
                            <CloudRain className="w-5 h-5 text-white/70 mb-2" />
                            <span className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Nem</span>
                            <span className="text-sm font-bold text-white drop-shadow-md">
                              {realTimeInfo ? `%${realTimeInfo.humidity}` : '-'}
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center">
                            <Wind className="w-5 h-5 text-white/70 mb-2" />
                            <span className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Rüzgar</span>
                            <span className="text-sm font-bold text-white drop-shadow-md">
                              {realTimeInfo ? `${realTimeInfo.wind}` : '-'}{' '}
                              <span className="text-[10px] font-normal">km/s</span>
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center pt-2 sm:pt-0 sm:border-t-0 border-t border-white/10">
                            <Focus className="w-5 h-5 text-white/70 mb-2" />
                            <span className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Görüş</span>
                            <span className="text-sm font-bold text-white drop-shadow-md">
                              {realTimeInfo ? `${realTimeInfo.visibility} km` : '-'}
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center border-l sm:border-r border-white/10 pt-2 sm:pt-0 sm:border-t-0 border-t border-white/10">
                            <Cloud className="w-5 h-5 text-white/70 mb-2" />
                            <span className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Bulutluluk</span>
                            <span className="text-sm font-bold text-white drop-shadow-md">
                              {realTimeInfo ? `%${realTimeInfo.clouds}` : '-'}
                            </span>
                          </div>
                          <div className="flex flex-col items-center justify-center pt-2 sm:pt-0 sm:border-t-0 border-t border-white/10">
                            <Sun className="w-5 h-5 text-white/70 mb-2" />
                            <span className="text-[9px] text-white/50 uppercase tracking-widest mb-1">Min/Maks</span>
                            <span className="text-sm font-bold text-white drop-shadow-md">
                              {realTimeInfo ? `${realTimeInfo.tempMin}° / ${realTimeInfo.tempMax}°` : '-'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Pencere Hava Durumu Canlı Test Çubuğu */}
                <div className="mt-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/45 mb-2 px-1">
                    Pencere Hava Animasyonunu Değiştir
                  </p>
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {WEATHER_CONDITIONS.map((w) => {
                      const WIcon = WEATHER_ICON_MAP[w.label] || Sun;
                      const isActive = weatherData.condition === w.label;
                      return (
                        <button
                          type="button"
                          key={w.label}
                          onClick={() => handleSwitchWeatherLive(w.label)}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-[9px] font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer"
                          style={
                            isActive
                              ? {
                                  background: 'rgba(124,106,245,0.32)',
                                  borderColor: 'rgba(180,170,255,0.65)',
                                  color: '#FFF',
                                }
                              : {
                                  background: 'rgba(255,255,255,0.04)',
                                  borderColor: 'rgba(255,255,255,0.12)',
                                  color: 'rgba(255,255,255,0.6)',
                                }
                          }
                        >
                          <WIcon className="w-3 h-3" style={{ color: isActive ? '#FFF' : w.color }} />
                          <span>{w.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* SAĞ TARAF: Kombin Detayları ve Özelleştirme */}
            <div className="w-full lg:w-1/2 flex flex-col gap-5 relative z-10 max-w-[520px] mx-auto lg:mx-0">
              {/* Başlık ve Hızlı Aksiyonlar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                <div>
                  <h2 className="text-[18px] font-black uppercase tracking-widest drop-shadow-md text-white">
                    {activeOutfit?.title || 'Kombin Detayları'}
                  </h2>
                  <p className="text-[10px] text-violet-300 uppercase tracking-widest mt-1 opacity-85">
                    {weatherData.condition} • {weatherData.temp}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRandomOutfitResult}
                    className="flex items-center gap-1.5 py-2 px-3.5 rounded-xl backdrop-blur-md border border-white/20 bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5 text-violet-300" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white">Değiştir</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetApp}
                    className="flex items-center gap-1.5 py-2 px-3.5 rounded-xl backdrop-blur-md border border-white/20 bg-white/5 hover:bg-white/15 transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-white" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white">Yeni Arama</span>
                  </button>
                </div>
              </div>

              {/* Hızlı Cinsiyet Geçişi */}
              <div className="grid grid-cols-2 gap-2.5">
                {['Woman', 'Man'].map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => handleGenderChange(m)}
                    className="py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all cursor-pointer"
                    style={{
                      background: sel.modelType === m ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${sel.modelType === m ? 'rgba(255,255,255,0.5)' : G.glassBorder}`,
                      color: sel.modelType === m ? '#FFF' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {m === 'Woman' ? 'Kadın Model' : 'Erkek Model'}
                  </button>
                ))}
              </div>

              <PanelCard>
                <SectionLabel icon={Shirt}>Üst Giyim</SectionLabel>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {C.upper.map((v) => (
                    <Chip
                      key={v}
                      active={sel.upper === v}
                      onClick={() => handleManualOutfitChange({ upper: v })}
                      size="sm"
                    >
                      {v}
                    </Chip>
                  ))}
                </div>
                <ColorSwatch
                  colors={CLOTH_COLORS}
                  current={sel.upperColor}
                  onChange={(v) => handleManualOutfitChange({ upperColor: v })}
                  label="Renk"
                />
              </PanelCard>

              <PanelCard>
                <SectionLabel>Alt Giyim</SectionLabel>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {C.lower.map((v) => (
                    <Chip
                      key={v}
                      active={sel.lower === v}
                      onClick={() => handleManualOutfitChange({ lower: v })}
                      size="sm"
                    >
                      {v}
                    </Chip>
                  ))}
                </div>
                <ColorSwatch
                  colors={CLOTH_COLORS}
                  current={sel.lowerColor}
                  onChange={(v) => handleManualOutfitChange({ lowerColor: v })}
                  label="Renk"
                />
              </PanelCard>

              <PanelCard>
                <SectionLabel>Dış Giyim</SectionLabel>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {C.outer.map((v) => (
                    <Chip
                      key={v}
                      active={sel.outer === v}
                      onClick={() => handleManualOutfitChange({ outer: v })}
                      size="sm"
                    >
                      {v}
                    </Chip>
                  ))}
                </div>
                {sel.outer !== 'Yok' && sel.outer !== '' && (
                  <ColorSwatch
                    colors={CLOTH_COLORS}
                    current={sel.outerColor}
                    onChange={(v) => handleManualOutfitChange({ outerColor: v })}
                    label="Renk"
                  />
                )}
              </PanelCard>

              <PanelCard>
                <SectionLabel>Ayakkabı</SectionLabel>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {C.shoes.map((v) => (
                    <Chip
                      key={v}
                      active={sel.shoes === v}
                      onClick={() => handleManualOutfitChange({ shoes: v })}
                      size="sm"
                    >
                      {v}
                    </Chip>
                  ))}
                </div>
                <ColorSwatch
                  colors={CLOTH_COLORS}
                  current={sel.shoeColor}
                  onChange={(v) => handleManualOutfitChange({ shoeColor: v })}
                  label="Renk"
                />
              </PanelCard>
            </div>
          </div>
        )}
      </div>

      {/* ── TAM EKRAN CANLI SAHNE LIGHTBOX ── */}
      {showLightbox && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-8 backdrop-blur-2xl bg-black/85 animate-in"
          onClick={() => setShowLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setShowLightbox(false)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center border border-white/25 cursor-pointer z-50"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div
            className="w-full max-w-[540px] rounded-[32px] overflow-hidden border border-white/25 shadow-2xl"
            style={{ aspectRatio: '3/4' }}
            onClick={(e) => e.stopPropagation()}
          >
            <PixarStage condition={weatherData.condition} outfit={activeOutfit} sel={sel} />
          </div>
        </div>
      )}

      {/* ── ERROR TOAST ── */}
      {error && (
        <div
          className="fixed top-5 right-5 z-[200] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl animate-in backdrop-blur-xl"
          style={{ background: 'rgba(255,0,0,0.2)', border: '1px solid rgba(255,100,100,0.5)' }}
        >
          <AlertCircle className="w-5 h-5 text-red-300 flex-shrink-0 drop-shadow-md" />
          <p className="text-[11px] font-bold text-white drop-shadow-md">{error}</p>
          <button type="button" onClick={() => setError(null)} className="ml-2 cursor-pointer">
            <X className="w-4 h-4 text-white/70 hover:text-white transition-colors" />
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
