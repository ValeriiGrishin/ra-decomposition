/**
 * Блок "Эфир".
 * Отображает список видеотрансляций или подкастов.
 * @param {Array} items - массив объектов: { title, channel, link }
 * @param {string} items[].title - название передачи
 * @param {string} items[].channel - название канала
 * @param {string} items[].link - ссылка на трансляцию
 */
function EtherWidget({ items }) {
  return (
    <div className="ether-widget">
      <a href="#" className="widget-title-link"><h3>Эфир</h3></a>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <a href={item.link || '#'} className="ether-title">{item.title}</a>
            <span className="channel">{item.channel}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EtherWidget;