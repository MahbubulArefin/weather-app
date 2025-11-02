// export const fetchWeatherbyCity = async (city) => {
//   // Step 1: Get coordinates from Open-Meteo Geocoding API
//   const geoRes = await fetch(
//     `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
//       city
//     )}`
//   );
//   const geoData = await geoRes.json();

//   if (!geoData.results || geoData.results.length === 0) {
//     throw new Error("City not found");
//   }

//   const { latitude, longitude, name, country } = geoData.results[0];

//   // Step 2: Fetch current weather
//   const weatherRes = await fetch(
//     `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
//   );
//   const weatherData = await weatherRes.json();

//   // Step 3: Return data formatted like your CurrentWeather component expects
//   return {
//     name,
//     sys: { country },
//     weather: [
//       {
//         main: "Weather",
//         description: "Current weather",
//       },
//     ],
//     main: { temp: weatherData.current_weather.temperature },
//     wind: { speed: weatherData.current_weather.windspeed },
//   };
// };



// src/Services/WeatherService.js

// export const fetchWeatherbyCity = async (city) => {
//   // Step 1: Get coordinates
//   const geoRes = await fetch(
//     `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
//   );
//   const geoData = await geoRes.json();

//   if (!geoData.results || geoData.results.length === 0) {
//     throw new Error("City not found");
//   }

//   const { latitude, longitude, name, country } = geoData.results[0];

//   // Step 2: Get weather data (temperature, windspeed, humidity, pressure)
//   const weatherRes = await fetch(
//     `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,windspeed_10m,winddirection_10m,weathercode`
//   );

//   const weatherData = await weatherRes.json();

//   const current = weatherData.current;

//   // Step 3: Return in a structure that your components expect
//   return {
//     name,
//     sys: { country },
//     weather: [
//       {
//         main: "Weather",
//         description: `Code: ${current.weathercode}`,
//       },
//     ],
//     main: {
//       temp: current.temperature_2m,
//       humidity: current.relative_humidity_2m,
//       pressure: current.pressure_msl,
//       feels_like: current.apparent_temperature,
//     },
//     wind: {
//       speed: current.windspeed_10m,
//       deg: current.winddirection_10m,
//     },
//   };
// };



// src/Services/WeatherService.js

// Helper to map Open-Meteo weather codes → text + emoji
const getWeatherDescription = (code) => {
  const mapping = {
    0: "☀️ Clear sky",
    1: "🌤 Mainly clear",
    2: "⛅ Partly cloudy",
    3: "☁️ Overcast",
    45: "🌫 Fog",
    48: "🌫 Depositing rime fog",
    51: "🌦 Light drizzle",
    53: "🌧 Moderate drizzle",
    55: "🌧 Heavy drizzle",
    56: "🌧 Light freezing drizzle",
    57: "🌧 Heavy freezing drizzle",
    61: "🌦 Light rain",
    63: "🌧 Moderate rain",
    65: "🌧 Heavy rain",
    66: "🌨 Light freezing rain",
    67: "🌨 Heavy freezing rain",
    71: "🌨 Light snow",
    73: "❄️ Moderate snow",
    75: "❄️ Heavy snow",
    77: "🌨 Snow grains",
    80: "🌦 Rain showers",
    81: "🌧 Moderate rain showers",
    82: "🌧 Violent rain showers",
    85: "🌨 Light snow showers",
    86: "❄️ Heavy snow showers",
    95: "⛈ Thunderstorm",
    96: "⛈ Thunderstorm with hail",
    99: "⛈ Severe thunderstorm with hail",
  };

  return mapping[code] || "❓ Unknown weather";
};

export const fetchWeatherbyCity = async (city) => {
  // Step 1: Get coordinates
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
  );
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found");
  }

  const { latitude, longitude, name, country } = geoData.results[0];

  // Step 2: Get detailed current weather
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,windspeed_10m,winddirection_10m,weathercode`
  );

  const weatherData = await weatherRes.json();
  const current = weatherData.current;

  // Step 3: Map data
  return {
    name,
    sys: { country },
    weather: [
      {
        main: "Weather",
        description: getWeatherDescription(current.weathercode),
      },
    ],
    main: {
      temp: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      pressure: current.pressure_msl,
      feels_like: current.apparent_temperature,
    },
    wind: {
      speed: current.windspeed_10m,
      deg: current.winddirection_10m,
    },
  };
};
