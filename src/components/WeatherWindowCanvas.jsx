import React, { useEffect, useRef } from 'react';

const SKY_THEMES = {
  'Kavurucu Güneş': { top: '#1B7CED', mid: '#63BAFF', bottom: '#FFE39E', hill: '#4E8C44', tree: '#3A7234' },
  'Güneşli': { top: '#2B8FF5', mid: '#78C7FF', bottom: '#DDF2FF', hill: '#599E4E', tree: '#3F7D38' },
  'Parçalı Bulutlu': { top: '#4396E6', mid: '#8FC7F2', bottom: '#D7ECFA', hill: '#5A9154', tree: '#427041' },
  'Bulutlu': { top: '#6D7A8C', mid: '#97A3B2', bottom: '#C4CCD6', hill: '#4E6550', tree: '#3B4F3E' },
  'Sisli': { top: '#9BA7B2', mid: '#BDC7CF', bottom: '#DCE2E6', hill: '#778782', tree: '#60706B' },
  'Rüzgarlı': { top: '#4D7EA8', mid: '#8AB0CC', bottom: '#E5CFA8', hill: '#7E7A40', tree: '#9E612B' },
  'Hafif Çisenti': { top: '#5D7086', mid: '#8598AB', bottom: '#B3C0CC', hill: '#44634C', tree: '#334D3A' },
  'Yağmurlu': { top: '#33455C', mid: '#50667D', bottom: '#798EA3', hill: '#2D4939', tree: '#1F3629' },
  'Sağanak / Fırtına': { top: '#182130', mid: '#2C3A4E', bottom: '#4A5B70', hill: '#1C2E27', tree: '#13211C' },
  'Dolu': { top: '#253142', mid: '#425266', bottom: '#6C7D8F', hill: '#293D38', tree: '#1E2E2B' },
  'Kasırga': { top: '#141B24', mid: '#263340', bottom: '#3E4F5E', hill: '#1A2622', tree: '#121B18' },
  'Karlı': { top: '#7B93AB', mid: '#A8BDCF', bottom: '#DFEAF2', hill: '#DCE6EE', tree: '#9EB3C2' },
  'Tipi / Kar Fırtınası': { top: '#5B7085', mid: '#8BA0B4', bottom: '#CAD8E3', hill: '#D2DEE8', tree: '#889DAE' },
  'Açık (Gece)': { top: '#070C1F', mid: '#121D42', bottom: '#233363', hill: '#141D36', tree: '#0D1529' },
};

/**
 * Pixar oturma odasının şeffaf cam penceresinin tam arkasında çalışan
 * 60fps HTML5 Canvas canlı hava durumu motoru.
 */
const WeatherWindowCanvas = ({ condition = 'Güneşli', onFlash }) => {
  const canvasRef = useRef(null);
  const flashCallbackRef = useRef(onFlash);

  useEffect(() => {
    flashCallbackRef.current = onFlash;
  }, [onFlash]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 420;
    const H = 560;
    canvas.width = W;
    canvas.height = H;

    const theme = SKY_THEMES[condition] || SKY_THEMES['Güneşli'];
    const isNight = condition === 'Açık (Gece)';
    const isSunny = ['Kavurucu Güneş', 'Güneşli', 'Parçalı Bulutlu'].includes(condition);
    const isBlazing = condition === 'Kavurucu Güneş';
    const isCloudy = ['Parçalı Bulutlu', 'Bulutlu', 'Sisli', 'Rüzgarlı', 'Hafif Çisenti', 'Yağmurlu', 'Sağanak / Fırtına', 'Dolu', 'Kasırga'].includes(condition);
    const isRainy = ['Hafif Çisenti', 'Yağmurlu', 'Sağanak / Fırtına', 'Kasırga'].includes(condition);
    const isStorm = ['Sağanak / Fırtına', 'Kasırga'].includes(condition);
    const isHail = condition === 'Dolu';
    const isSnow = ['Karlı', 'Tipi / Kar Fırtınası'].includes(condition);
    const isBlizzard = condition === 'Tipi / Kar Fırtınası';
    const isWindy = ['Rüzgarlı', 'Kasırga'].includes(condition);
    const isFog = condition === 'Sisli';

    // Bulutlar
    const cloudCount = condition === 'Parçalı Bulutlu' ? 5 : isCloudy ? 8 : 2;
    const clouds = Array.from({ length: cloudCount }, (_, i) => ({
      x: (i / cloudCount) * (W + 160) - 80,
      y: 45 + (i % 4) * 52 + Math.random() * 20,
      scale: 0.75 + Math.random() * 0.75,
      speed: (isWindy ? 0.95 : isStorm ? 0.65 : 0.22) * (0.6 + Math.random() * 0.8),
      alpha: isStorm || condition === 'Bulutlu' ? 0.78 : isSunny ? 0.72 : 0.58,
    }));

    // Yağmur çizgileri (dışarıda)
    const rainCount = condition === 'Hafif Çisenti' ? 45 : condition === 'Yağmurlu' ? 110 : 185;
    const rainDrops = isRainy
      ? Array.from({ length: rainCount }, () => ({
          x: Math.random() * (W + 120) - 60,
          y: Math.random() * H,
          len: condition === 'Hafif Çisenti' ? 10 + Math.random() * 8 : 16 + Math.random() * 18,
          speed: condition === 'Hafif Çisenti' ? 6 + Math.random() * 4 : isStorm ? 14 + Math.random() * 8 : 10 + Math.random() * 6,
          vx: condition === 'Kasırga' ? -6.5 : isStorm ? -3.2 : -1.5,
          alpha: 0.25 + Math.random() * 0.45,
        }))
      : [];

    // Camdan süzülen gerçekçi yağmur damlaları
    const glassBeadCount = condition === 'Hafif Çisenti' ? 16 : isRainy ? 34 : 0;
    const glassBeads = Array.from({ length: glassBeadCount }, () => ({
      x: 20 + Math.random() * (W - 40),
      y: Math.random() * H,
      r: 1.8 + Math.random() * 3.2,
      speed: 0.35 + Math.random() * 1.4,
      wobble: Math.random() * Math.PI * 2,
      pause: Math.random() * 120,
    }));

    // Dolu taneleri
    const hailStones = isHail
      ? Array.from({ length: 85 }, () => ({
          x: Math.random() * (W + 80),
          y: Math.random() * H,
          r: 2.2 + Math.random() * 2.8,
          vx: -2.4 - Math.random() * 1.5,
          vy: 11 + Math.random() * 6,
        }))
      : [];

    // Kar taneleri (3 derinlik katmanı)
    const snowCount = isBlizzard ? 170 : isSnow ? 95 : 0;
    const snowFlakes = Array.from({ length: snowCount }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.3 + depth * 3.8,
        vy: (isBlizzard ? 3.2 : 0.9) + depth * (isBlizzard ? 3.5 : 1.6),
        vx: isBlizzard ? -4.5 - depth * 3.5 : -0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + depth * 0.55,
      };
    });

    // Rüzgar yaprakları
    const leafColors = ['#E67E22', '#D35400', '#F39C12', '#C0392B', '#A3B847'];
    const leaves = isWindy
      ? Array.from({ length: condition === 'Kasırga' ? 32 : 18 }, () => ({
          x: Math.random() * W,
          y: 80 + Math.random() * (H - 120),
          size: 5 + Math.random() * 6,
          vx: condition === 'Kasırga' ? -8 - Math.random() * 5 : -3.2 - Math.random() * 2.5,
          vy: (Math.random() - 0.3) * 1.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.16,
          color: leafColors[Math.floor(Math.random() * leafColors.length)],
        }))
      : [];

    // Gece yıldızları
    const stars = isNight
      ? Array.from({ length: 65 }, () => ({
          x: Math.random() * W,
          y: Math.random() * (H * 0.72),
          r: 0.7 + Math.random() * 1.7,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.04,
        }))
      : [];

    // Sis katmanları
    const fogBands = isFog
      ? Array.from({ length: 6 }, (_, i) => ({
          x: Math.random() * W,
          y: 120 + i * 75,
          w: 260 + Math.random() * 200,
          h: 65 + Math.random() * 45,
          speed: 0.25 + Math.random() * 0.35,
          alpha: 0.22 + Math.random() * 0.18,
        }))
      : [];

    // Şimşek durumu
    let lightningAlpha = 0;
    let lightningBolt = [];
    let nextLightning = isStorm ? 80 + Math.random() * 160 : Infinity;

    const buildBolt = () => {
      const pts = [];
      let bx = 90 + Math.random() * (W - 180);
      let by = 10;
      pts.push({ x: bx, y: by });
      while (by < H * 0.68) {
        bx += (Math.random() - 0.5) * 42;
        by += 26 + Math.random() * 24;
        pts.push({ x: bx, y: by });
      }
      return pts;
    };

    let t = 0;
    let rafId;

    const drawCloud = (c) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.scale, c.scale);
      ctx.fillStyle = isStorm || condition === 'Kasırga'
        ? `rgba(48, 58, 72, ${c.alpha})`
        : condition === 'Yağmurlu' || condition === 'Dolu'
        ? `rgba(92, 108, 126, ${c.alpha})`
        : condition === 'Bulutlu' || condition === 'Hafif Çisenti'
        ? `rgba(182, 194, 206, ${c.alpha})`
        : `rgba(255, 255, 255, ${c.alpha})`;

      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.arc(24, -10, 32, 0, Math.PI * 2);
      ctx.arc(56, -4, 28, 0, Math.PI * 2);
      ctx.arc(78, 4, 20, 0, Math.PI * 2);
      ctx.arc(-20, 6, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawParkHorizon = () => {
      const sway = isWindy
        ? Math.sin(t * 0.09) * (condition === 'Kasırga' ? 18 : 9)
        : Math.sin(t * 0.025) * 2.2;

      // Uzak tepe
      ctx.fillStyle = theme.hill;
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H - 96);
      ctx.quadraticCurveTo(W * 0.3, H - 135, W * 0.62, H - 102);
      ctx.quadraticCurveTo(W * 0.85, H - 82, W, H - 110);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Park ağaç silüetleri (rüzgarda sallanır)
      const treeSpecs = [
        { x: 48, baseY: H - 72, r: 46 },
        { x: 118, baseY: H - 84, r: 38 },
        { x: 295, baseY: H - 82, r: 42 },
        { x: 372, baseY: H - 70, r: 52 },
      ];

      treeSpecs.forEach((tr, idx) => {
        const localSway = sway * (0.8 + (idx % 2) * 0.35);
        ctx.fillStyle = isNight ? '#15121F' : '#533A29';
        ctx.fillRect(tr.x - 4, tr.baseY - 12, 8, 56);

        ctx.fillStyle = theme.tree;
        ctx.beginPath();
        ctx.arc(tr.x + localSway, tr.baseY - 22, tr.r, 0, Math.PI * 2);
        ctx.arc(tr.x - tr.r * 0.45 + localSway * 0.8, tr.baseY - 8, tr.r * 0.72, 0, Math.PI * 2);
        ctx.arc(tr.x + tr.r * 0.45 + localSway * 0.9, tr.baseY - 6, tr.r * 0.68, 0, Math.PI * 2);
        ctx.fill();

        if (isSnow) {
          ctx.fillStyle = 'rgba(248, 252, 255, 0.82)';
          ctx.beginPath();
          ctx.arc(tr.x + localSway, tr.baseY - 30, tr.r * 0.75, Math.PI * 1.05, Math.PI * 1.95);
          ctx.fill();
        }
      });
    };

    const render = () => {
      t += 1;

      // 1. Gökyüzü gradyanı
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, theme.top);
      skyGrad.addColorStop(0.58, theme.mid);
      skyGrad.addColorStop(1, theme.bottom);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Gece: Yıldızlar ve Ay
      if (isNight) {
        stars.forEach((s) => {
          const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          ctx.fillStyle = `rgba(255, 250, 230, ${twinkle})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });

        // Parlayan Ay
        const mx = W * 0.72;
        const my = 112;
        const moonGlow = ctx.createRadialGradient(mx, my, 12, mx, my, 85);
        moonGlow.addColorStop(0, 'rgba(255, 248, 210, 0.5)');
        moonGlow.addColorStop(0.5, 'rgba(170, 200, 255, 0.16)');
        moonGlow.addColorStop(1, 'rgba(170, 200, 255, 0)');
        ctx.fillStyle = moonGlow;
        ctx.beginPath();
        ctx.arc(mx, my, 85, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF9DF';
        ctx.beginPath();
        ctx.arc(mx, my, 24, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Güneş ve Işık Hüzmeleri
      if (isSunny) {
        const sx = W * 0.28;
        const sy = isBlazing ? 95 : 118;
        const pulse = Math.sin(t * 0.03) * 8;
        const sunRadius = isBlazing ? 150 + pulse : 115 + pulse;

        const sunGlow = ctx.createRadialGradient(sx, sy, 12, sx, sy, sunRadius);
        sunGlow.addColorStop(0, isBlazing ? 'rgba(255, 255, 230, 1)' : 'rgba(255, 250, 215, 0.95)');
        sunGlow.addColorStop(0.28, isBlazing ? 'rgba(255, 200, 80, 0.7)' : 'rgba(255, 230, 140, 0.45)');
        sunGlow.addColorStop(1, 'rgba(255, 210, 100, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sx, sy, sunRadius, 0, Math.PI * 2);
        ctx.fill();

        // Hareketli diyagonal güneş ışınları
        ctx.save();
        for (let r = 0; r < 4; r++) {
          const offset = Math.sin(t * 0.015 + r) * 14;
          const beamGrad = ctx.createLinearGradient(sx, sy, sx + 180 + r * 40, H);
          beamGrad.addColorStop(0, `rgba(255, 245, 200, ${isBlazing ? 0.22 : 0.14})`);
          beamGrad.addColorStop(1, 'rgba(255, 245, 200, 0)');
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(sx - 10 + r * 14, sy);
          ctx.lineTo(sx + 20 + r * 14, sy);
          ctx.lineTo(sx + 160 + r * 68 + offset, H);
          ctx.lineTo(sx + 95 + r * 68 + offset, H);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 4. Kayan Bulutlar
      clouds.forEach((c) => {
        c.x += c.speed;
        if (c.x > W + 110) c.x = -120;
        drawCloud(c);
      });

      // 5. Şimşek Çakması
      if (isStorm) {
        nextLightning -= 1;
        if (nextLightning <= 0) {
          lightningAlpha = 1;
          lightningBolt = buildBolt();
          nextLightning = 110 + Math.random() * 210;
          if (flashCallbackRef.current) flashCallbackRef.current();
        }
        if (lightningAlpha > 0.02) {
          ctx.fillStyle = `rgba(215, 235, 255, ${lightningAlpha * 0.32})`;
          ctx.fillRect(0, 0, W, H);

          ctx.save();
          ctx.strokeStyle = `rgba(240, 248, 255, ${lightningAlpha})`;
          ctx.lineWidth = 3.2;
          ctx.shadowColor = '#90CAF9';
          ctx.shadowBlur = 16;
          ctx.beginPath();
          lightningBolt.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();
          ctx.restore();

          lightningAlpha *= 0.84;
        }
      }

      // 6. Pencere dışındaki park ve sallanan ağaçlar
      drawParkHorizon();

      // 7. Sis Tabakaları
      if (isFog) {
        fogBands.forEach((f) => {
          f.x += f.speed;
          if (f.x - f.w > W) f.x = -f.w;
          const g = ctx.createRadialGradient(f.x + f.w / 2, f.y, 10, f.x + f.w / 2, f.y, f.w / 2);
          g.addColorStop(0, `rgba(235, 242, 247, ${f.alpha})`);
          g.addColorStop(1, 'rgba(235, 242, 247, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(f.x, f.y - f.h, f.w, f.h * 2);
        });
      }

      // 8. Rüzgar Yaprakları & Hava Çizgileri
      if (isWindy) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 4; i++) {
          const wy = 90 + i * 105;
          const wx = ((W + 200) - ((t * (condition === 'Kasırga' ? 11 : 5) + i * 140) % (W + 300)));
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.quadraticCurveTo(wx + 45, wy - 12, wx + 95, wy + 4);
          ctx.stroke();
        }

        leaves.forEach((lf) => {
          lf.x += lf.vx;
          lf.y += lf.vy + Math.sin(t * 0.08 + lf.rot) * 1.1;
          lf.rot += lf.vrot;
          if (lf.x < -30) {
            lf.x = W + 25;
            lf.y = 60 + Math.random() * (H - 120);
          }
          ctx.save();
          ctx.translate(lf.x, lf.y);
          ctx.rotate(lf.rot);
          ctx.fillStyle = lf.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, lf.size, lf.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // 9. Dışarıda Yağan Yağmur
      if (isRainy) {
        ctx.lineCap = 'round';
        rainDrops.forEach((d) => {
          d.x += d.vx;
          d.y += d.speed;
          if (d.y > H + 20) {
            d.y = -20;
            d.x = Math.random() * (W + 120) - 20;
          }
          ctx.strokeStyle = `rgba(205, 232, 255, ${d.alpha})`;
          ctx.lineWidth = condition === 'Hafif Çisenti' ? 1 : 1.45;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.vx * 1.8, d.y + d.len);
          ctx.stroke();
        });

        // Camdan aşağı süzülen yağmur damlaları
        glassBeads.forEach((b) => {
          if (b.pause > 0) {
            b.pause -= 1;
          } else {
            b.y += b.speed;
            b.x += Math.sin(t * 0.07 + b.wobble) * 0.18;
            if (Math.random() < 0.006) b.pause = 25 + Math.random() * 60;
          }
          if (b.y > H + 10) {
            b.y = -10;
            b.x = 20 + Math.random() * (W - 40);
          }
          // Damla izi
          ctx.strokeStyle = 'rgba(220, 240, 255, 0.16)';
          ctx.lineWidth = b.r * 0.6;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y - b.r * 4.5);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          // Damla gövdesi ve parlaklığı
          ctx.fillStyle = 'rgba(215, 240, 255, 0.42)';
          ctx.beginPath();
          ctx.ellipse(b.x, b.y, b.r * 0.85, b.r * 1.2, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
          ctx.beginPath();
          ctx.arc(b.x - b.r * 0.25, b.y - b.r * 0.35, b.r * 0.28, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 10. Dolu Taneleri
      if (isHail) {
        hailStones.forEach((h) => {
          h.x += h.vx;
          h.y += h.vy;
          if (h.y > H + 10) {
            h.y = -10;
            h.x = Math.random() * (W + 100);
          }
          ctx.fillStyle = 'rgba(240, 248, 255, 0.88)';
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 11. Kar & Tipi
      if (isSnow) {
        snowFlakes.forEach((sf) => {
          sf.y += sf.vy;
          sf.x += sf.vx + Math.sin(t * 0.03 + sf.phase) * (isBlizzard ? 1.2 : 0.7);
          if (sf.y > H + 8) {
            sf.y = -8;
            sf.x = Math.random() * (W + 60);
          }
          if (sf.x < -10) sf.x = W + 10;
          if (sf.x > W + 10) sf.x = -10;

          ctx.fillStyle = `rgba(255, 255, 255, ${sf.alpha})`;
          ctx.beginPath();
          ctx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2);
          ctx.fill();
        });

        // Cam köşelerinde ince buzlanma
        const frost = ctx.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, H * 0.62);
        frost.addColorStop(0, 'rgba(255,255,255,0)');
        frost.addColorStop(1, `rgba(225, 245, 255, ${isBlizzard ? 0.38 : 0.2})`);
        ctx.fillStyle = frost;
        ctx.fillRect(0, 0, W, H);
      }

      // 12. Hafif cam yansıması (gerçekçilik)
      const glassSheen = ctx.createLinearGradient(0, 0, W, H);
      glassSheen.addColorStop(0, 'rgba(255,255,255,0.14)');
      glassSheen.addColorStop(0.35, 'rgba(255,255,255,0.02)');
      glassSheen.addColorStop(1, 'rgba(255,255,255,0.06)');
      ctx.fillStyle = glassSheen;
      ctx.fillRect(0, 0, W, H);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [condition]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      aria-label={`Pencere dışındaki canlı ${condition} animasyonu`}
    />
  );
};

export default WeatherWindowCanvas;
