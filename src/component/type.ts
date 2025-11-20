
export interface CalendarProps {
  date: Date; 
}

export interface CalendarCellProps {
  day: number; 
  isHighlighted: boolean;
  isToday: boolean;
}

export interface CalendarGridProps {
  matrix: number[][]; 
  highlightedDay: number; 
  currentMonth: number;
  currentYear: number;
}

export interface CalendarHeaderProps {
  month: number;
  year: number;
  changeMonth: (delta: number) => void;
}

export interface CalendarGridProps {
  year: number;
  month: number;
  selectedDay: number | null;
  handleDateClick: (day: number) => void;
}
