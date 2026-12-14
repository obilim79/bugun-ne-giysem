import React from 'react';
import { CLOTH_COLORS, HAIR_COLORS, getColorHex } from '../data/catalog';

function shadeHex(hex, percent) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + Math.round(2.55 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + Math.round(2.55 * percent)));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + Math.round(2.55 * percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * Statik WebP görseli henüz eklenmemiş erkek kombinleri için
 * seçilen her kıyafet ve rengi anında 3D gölgeli stilize olarak çizen dinamik karakter.
 */
const DynamicAvatar = ({ sel, condition }) => {
  const hairHex = getColorHex(sel.hairColor, HAIR_COLORS);
  const hairDark = shadeHex(hairHex, -18);
  const upperHex = getColorHex(sel.upperColor, CLOTH_COLORS);
  const upperDark = shadeHex(upperHex, -16);
  const upperLight = shadeHex(upperHex, 14);
  const outerHex = getColorHex(sel.outerColor, CLOTH_COLORS);
  const outerDark = shadeHex(outerHex, -18);
  const outerLight = shadeHex(outerHex, 12);
  const lowerHex = getColorHex(sel.lowerColor, CLOTH_COLORS);
  const lowerDark = shadeHex(lowerHex, -16);
  const shoeHex = getColorHex(sel.shoeColor, CLOTH_COLORS);
  const shoeDark = shadeHex(shoeHex, -20);

  const hasOuter = sel.outer && sel.outer !== 'Yok';
  const isLongCoat = ['Kaban', 'Deri Kaban', 'Trençkot', 'Kışlık Parka'].includes(sel.outer);
  const isPuffy = ['Şişme Mont', 'Kışlık Parka', 'Yelek'].includes(sel.outer);
  const isHooded =
    hasOuter &&
    ['Yağmurluk', 'Şişme Mont', 'Kışlık Parka', 'Rüzgarlık', 'Softshell Ceket'].includes(sel.outer) &&
    ['Yağmurlu', 'Sağanak / Fırtına', 'Karlı', 'Tipi / Kar Fırtınası', 'Dolu', 'Kasırga'].includes(condition);

  const isShorts = sel.lower?.includes('Şort');
  const isSleeveless = sel.upper === 'Askılı Atlet';
  const isShortSleeve = ['Bisiklet Yaka Tişört', 'V Yaka Tişört', 'Polo Tişört', 'Keten Gömlek'].includes(sel.upper);
  const isTurtleneck = sel.upper === 'Boğazlı Kazak';
  const isBoots = sel.shoes?.includes('Bot') || sel.shoes?.includes('Çizme');
  const isSandals = sel.shoes === 'Sandalet' || sel.shoes === 'Terlik';

  return (
    <svg
      viewBox="0 0 220 560"
      className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.32)]"
      role="img"
      aria-label="Dinamik Stilize Karakter"
    >
      <defs>
        <radialGradient id="skinGrad" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE1C6" />
          <stop offset="65%" stopColor="#F1BC96" />
          <stop offset="100%" stopColor="#D79973" />
        </radialGradient>
        <linearGradient id="upperGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={upperLight} />
          <stop offset="55%" stopColor={upperHex} />
          <stop offset="100%" stopColor={upperDark} />
        </linearGradient>
        <linearGradient id="outerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={outerLight} />
          <stop offset="50%" stopColor={outerHex} />
          <stop offset="100%" stopColor={outerDark} />
        </linearGradient>
        <linearGradient id="lowerGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={lowerDark} />
          <stop offset="45%" stopColor={lowerHex} />
          <stop offset="100%" stopColor={lowerDark} />
        </linearGradient>
        <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hairHex} />
          <stop offset="100%" stopColor={hairDark} />
        </linearGradient>
      </defs>

      {/* Kapüşon arka */}
      {isHooded && (
        <path
          d="M54 118 C48 48, 72 22, 110 22 C148 22, 172 48, 166 118 L156 148 L64 148 Z"
          fill={outerDark}
        />
      )}

      {/* Boyun */}
      <rect x="96" y="108" width="28" height="30" rx="12" fill="url(#skinGrad)" />

      {/* Kulaklar */}
      <ellipse cx="72" cy="84" rx="7" ry="11" fill="#E8B08A" />
      <ellipse cx="148" cy="84" rx="7" ry="11" fill="#E8B08A" />

      {/* Baş */}
      <rect x="74" y="38" width="72" height="82" rx="34" fill="url(#skinGrad)" />

      {/* Saç */}
      {sel.hairStyle !== 'Sıfır numara' ? (
        <path
          d={
            sel.hairStyle === 'Orta boy dalgalı'
              ? 'M70 76 C68 38, 86 24, 112 25 C140 26, 154 44, 150 76 C146 58, 136 52, 118 52 C98 52, 82 54, 70 76 Z'
              : 'M72 68 C72 36, 90 25, 112 26 C138 27, 150 42, 148 68 C142 54, 128 48, 108 49 C90 50, 79 54, 72 68 Z'
          }
          fill="url(#hairGrad)"
        />
      ) : (
        <path
          d="M75 62 C78 40, 94 32, 110 32 C126 32, 142 40, 145 62 C136 50, 122 46, 110 46 C98 46, 84 50, 75 62 Z"
          fill="url(#hairGrad)"
          opacity="0.85"
        />
      )}

      {/* Yüz özellikleri (Pixar tarzı büyük canlı gözler) */}
      <g>
        {/* Kaşlar */}
        <path d="M85 69 Q95 65 103 68" stroke={hairDark} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M117 68 Q125 65 135 69" stroke={hairDark} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        {/* Gözler */}
        <ellipse cx="95" cy="80" rx="7.5" ry="8.5" fill="#FFFFFF" />
        <ellipse cx="125" cy="80" rx="7.5" ry="8.5" fill="#FFFFFF" />
        <circle cx="96" cy="80" r="4.8" fill="#4A2E1B" />
        <circle cx="126" cy="80" r="4.8" fill="#4A2E1B" />
        <circle cx="96" cy="80" r="2.4" fill="#181210" />
        <circle cx="126" cy="80" r="2.4" fill="#181210" />
        <circle cx="94" cy="78" r="1.7" fill="#FFFFFF" />
        <circle cx="124" cy="78" r="1.7" fill="#FFFFFF" />
        {/* Burun & Gülümseme */}
        <path d="M110 83 Q107 92 112 94" stroke="#CE906B" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M98 102 Q110 111 122 102" stroke="#B66A52" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </g>

      {/* Kollar (Ten) */}
      <path d="M62 150 L44 268 L58 272 L76 168 Z" fill="url(#skinGrad)" />
      <path d="M158 150 L176 268 L162 272 L144 168 Z" fill="url(#skinGrad)" />
      {/* Eller */}
      <circle cx="50" cy="276" r="10" fill="url(#skinGrad)" />
      <circle cx="170" cy="276" r="10" fill="url(#skinGrad)" />

      {/* Bacaklar (Ten - şort için görünür) */}
      <rect x="74" y="308" width="28" height="205" rx="12" fill="url(#skinGrad)" />
      <rect x="118" y="308" width="28" height="205" rx="12" fill="url(#skinGrad)" />

      {/* Alt Giyim (Pantolon veya Şort) */}
      {isShorts ? (
        <path
          d="M68 292 L152 292 L156 392 L117 392 L110 342 L103 392 L64 392 Z"
          fill="url(#lowerGrad)"
        />
      ) : (
        <path
          d="M69 292 L151 292 L152 508 L119 508 L110 352 L101 508 L68 508 Z"
          fill="url(#lowerGrad)"
        />
      )}

      {/* Üst Giyim Gövde */}
      <path
        d="M66 138 Q110 126 154 138 L152 298 L68 298 Z"
        fill="url(#upperGrad)"
      />

      {/* Boğazlı Kazak Yakası */}
      {isTurtleneck && (
        <rect x="93" y="118" width="34" height="24" rx="8" fill={upperDark} />
      )}

      {/* Üst Giyim Kolları */}
      {!isSleeveless && (
        isShortSleeve && !hasOuter ? (
          <>
            <path d="M68 138 L48 198 L68 205 L78 160 Z" fill="url(#upperGrad)" />
            <path d="M152 138 L172 198 L152 205 L142 160 Z" fill="url(#upperGrad)" />
          </>
        ) : (
          <>
            <path d="M68 138 L42 264 L60 268 L78 164 Z" fill="url(#upperGrad)" />
            <path d="M152 138 L178 264 L160 268 L142 164 Z" fill="url(#upperGrad)" />
          </>
        )
      )}

      {/* Dış Giyim (Ceket / Kaban / Yağmurluk / Şişme Mont) */}
      {hasOuter && (
        <g>
          {/* Sol ve sağ kanatlar */}
          <path
            d={`M64 136 L98 142 L95 ${isLongCoat ? 402 : 308} L60 ${isLongCoat ? 396 : 304} Z`}
            fill="url(#outerGrad)"
          />
          <path
            d={`M156 136 L122 142 L125 ${isLongCoat ? 402 : 308} L160 ${isLongCoat ? 396 : 304} Z`}
            fill="url(#outerGrad)"
          />
          {/* Dış giyim kolları (Yelek değilse) */}
          {sel.outer !== 'Yelek' && (
            <>
              <path d="M64 136 L38 264 L59 269 L78 162 Z" fill="url(#outerGrad)" />
              <path d="M156 136 L182 264 L161 269 L142 162 Z" fill="url(#outerGrad)" />
            </>
          )}
          {/* Şişme mont yatay dikişleri */}
          {isPuffy && (
            <g stroke={outerDark} strokeWidth="2" opacity="0.45">
              <line x1="63" y1="186" x2="96" y2="186" />
              <line x1="124" y1="186" x2="157" y2="186" />
              <line x1="62" y1="230" x2="96" y2="230" />
              <line x1="124" y1="230" x2="158" y2="230" />
              <line x1="61" y1="272" x2="95" y2="272" />
              <line x1="125" y1="272" x2="159" y2="272" />
            </g>
          )}
          {/* Yaka klapası */}
          <path d="M88 134 L102 182 L84 176 Z" fill={outerLight} opacity="0.85" />
          <path d="M132 134 L118 182 L136 176 Z" fill={outerLight} opacity="0.85" />
        </g>
      )}

      {/* Kapüşon ön çerçeve */}
      {isHooded && (
        <path
          d="M66 132 C56 60, 76 30, 110 30 C144 30, 164 60, 154 132 L144 134 C150 70, 134 42, 110 42 C86 42, 70 70, 76 134 Z"
          fill="url(#outerGrad)"
        />
      )}

      {/* Ayakkabılar */}
      {isBoots ? (
        <g>
          <path d="M68 476 L102 476 L102 526 Q102 536 86 536 L58 536 Q52 536 56 524 L68 512 Z" fill={shoeHex} />
          <path d="M118 476 L152 476 L154 524 Q158 536 146 536 L122 536 Q116 536 118 526 Z" fill={shoeHex} />
          <rect x="55" y="532" width="47" height="6" rx="3" fill={shoeDark} />
          <rect x="117" y="532" width="38" height="6" rx="3" fill={shoeDark} />
        </g>
      ) : isSandals ? (
        <g>
          <ellipse cx="80" cy="532" rx="22" ry="7" fill={shoeDark} />
          <ellipse cx="136" cy="532" rx="22" ry="7" fill={shoeDark} />
          <path d="M66 524 Q82 516 96 524" stroke={shoeHex} strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M122 524 Q138 516 152 524" stroke={shoeHex} strokeWidth="6" strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <g>
          <path d="M68 506 L102 506 L102 528 Q102 536 88 536 L56 536 Q50 536 56 522 Z" fill={shoeHex} />
          <path d="M118 506 L152 506 L156 522 Q160 536 146 536 L122 536 Q116 536 118 528 Z" fill={shoeHex} />
          <rect x="54" y="531" width="48" height="6" rx="3" fill="#FFFFFF" opacity="0.88" />
          <rect x="118" y="531" width="38" height="6" rx="3" fill="#FFFFFF" opacity="0.88" />
        </g>
      )}
    </svg>
  );
};

export default DynamicAvatar;
