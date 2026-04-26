/**
 * Панель навигации с разделами.
 * @param {Array} items - массив объектов с пунктами меню
 * @param {string} items[].text - текст пункта меню
 * @param {string} items[].link - ссылка для перехода
 */
function NavBar({ items }) {
  return (
    <nav className="nav-bar">
      {items.map((item, index) => (
        <a key={index} href={item.link || '#'}>{item.text}</a>
      ))}
    </nav>
  );
}

export default NavBar;