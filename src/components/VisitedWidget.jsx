/**
 * Блок "Посещаемое".
 * Отображает список часто посещаемых сайтов с описанием.
 * @param {Array} items - массив объектов с данными
 * @param {string} items[].title - заголовок ссылки
 * @param {string} items[].description - описание (отображается после заголовка)
 * @param {string} items[].link - ссылка для перехода
 */
function VisitedWidget({ items }) {
  return (
    <div className="visited-widget">
      <a href="#" className="widget-title-link"><h3>Посещаемое</h3></a>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <a href={item.link || '#'} className="visited-link">{item.title}</a>
            <span className="visited-description"> — {item.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VisitedWidget;