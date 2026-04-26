import { useState, useEffect } from 'react';

/**
 * Верхняя строка с категориями и актуальной датой/временем.
 */
function HeaderTop() {
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { day: 'numeric', month: 'long', weekday: 'long' };
      const dateStr = now.toLocaleDateString('ru-RU', options);
      const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      setCurrentDate(dateStr);
      setCurrentTime(timeStr);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="header-top">
      <div className="header-links">
        <a href="#">Сейчас в СМИ</a>
        <a href="#">в Москве</a>
        <a href="#">Рекомендуем</a>
      </div>
      <div className="header-datetime">
        <span>{currentDate}</span>
        <span>{currentTime}</span>
      </div>
    </div>
  );
}

export default HeaderTop;