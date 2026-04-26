/**
 * Строка поиска с подсказкой.
 * @param {string} placeholder - текст-подсказка
 */
function SearchBar({ placeholder }) {
  return (
    <div className="search-bar">
      <input type="text" placeholder={placeholder} />
    </div>
  );
}

export default SearchBar;