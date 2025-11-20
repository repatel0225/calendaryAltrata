import { useMemo } from "react";
import { CalendarProps } from "../type";
import { CalendarHeader } from "./CalendarHeader";
import { CalendarGrid } from "./CalendarGrid";
import { calculateCalendarWeeks } from "./calendarUtils";

export const Calendar: React.FC<CalendarProps> = ({ date }) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const calendarMatrix = useMemo(() => {
    return calculateCalendarWeeks(year, month);
  }, [year, month]);

  return (
    <div className="w-full">
      <CalendarHeader date={date} />
      <CalendarGrid 
        matrix={calendarMatrix} 
        highlightedDay={day} 
        currentMonth={month}
        currentYear={year}
      />
    </div>
  );
};
