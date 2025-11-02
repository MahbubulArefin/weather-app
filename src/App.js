import { useState } from "react";
import "./App.css";
import SearchBar from "./Components/SearchBar.js";
import ErrorMessage from "./Components/ErrorMessage.js";
import CurrentWeather from "./Components/CurrentWeather.js";
import Loader from "./Components/Loader.js";
import { fetchWeatherbyCity } from "./Services/WeatherService.js";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    setError("");
    setLoading(true);
    setWeather(null);

    try {
      const data = await fetchWeatherbyCity(city);
      setWeather(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      {/* style={{ textAlign: "center", padding: "2rem" }} */}
      <h1>React Weather App</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {weather && <CurrentWeather data={weather} />}
    </div>
  );
}

export default App;
