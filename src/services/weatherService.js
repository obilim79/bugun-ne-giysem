/**
 * Open-Meteo tabanlı %100 ücretsiz ve API anahtarı gerektirmeyen hava durumu servisi.
 * GitHub ve Vercel'de hiçbir gizli anahtar tutmadan çalışır.
 */

function mapWmoToCondition(code, isDay, tempC, windKmh) {
  let condition = 'Güneşli';
  let desc = 'Açık ve güneşli';

  if (code === 0) {
    if (!isDay) {
      condition = 'Açık (Gece)';
      desc = 'Açık gece';
    } else if (tempC >= 33) {
      condition = 'Kavurucu Güneş';
      desc = 'Çok sıcak ve açık';
    } else {
      condition = 'Güneşli';
      desc = 'Açık ve güneşli';
    }
  } else if (code === 1 || code === 2) {
    condition = !isDay ? 'Açık (Gece)' : 'Parçalı Bulutlu';
    desc = code === 1 ? 'Az bulutlu' : 'Parçalı bulutlu';
  } else if (code === 3) {
    condition = 'Bulutlu';
    desc = 'Çok bulutlu';
  } else if (code === 45 || code === 48) {
    condition = 'Sisli';
    desc = code === 48 ? 'Kırağılı yoğun sis' : 'Sisli';
  } else if (code >= 51 && code <= 57) {
    condition = 'Hafif Çisenti';
    desc = 'Hafif çisenti';
  } else if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    condition = code === 65 || code === 82 ? 'Sağanak / Fırtına' : 'Yağmurlu';
    desc = code === 65 || code === 82 ? 'Kuvvetli sağanak yağış' : 'Yağmurlu';
  } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    condition = windKmh >= 35 || code === 75 || code === 86 ? 'Tipi / Kar Fırtınası' : 'Karlı';
    desc = condition === 'Tipi / Kar Fırtınası' ? 'Yoğun kar ve tipi' : 'Kar yağışlı';
  } else if (code === 95) {
    condition = 'Sağanak / Fırtına';
    desc = 'Gök gürültülü fırtına';
  } else if (code === 96 || code === 99) {
    condition = 'Dolu';
    desc = 'Dolu ve gök gürültülü sağanak';
  }

  // Çok yüksek rüzgar varsa fırtına / rüzgarlı uyarlaması
  if (windKmh >= 75) {
    condition = 'Kasırga';
    desc = 'Çok şiddetli fırtına';
  } else if (windKmh >= 32 && ['Güneşli', 'Parçalı Bulutlu', 'Bulutlu'].includes(condition)) {
    condition = 'Rüzgarlı';
    desc = 'Kuvvetli rüzgarlı';
  }

  return { condition, desc };
}

export function mapTempToLabel(tempC) {
  if (tempC < 0) return 'Dondurucu (<0°C)';
  if (tempC <= 5) return 'Soğuk (0°C - 5°C)';
  if (tempC <= 15) return 'Serin (5°C - 15°C)';
  if (tempC <= 20) return 'Ilık (15°C - 20°C)';
  if (tempC <= 30) return 'Sıcak (20°C - 30°C)';
  return 'Çok Sıcak (>30°C)';
}

async function fetchForecastByCoords(latitude, longitude, cityName) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,cloud_cover,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min` +
    `&hourly=visibility&timezone=auto&forecast_days=1`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Hava durumu servisine ulaşılamadı (Kod: ${res.status}).`);
  }

  const data = await res.json();
  const cur = data.current;
  const tempC = cur.temperature_2m;
  const windKmh = Math.round(cur.wind_speed_10m);
  const { condition, desc } = mapWmoToCondition(cur.weather_code, cur.is_day === 1, tempC, windKmh);
  const tempLabel = mapTempToLabel(tempC);

  const nowHour = new Date().getHours();
  const rawVis = data.hourly?.visibility?.[nowHour] ?? data.hourly?.visibility?.[0] ?? 10000;
  const visibilityKm = (rawVis / 1000).toFixed(1);

  return {
    weatherData: { condition, temp: tempLabel },
    realTimeInfo: {
      city: cityName,
      temp: Math.round(tempC),
      desc,
      feelsLike: Math.round(cur.apparent_temperature),
      humidity: Math.round(cur.relative_humidity_2m),
      wind: windKmh,
      tempMin: Math.round(data.daily?.temperature_2m_min?.[0] ?? tempC - 2),
      tempMax: Math.round(data.daily?.temperature_2m_max?.[0] ?? tempC + 2),
      visibility: visibilityKm,
      clouds: Math.round(cur.cloud_cover ?? 0),
    },
  };
}

export async function fetchWeatherByCity(cityQuery) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    cityQuery.trim()
  )}&count=1&language=tr&format=json`;

  const geoRes = await fetch(geoUrl);
  if (!geoRes.ok) {
    throw new Error('Şehir arama servisine ulaşılamadı.');
  }

  const geoData = await geoRes.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('Şehir bulunamadı. Lütfen geçerli bir şehir adı girin (örn: İstanbul, Ankara).');
  }

  const place = geoData.results[0];
  return fetchForecastByCoords(place.latitude, place.longitude, place.name);
}

async function resolveCityName(latitude, longitude) {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=tr`
    );
    if (res.ok) {
      const data = await res.json();
      return data.city || data.locality || data.principalSubdivision || 'Konumunuz';
    }
  } catch {
    // Ters coğrafi kodlama başarısız olursa koordinat adına düş
  }
  return 'Konumunuz';
}

export function fetchWeatherByGeolocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Tarayıcınız otomatik konum bulmayı desteklemiyor. Şehrinizi manuel girebilirsiniz.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const cityName = await resolveCityName(latitude, longitude);
          const result = await fetchForecastByCoords(latitude, longitude, cityName);
          resolve(result);
        } catch (err) {
          reject(err);
        }
      },
      (geoErr) => {
        if (geoErr.code === geoErr.PERMISSION_DENIED) {
          reject(new Error('Konum izni reddedildi. Şehrinizi manuel olarak yazıp sorgulayabilirsiniz.'));
        } else if (geoErr.code === geoErr.POSITION_UNAVAILABLE) {
          reject(new Error('Konum bilgisi alınamadı. Lütfen şehrinizi manuel girin.'));
        } else if (geoErr.code === geoErr.TIMEOUT) {
          reject(new Error('Konum alma zaman aşımına uğradı. Tekrar deneyin veya şehrinizi yazın.'));
        } else {
          reject(new Error('Konum alınırken bir hata oluştu.'));
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}
