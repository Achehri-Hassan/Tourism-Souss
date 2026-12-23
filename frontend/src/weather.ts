import { type Place, t, icon } from "./shared";
function condition(code: number) {
  if (code === 0) return ["sun", t("Clear", "Ciel dégagé", "صحو")];
  if (code < 4) return ["cloud-sun", t("Cloudy", "Nuageux", "غائم")];
  if (code < 50) return ["cloud", t("Fog", "Brouillard", "ضباب")];
  if (code >= 95) return ["cloud-lightning", t("Storm", "Orage", "عاصفة")];
  if ((code >= 71 && code <= 77) || code >= 85)
    return ["snowflake", t("Snow", "Neige", "ثلوج")];
  return ["cloud-rain", t("Rain", "Pluie", "أمطار")];
}
export async function weather(place: Place, target: HTMLElement) {
  const key = "meteo:" + place.lat + "," + place.lon;
  const cached = JSON.parse(localStorage.getItem(key) || "null");
  try {
    let data = cached?.data;
    if (!data || Date.now() - cached.time >= 900000) {
      const params = new URLSearchParams({
        latitude: String(place.lat),
        longitude: String(place.lon),
        current:
          "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
        daily: "temperature_2m_max,temperature_2m_min",
        timezone: "Africa/Casablanca",
        forecast_days: "1",
      });
      const response = await fetch(
        (import.meta.env.DEV
          ? "/forecast?"
          : "https://api.open-meteo.com/v1/forecast?") + params,
        { signal: AbortSignal.timeout(8500) },
      );
      if (!response.ok) throw Error();
      data = await response.json();
      localStorage.setItem(key, JSON.stringify({ data, time: Date.now() }));
    }
    const { current: c, daily: d } = data;
    const [symbol, desc] = condition(c.weather_code);
    target.innerHTML = `<small>${t("Today", "Aujourd’hui", "اليوم")} · ${new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: "medium", timeZone: "Africa/Casablanca" }).format(new Date())}</small>
 <h3>${icon(symbol)} <bdi>${Math.round(c.temperature_2m)}°C</bdi> · ${desc}</h3>
 <p>${t("High / Low", "Max / Min", "العليا / الدنيا")} <bdi>${Math.round(d.temperature_2m_max[0])}° / ${Math.round(d.temperature_2m_min[0])}°</bdi></p>
 <p>${icon("wind")} ${t("Wind", "Vent", "الرياح")} · ${Number(c.wind_speed_10m)} km/h</p>
 <p>${icon("droplets")} ${t("Humidity", "Humidité", "الرطوبة")} · ${Number(c.relative_humidity_2m)}%</p><a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo ↗</a>`;
  } catch {
    target.textContent = t(
      "Weather temporarily unavailable",
      "Météo indisponible",
      "الطقس غير متوفر حالياً",
    );
  }
}
