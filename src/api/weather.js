import { API_BASE } from "../config";

export async function getWeather({ city, lat, lon, useByCoord = false } = {}) {
  let url;

  if (lat != null && lon != null) {
    if (useByCoord) {
      // 這行字面一定會構成你要的格式
      url = `${API_BASE}/api/v1/weather/by-coord?lat=${lat}&lon=${lon}`;
    } else {
      const params = new URLSearchParams({
        lat: String(lat),
        lon: String(lon),
      });
      url = `${API_BASE}/weather/current?${params.toString()}`;
    }
  } else if (city) {
    const params = new URLSearchParams({
      city: city,
    });
    url = `${API_BASE}/weather/current?${params.toString()}`;
  } else {
    throw new Error("需要 city 或 lat & lon 其中一個參數");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  let resp;
  try {
    resp = await fetch(url, { signal: controller.signal });
  } catch (e) {
    if (e.name === "AbortError") throw new Error("天氣 API 請求逾時");
    throw new Error(`網路錯誤: ${e.message}`);
  } finally {
    clearTimeout(timeoutId);
  }

  if (!resp.ok) {
    let detail = "";
    try {
      const body = await resp.json();
      detail = body.detail ?? JSON.stringify(body);
    } catch {
      detail = await resp.text();
    }
    throw new Error(`天氣 API 失敗: ${resp.status} ${detail}`);
  }

  return resp.json();
}
