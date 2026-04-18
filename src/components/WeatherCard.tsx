export default function WeatherCard({ data }: { data: any }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  return (
    <div className="weather-card">
      <h2 className="city-name">{data.name}</h2>
      
      <img src={iconUrl} alt="clima" className="weather-icon" />

      <span className="temp-display">{Math.round(data.main.temp)}°C</span>
      <p className="weather-desc">{data.weather[0].description}</p>

      <div className="details-grid">
        <div className="detail-item">
          <small>Umidade</small>
          <p>{data.main.humidity}%</p>
        </div>
        <div className="detail-item">
          <small>Vento</small>
          <p>{data.wind.speed} km/h</p>
        </div>
      </div>
    </div>
  )
}