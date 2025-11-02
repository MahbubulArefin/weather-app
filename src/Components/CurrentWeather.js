// export default function CurrentWeather({ data }) {
//   return (
//     <div>
//       <h2>
//         {data.name}, {data.sys.country}
//       </h2>
//       <p>
//         {data.weather[0].main} - {data.weather[0].description}
//       </p>
//       <p>🌡️ {data.main.temp} °C</p>
//       <p>💨 Wind: {data.wind.speed} m/s</p>
//     </div>
//   );
// }

// export default function CurrentWeather({ data }) {
//   return (
//     <div className="weather-card">
//       <h2>
//         {data.name}, {data.sys.country}
//       </h2>
//       <p>
//         {data.weather[0].main} - {data.weather[0].description}
//       </p>
//       <p>🌡️ {data.main.temp} °C</p>
//       <p>🤔 Feels like: {data.main.feels_like} °C</p>
//       <p>💨 Wind: {data.wind.speed} m/s ({data.wind.deg}°)</p>
//       <p>💧 Humidity: {data.main.humidity}%</p>
//       <p>📊 Pressure: {data.main.pressure} hPa</p>
//     </div>
//   );
// }

export default function CurrentWeather({ data }) {
  return (
    <div className="weather-card">
      <h2>
        {data.name}, {data.sys.country}
      </h2>
      <p>{data.weather[0].description}</p>
      <p>🌡️ {data.main.temp} °C</p>
      <p>🤔 Feels like: {data.main.feels_like} °C</p>
      <p>
        💨 Wind: {data.wind.speed} m/s ({data.wind.deg}°)
      </p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>📊 Pressure: {data.main.pressure} hPa</p>
    </div>
  );
}
