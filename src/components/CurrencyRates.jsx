/**
 * Компонент для отображения курсов валют и нефти.
 * Принимает массив с объектами валют и рендерит их в виде ссылок.
 * @param {Object[]} rates - массив объектов с данными о валютах
 * @param {string} rates[].icon - иконка валюты 
 * @param {string} rates[].name - название валюты (например, "USD MOEX")
 * @param {string} rates[].value - текущее значение курса
 * @param {string} rates[].change - изменение курса (например, "+0,5%")
 * @param {string} rates[].link - ссылка для перехода
 */
function CurrencyRates({ rates }) {
  return (
    <div className="currency-rates">
      {rates.map((rate, index) => (
        <a key={index} href={rate.link || '#'} className="currency-item">
          <span className="currency-icon">{rate.icon}</span>
          <span className="currency-name">{rate.name}</span>
          <span className="currency-value">{rate.value}</span>
          <span className="currency-change">{rate.change}</span>
        </a>
      ))}
    </div>
  );
}

export default CurrencyRates;