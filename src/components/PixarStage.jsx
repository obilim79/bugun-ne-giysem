import React, { useState, useCallback } from 'react';
import WeatherWindowCanvas from './WeatherWindowCanvas';
import DynamicAvatar from './DynamicAvatar';
import roomImg from '../assets/room.webp';

/**
 * 3 Katmanlı Canlı Pixar Sahnesi:
 * 1. Katman: Şeffaf pencerenin arkasındaki 60fps canlı hava durumu Canvas'ı
 * 2. Katman: Şeffaf cam kesimli Pixar oturma odası + hava durumuna duyarlı ortam ışığı
 * 3. Katman: Zemin temas gölgesi + sağ üçte birde duran Pixar karakteri
 */
const PixarStage = ({ condition = 'Güneşli', outfit, sel }) => {
  const [stormFlash, setStormFlash] = useState(false);

  const handleFlash = useCallback(() => {
    setStormFlash(true);
    setTimeout(() => setStormFlash(false), 160);
  }, []);

  const isNight = condition === 'Açık (Gece)';
  const isSunny = ['Kavurucu Güneş', 'Güneşli', 'Parçalı Bulutlu'].includes(condition);
  const isRainOrStorm = ['Yağmurlu', 'Sağanak / Fırtına', 'Dolu', 'Kasırga', 'Hafif Çisenti'].includes(condition);
  const isSnow = ['Karlı', 'Tipi / Kar Fırtınası'].includes(condition);

  // Ortam ışık filtresi (oda + karakter bütünlüğü)
  const roomFilter = isNight
    ? 'brightness(0.62) saturate(0.92) contrast(1.06)'
    : isRainOrStorm
    ? 'brightness(0.84) saturate(0.88) hue-rotate(-4deg)'
    : isSnow
    ? 'brightness(0.96) saturate(0.92) contrast(1.03)'
    : condition === 'Kavurucu Güneş'
    ? 'brightness(1.06) saturate(1.08)'
    : 'brightness(1.0) saturate(1.02)';

  const charFilter = isNight
    ? 'brightness(0.78) saturate(0.96) drop-shadow(0 12px 22px rgba(0,0,0,0.45))'
    : isRainOrStorm
    ? 'brightness(0.91) saturate(0.94) drop-shadow(0 12px 18px rgba(0,0,0,0.35))'
    : 'brightness(1.0) drop-shadow(0 12px 18px rgba(0,0,0,0.28))';

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#12131c]">
      {/* ── KATMAN 1: Pencere Dışı Canlı Hava Durumu Animasyonu ── */}
      <div
        className="absolute z-0 overflow-hidden"
        style={{
          left: '24.2%',
          top: '14.0%',
          width: '51.6%',
          height: '56.4%',
        }}
      >
        <WeatherWindowCanvas condition={condition} onFlash={handleFlash} />
      </div>

      {/* ── KATMAN 2: Şeffaf Pencereli Pixar Oturma Odası ── */}
      <img
        src={roomImg}
        alt="Pixar Oturma Odası"
        className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none transition-[filter] duration-700"
        style={{ filter: roomFilter }}
        draggable={false}
      />

      {/* Güneşli havalarda pencereden odaya vuran sıcak ışık hüzmesi */}
      {isSunny && (
        <div
          className="absolute inset-0 z-[15] pointer-events-none animate-sun-sway"
          style={{
            background:
              condition === 'Kavurucu Güneş'
                ? 'linear-gradient(128deg, rgba(255,228,150,0.28) 12%, rgba(255,215,120,0.12) 48%, transparent 74%)'
                : 'linear-gradient(128deg, rgba(255,240,190,0.20) 14%, rgba(255,235,170,0.08) 46%, transparent 72%)',
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Gece modunda sağdaki lambaderden yayılan sıcak sarı ışık parıltısı */}
      {isNight && (
        <div
          className="absolute inset-0 z-[15] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 92% 54%, rgba(255, 198, 108, 0.42) 0%, rgba(255, 174, 72, 0.16) 24%, rgba(16, 24, 62, 0.18) 65%)',
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Yağmurlu/fırtınalı havalarda sinematik serin atmosfer tonu */}
      {isRainOrStorm && (
        <div
          className="absolute inset-0 z-[15] pointer-events-none transition-opacity duration-500"
          style={{
            background: 'linear-gradient(180deg, rgba(55, 95, 145, 0.16) 0%, rgba(15, 25, 45, 0.22) 100%)',
          }}
        />
      )}

      {/* ── KATMAN 3: Karakterin Zemin Gölgesi + Pixar Karakteri ── */}
      <div
        className="absolute z-20 pointer-events-none"
        style={{
          left: '69%',
          bottom: '14.5%',
          width: '28%',
          height: '4%',
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at center, rgba(20, 12, 6, 0.46) 0%, rgba(20, 12, 6, 0.15) 54%, transparent 76%)',
          filter: 'blur(3px)',
        }}
      />

      <div
        key={outfit?.id || `${sel.modelType}-${sel.upper}`}
        className="absolute z-20 pointer-events-none flex items-end justify-center animate-char-enter"
        style={{
          left: '69.5%',
          bottom: '15.8%',
          height: '58%',
          width: '35%',
          transform: 'translateX(-50%)',
        }}
      >
        {outfit?.image ? (
          <img
            src={outfit.image}
            alt={outfit.title || 'Pixar Kombin Karakteri'}
            className="max-h-full max-w-full object-contain transition-[filter] duration-500"
            style={{ filter: charFilter }}
            draggable={false}
          />
        ) : (
          <div className="h-full w-full flex items-end justify-center" style={{ filter: charFilter }}>
            <DynamicAvatar sel={sel} condition={condition} />
          </div>
        )}
      </div>

      {/* Şimşek çaktığında tüm odayı anlık aydınlatan flaş katmanı */}
      <div
        className="absolute inset-0 z-30 pointer-events-none transition-opacity duration-150"
        style={{
          background: 'radial-gradient(circle at 50% 35%, rgba(225, 240, 255, 0.55), rgba(180, 210, 255, 0.18))',
          opacity: stormFlash ? 1 : 0,
        }}
      />
    </div>
  );
};

export default PixarStage;
