import { useEffect, useState } from "react";
import axios from "axios";

const cities = [
    { name: "Kathmandu", country: "Nepal", lat: 27.7172, lon: 85.3240 },
    { name: "London", country: "United Kingdom", lat: 51.5072, lon: -0.1276 },
    { name: "New York", country: "USA", lat: 40.7128, lon: -74.0060 },
    { name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
    { name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093 },
    { name: "Dubai", country: "UAE", lat: 25.2048, lon: 55.2708 }
];

function getWeatherDescription(code) {
    const weatherCodes = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Depositing Rime Fog",
        51: "Light Drizzle",
        53: "Moderate Drizzle",
        55: "Dense Drizzle",
        61: "Slight Rain",
        63: "Moderate Rain",
        65: "Heavy Rain",
        71: "Slight Snow",
        73: "Moderate Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Moderate Rain Showers",
        82: "Heavy Rain Showers",
        95: "Thunderstorm",
        96: "Thunderstorm with Hail",
        99: "Heavy Thunderstorm"
    };

    return weatherCodes[code] || "Weather Unavailable";
}

function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code <= 2) return "🌤️";
    if (code === 3) return "☁️";
    if (code === 45 || code === 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 95) return "⛈️";

    return "🌤️";
}

function Home({ unit }) {

    const [city, setCity] = useState("Kathmandu");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const selectedCity = cities.find(
            (item) => item.name === city
        );

        if (!selectedCity) return;

        const controller = new AbortController();

        async function fetchWeather() {

            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    "https://api.open-meteo.com/v1/forecast",
                    {
                        params: {
                            latitude: selectedCity.lat,
                            longitude: selectedCity.lon,
                            current: [
                                "temperature_2m",
                                "relative_humidity_2m",
                                "apparent_temperature",
                                "weather_code",
                                "wind_speed_10m",
                                "pressure_msl"
                            ].join(","),
                            temperature_unit: unit,
                            wind_speed_unit: "kmh",
                            timezone: "auto"
                        },
                        signal: controller.signal
                    }
                );

                setWeather(response.data.current);

            } catch (err) {

                if (err.code !== "ERR_CANCELED") {
                    setError(
                        "Unable to load weather data. Please try again."
                    );
                    setWeather(null);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }
        }

        fetchWeather();

        return () => {
            controller.abort();
        };

    }, [city, unit]);

    const selectedCity = cities.find(
        (item) => item.name === city
    );

    return (
        <section className="dashboard">

            <div className="dashboard-intro">

                <p className="eyebrow">LIVE WEATHER</p>

                <h1>Weather, at a glance.</h1>

                <p>
                    Check current weather conditions in cities
                    around the world.
                </p>

            </div>

            <div className="city-picker">

                <div>
                    <label htmlFor="city-select">
                        Choose a city
                    </label>

                    <p>Select a location to view its weather.</p>
                </div>

                <select
                    id="city-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                >
                    {cities.map((item) => (
                        <option
                            key={item.name}
                            value={item.name}
                        >
                            {item.name}
                        </option>
                    ))}
                </select>

            </div>

            {loading && (
                <div className="weather-card">
                    <p className="loading-message">
                        Loading current weather...
                    </p>
                </div>
            )}

            {error && (
                <div className="weather-card">
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                </div>
            )}

            {weather && !loading && !error && (

                <article className="weather-card">

                    <div className="weather-top">

                        <div>
                            <p className="eyebrow">CURRENT WEATHER</p>

                            <h2>
                                {selectedCity.name}, {selectedCity.country}
                            </h2>

                            <p className="weather-description">
                                {getWeatherDescription(weather.weather_code)}
                            </p>
                        </div>

                        <span className="weather-icon" aria-hidden="true">
                            {getWeatherIcon(weather.weather_code)}
                        </span>

                    </div>

                    <div className="main-temperature">
                        {Math.round(weather.temperature_2m)}°
                        {unit === "celsius" ? "C" : "F"}
                    </div>

                    <p className="feels-like">
                        Feels like{" "}
                        {Math.round(weather.apparent_temperature)}°
                        {unit === "celsius" ? "C" : "F"}
                    </p>

                    <div className="weather-grid">

                        <div className="weather-card-item">
                            <span>💧</span>
                            <h3>Humidity</h3>
                            <p>{weather.relative_humidity_2m}%</p>
                        </div>

                        <div className="weather-card-item">
                            <span>🌬️</span>
                            <h3>Wind Speed</h3>
                            <p>{weather.wind_speed_10m} km/h</p>
                        </div>

                        <div className="weather-card-item">
                            <span>🌡️</span>
                            <h3>Feels Like</h3>
                            <p>
                                {Math.round(weather.apparent_temperature)}°
                                {unit === "celsius" ? "C" : "F"}
                            </p>
                        </div>

                        <div className="weather-card-item">
                            <span>📊</span>
                            <h3>Pressure</h3>
                            <p>{weather.pressure_msl} hPa</p>
                        </div>

                    </div>

                    <p className="weather-updated">
                        Weather data provided by Open-Meteo
                    </p>

                </article>

            )}

        </section>
    );
}

export default Home;
