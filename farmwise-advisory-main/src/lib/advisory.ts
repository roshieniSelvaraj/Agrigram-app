export type WeatherData = {
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  description: string;
  icon: string;
  latitude: number;
  longitude: number;
};

export type Advisory = {
  irrigation: string;
  fertilizer: string;
  general: string;
};

export async function fetchWeather(location: string): Promise<WeatherData> {
  // Use Open-Meteo geocoding then weather (no API key needed)
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1`
  );
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('Location not found. Please enter a valid city or village name.');
  }

  const { latitude, longitude, name } = geoData.results[0];

  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,rain,weather_code&daily=precipitation_sum&timezone=auto`
  );
  const weatherData = await weatherRes.json();

  const current = weatherData.current;
  const dailyRain = weatherData.daily?.precipitation_sum?.[0] ?? 0;

  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    rainfall: dailyRain,
    description: getWeatherDescription(current.weather_code),
    icon: getWeatherIcon(current.weather_code),
    latitude,
    longitude,
  };
}

function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code <= 3) return 'Partly cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 57) return 'Drizzle';
  if (code <= 67) return 'Rain';
  if (code <= 77) return 'Snow';
  if (code <= 82) return 'Rain showers';
  if (code <= 86) return 'Snow showers';
  return 'Thunderstorm';
}

function getWeatherIcon(code: number): string {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 67) return '🌧️';
  if (code <= 77) return '❄️';
  if (code <= 86) return '🌨️';
  return '⛈️';
}

export function getAdvisory(
  crop: string,
  soil: string,
  weather: WeatherData
): Advisory {
  const { temperature, humidity, rainfall } = weather;

  // Irrigation rules
  let irrigation = '';
  if (rainfall > 10) {
    irrigation = 'Sufficient rainfall detected. Skip irrigation today to avoid waterlogging.';
  } else if (rainfall > 3) {
    irrigation = 'Light rain detected. Reduce irrigation by 50%.';
  } else if (temperature > 35 && humidity < 40) {
    irrigation = 'Hot and dry conditions. Increase irrigation frequency. Water early morning or late evening.';
  } else if (temperature > 30) {
    irrigation = 'Warm weather. Maintain regular irrigation schedule. Consider drip irrigation for water efficiency.';
  } else if (temperature < 15) {
    irrigation = 'Cool conditions. Reduce irrigation frequency as evaporation is low.';
  } else {
    irrigation = 'Normal conditions. Follow standard irrigation schedule for your crop.';
  }

  // Soil-specific irrigation adjustments
  if (soil === 'sandy') {
    irrigation += ' Sandy soil drains quickly — use frequent, light irrigation.';
  } else if (soil === 'clay') {
    irrigation += ' Clay soil retains moisture — avoid overwatering to prevent root rot.';
  } else if (soil === 'loamy') {
    irrigation += ' Loamy soil has good water retention — ideal for most irrigation methods.';
  }

  // Fertilizer rules
  let fertilizer = '';
  const cropFertilizer: Record<string, string> = {
    rice: 'Apply Urea (46-0-0) at 80-100 kg/ha in split doses. Add DAP (18-46-0) as basal application.',
    wheat: 'Apply NPK 120:60:40 kg/ha. Split nitrogen into 3 doses at sowing, tillering, and heading.',
    maize: 'Apply NPK 120:60:40 kg/ha. Use zinc sulfate at 25 kg/ha in zinc-deficient soils.',
    sugarcane: 'Heavy feeder — apply NPK 250:100:120 kg/ha. Apply potash in 2 splits.',
    cotton: 'Apply NPK 120:60:60 kg/ha. Add boron and zinc micronutrients.',
    groundnut: 'Apply NPK 20:40:40 kg/ha. Add gypsum at 400 kg/ha at flowering.',
    tomato: 'Apply NPK 120:80:80 kg/ha. Use calcium nitrate to prevent blossom end rot.',
    potato: 'Apply NPK 150:80:100 kg/ha. Ensure adequate potassium for tuber quality.',
  };

  fertilizer = cropFertilizer[crop] || 'Follow standard NPK recommendations for your crop.';

  if (rainfall > 15) {
    fertilizer += ' Heavy rain expected — delay fertilizer application to prevent nutrient washout.';
  }

  // Soil-specific fertilizer adjustments
  if (soil === 'redSoil') {
    fertilizer += ' Red soil is often phosphorus-deficient — consider extra phosphorus.';
  } else if (soil === 'blackSoil') {
    fertilizer += ' Black soil is rich in calcium and potassium — reduce potash application.';
  }

  // General advisory
  let general = '';
  if (temperature > 38) {
    general = '⚠️ Extreme heat alert! Provide shade to sensitive crops. Ensure adequate water supply.';
  } else if (humidity > 85) {
    general = '⚠️ High humidity may increase fungal disease risk. Apply preventive fungicide if needed.';
  } else if (weather.windSpeed > 40) {
    general = '⚠️ Strong winds expected. Stake tall plants and delay spraying operations.';
  } else {
    general = '✅ Weather conditions are favorable for normal farming operations.';
  }

  return { irrigation, fertilizer, general };
}
