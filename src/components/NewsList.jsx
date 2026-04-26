import NewsItem from './NewsItem';

/**
 * Список новостей.
 * @param {Array} items - массив объектов с данными новостей
 * @param {string} items[].icon - иконка новости
 * @param {string} items[].text - текст новости
 * @param {string} items[].link - ссылка на новость
 */
function NewsList({ items }) {
  return (
    <ul className="news-list">
      {items.map((item, index) => (
        <NewsItem 
          key={index} 
          icon={item.icon} 
          text={item.text} 
          link={item.link} 
        />
      ))}
    </ul>
  );
}

export default NewsList;