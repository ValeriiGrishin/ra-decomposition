/**
 * Блок погоды.
 * @param {string} temp - текущая температура
 * @param {string} morning - утренняя температура
 * @param {string} day - дневная температура
 */
function WeatherWidget({ temp, morning, day }) {
  return (
    <div className="weather-widget">
      <a href="#" className="widget-title-link"><h3>Погода</h3></a>
      <div className="weather-temp">{temp}</div>
      <div className="weather-details">Утром {morning}, днём {day}</div>
    </div>
  );
}

export default WeatherWidget;