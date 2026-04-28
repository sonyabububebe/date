export interface Event {
  year: number; // Год события (для заголовка слайда)
  date?: string; // Точная дата (опционально)
  description: string; // Описание
}

export interface TimePeriod {
  id: number; // Уникальный ID (от 1 до 6)
  rotate: number;
  title: string; // Название категории (Наука, Кино и т.д.)
  startYear: number; // Начало диапазона
  endYear: number; // Конец диапазона
  events: Event[]; // События внутри этого периода
}

export interface HistoricalDatesProps {
  periods: TimePeriod[];
}
