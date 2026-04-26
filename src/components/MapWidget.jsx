/**
 * Блок "Карта".
 * Отображает карту выбранной страны.
 * @param {string} country - название страны (например, "России", "Германии")
 */
function MapWidget({ country }) {
  return (
    <div className="map-widget">
      <a href="#" className="widget-title-link"><h3>Карта {country}</h3></a>
    </div>
  );
}

export default MapWidget;