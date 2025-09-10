import React from "react";

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <p>🌡 {weather.main.temp} °C</p>
      <p>☁ {weather.weather[0].description}</p>
      <p>💨 Wind: {weather.wind.speed} m/s</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
    </div>
  );
}

export default WeatherCard;
