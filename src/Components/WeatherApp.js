import { useEffect, useState } from "react";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return; // don't fetch until user types something

    async function fetchWeather() {
      try {
        // Step 1: Get coordinates from city name
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
          setError("City not found");
          setWeather(null);
          return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // Step 2: Fetch current weather using coordinates
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();

        setWeather({ ...weatherData.current_weather, name, country });
        setError(null);
      } catch (err) {
        setError("Failed to fetch weather");
        setWeather(null);
      }
    }

    fetchWeather();
  }, [city]);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center", marginTop: "2rem" }}>
      <h1>🌤 Global Weather Checker</h1>
      <input
        type="text"
        placeholder="Enter any city (e.g. Tokyo, Nairobi, São Paulo)"
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "0.5rem", width: "250px", fontSize: "1rem" }}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "1rem" }}>
          <h2>
            {weather.name}, {weather.country}
          </h2>
          <p>
            🌡 Temperature: {weather.temperature}°C <br />
            💨 Wind: {weather.windspeed} km/h <br />
            🕒 Time: {weather.time}
          </p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;
