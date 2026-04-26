/**
 * Одна новость в списке.
 * @param {string} icon - иконка новости 
 * @param {string} text - текст новости
 * @param {string} link - ссылка на полную новость
 */
function NewsItem({ icon = '*', text, link = '#' }) {
  return (
    <li className="news-item">
      <span className="news-icon">{icon}</span>
      <a href={link} className="news-text">{text}</a>
    </li>
  );
}

export default NewsItem;