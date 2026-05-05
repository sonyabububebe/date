import React from "react";
import HistoricalDates from "./components/HistoricalDates/HistoricalDatesAlt";
import { TimePeriod } from "./components/HistoricalDates/types";

const timePeriods: TimePeriod[] = [
  {
    id: 1,
    rotate: 0,
    title: "Спорт",
    startYear: 1980,
    endYear: 1986,
    events: [
      {
        year: 1980,
        date: "19 июля",
        description: "Открытие Олимпиады-80 в Москве",
      },
      {
        year: 1982,
        date: "",
        description: "Чемпионат мира по футболу в Испании",
      },
      {
        year: 1984,
        date: "1 апреля",
        description: "Олимпиада в Лос-Анджелесе (бойкот СССР)",
      },
    ],
  },
  {
    id: 2,
    rotate: 1,
    title: "Кино",
    startYear: 1987,
    endYear: 1991,
    events: [
      {
        year: 1987,
        description: "«Хищник»/Predator, США (реж. Джон Мактирнан)",
      },
      {
        year: 1988,
        description:
          "«Кто подставил кролика Роджера»/Who Framed Roger Rabbit, США (реж. Роберт Земекис)",
      },
      {
        year: 1989,
        description:
          "«Назад в будущее 2»/Back To The Future 2, США (реж. Роберт Земекис)",
      },
      {
        year: 1990,
        description: "«Крепкий орешек 2»/Die Hard 2, США (реж. Ренни Харлин)",
      },
      {
        year: 1991,
        description:
          "«Семейка Аддамс»/The Addams Family, США (реж. Барри Зонненфельд)",
      },
    ],
  },
  {
    id: 3,
    rotate: 2,
    title: "Литература",
    startYear: 1992,
    endYear: 1997,
    events: [
      {
        year: 1992,
        description:
          "Нобелевская премия по литературе — Дерек Уолкотт, «За блестящий образец карибского эпоса в 64 разделах».",
      },
      { year: 1994, description: "«Бессонница» — роман Стивена Кинга." },
      {
        year: 1995,
        description: "Нобелевская премия по литературе — Шеймас Хини",
      },
      {
        year: 1997,
        description: "«Гарри Поттер и философский камень» — Джоан Роулинг.",
      },
    ],
  },
  {
    id: 4,
    rotate: 3,
    title: "Искусство",
    startYear: 1999,
    endYear: 2004,
    events: [
      {
        year: 1999,
        description:
          "Премьера балета «Золушка» в постановке Жан-Кристофа Майо, сценография Эрнеста Пиньона",
      },
      { year: 2000, description: "Возобновлено издание журнала «Театр»." },
      {
        year: 2002,
        description:
          "Премьера трилогии Тома Стоппарда «Берег Утопии», Королевский Национальный театр, Лондон",
      },
      {
        year: 2003,
        description:
          "В Венеции... (текст на скрине обрезан, оставляем как есть или дополняем)",
      },
    ],
  },
  {
    id: 5,
    rotate: 4,
    title: "Технологии",
    startYear: 2005,
    endYear: 2010,
    events: [
      { year: 2005, description: "Запуск YouTube" },
      { year: 2007, description: "Презентация первого iPhone" },
      { year: 2010, description: "Запуск Instagram" },
    ],
  },
  {
    id: 6,
    title: "Наука",
    rotate: 5,
    startYear: 2015,
    endYear: 2022,
    events: [
      {
        year: 2015,
        date: "13 сентября",
        description:
          "Частное солнечное затмение, видимое в Южной Африке и части Антарктиды",
      },
      {
        year: 2016,
        description:
          "Телескоп «Хаббл» обнаружил самую удалённую из всех обнаруженных галактик, получившую обозначение GN-z11",
      },
      {
        year: 2017,
        description:
          "Компания Tesla официально представила первый в мире электрический грузовик Tesla Semi",
      },
      {
        year: 2018,
        description:
          "Старт космического аппарата Solar Orbiter для изучения Солнца",
      },
    ],
  },
];

const App: React.FC = () => {
  return (
    <div className="app">
      <HistoricalDates periods={timePeriods} />
    </div>
  );
};

export default App;
