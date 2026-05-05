export interface Event {
  year: number;
  date?: string;
  description: string;
}

export interface TimePeriod {
  id: number;
  rotate: number;
  title: string;
  startYear: number;
  endYear: number;
  events: Event[];
}

export interface HistoricalDatesProps {
  periods: TimePeriod[];
}
