import { defineConfig } from "vite";
export default defineConfig({
  envDir: "..",
  plugins: [
    {
      name: "local-weather",
      configureServer(server) {
        server.middlewares.use("/forecast", async (req, res) => {
          try {
            const params = new URL(req.url || "/", "http://localhost")
              .searchParams;
            const lat = Number(params.get("latitude")),
              lon = Number(params.get("longitude"));
            if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) throw Error();
            const url = new URL("https://api.open-meteo.com/v1/forecast");
            url.search = new URLSearchParams({
              latitude: String(lat),
              longitude: String(lon),
              current:
                "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
              daily: "temperature_2m_max,temperature_2m_min",
              timezone: "Africa/Casablanca",
              forecast_days: "1",
            }).toString();
            const response = await fetch(url, {
              signal: AbortSignal.timeout(7500),
            });
            if (!response.ok) throw Error();
            res.setHeader("Content-Type", "application/json");
            res.end(await response.text());
          } catch {
            res.statusCode = 503;
            res.end();
          }
        });
      },
    },
  ],
  server: {
    host: "0.0.0.0",
    port: 5173,
    watch: {
      usePolling: true,
      interval: 200,
    },
    proxy: {
      "/uploads": "http://php:8000",
      "/api": "http://php:8000",
    },
  },
});
