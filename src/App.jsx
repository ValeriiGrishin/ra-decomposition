import { useState, useEffect } from 'react';
import HeaderTop from './components/HeaderTop';
import NewsList from './components/NewsList';
import CurrencyRates from './components/CurrencyRates';
import NavBar from './components/NavBar';
import SearchBar from './components/SearchBar';
import Banner from './components/Banner';  
import WeatherWidget from './components/WeatherWidget';
import VisitedWidget from './components/VisitedWidget';
import MapWidget from './components/MapWidget';
import ScheduleWidget from './components/ScheduleWidget';
import EtherWidget from './components/EtherWidget';
import './App.css';

function App() {
  // Новости 
  const newsItems = [
    { icon: '*', text: 'НОВОСТЬ № 1', link: '#' },
    { icon: '*', text: 'НОВОСТЬ № 2', link: '#' },
    { icon: '*', text: 'НОВОСТЬ № 3', link: '#' },
    { icon: '*', text: 'НОВОСТЬ № 4', link: '#' }
  ];

  // Курсы валют 
  const currencyRates = [
    { icon: '$', name: 'USD MOEX', value: '75,53', change: '+0,5%', link: '#' },
    { icon: '€', name: 'EUR MOEX', value: '78,28', change: '+0,6%', link: '#' },
    { icon: '🛢', name: 'НЕФТЬ', value: '150,00', change: '+30,0%', link: '#' }
  ];

  // Навигация 
  const navItems = [
    { text: 'Видео', link: '#' },
    { text: 'Картинки', link: '#' },
    { text: 'Новости', link: '#' },
    { text: 'Карты', link: '#' },
    { text: 'Маркет', link: '#' },
    { text: 'Переводчик', link: '#' },
    { text: 'Эфир', link: '#' },
    { text: 'ещё', link: '#' }
  ];

  // Посещаемое 
  const visitedItems = [
    { title: 'Недвижимость', description: 'все дорожает', link: '#' },
    { title: 'Маркет', description: 'и здесь все дорожает', link: '#' },
    { title: 'Авто.ру', description: 'лучше не смотреть', link: '#' }
  ];

  // Телепрограмма 
  const programs = [
    { time: '00:00', title: 'Лучшее', channel: 'Первый', link: '#' },
    { time: '00:15', title: 'Новости', channel: 'Второй', link: '#' },
    { time: '00:25', title: 'Песни', channel: 'Третий', link: '#' }
  ];

  // Эфир 
  const etherItems = [
    { title: 'Всем привет', channel: 'Эфир 1', link: '#' },
    { title: 'Мы в эфире', channel: 'Эфир 2', link: '#' },
    { title: 'Посмотри', channel: 'Эфир 3', link: '#' }
  ];

  return (
    <div className="app">
      <HeaderTop />
      <NewsList items={newsItems} />
      <CurrencyRates rates={currencyRates} />
      <NavBar items={navItems} />
      <SearchBar placeholder="Найдётся всё. Например, фаза луны сегодня" />
      
      {/* Рекламный баннер */}
      <Banner />
      
      {/* Сетка */}
      <div className="grid-3x2">
        <div className="grid-item"><WeatherWidget temp="+14°" morning="+13" day="+20" /></div>
        <div className="grid-item"><VisitedWidget items={visitedItems} /></div>
        <div className="grid-item"><MapWidget country="России" /></div>
        <div className="grid-item"><ScheduleWidget programs={programs} /></div>
        <div className="grid-item"><EtherWidget items={etherItems} /></div>
        <div className="grid-item empty-cell"></div>
      </div>
    </div>
  );
}

export default App;