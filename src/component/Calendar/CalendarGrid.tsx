import React, { useCallback, useMemo } from "react";
import { CalendarGridProps } from "../type";
import { CalendarCell } from "./CalendarCell";
import { calculateCalendarWeeks } from "./calendarUtils";

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];


export const CalendarGrid: React.FC<CalendarGridProps> = ({ year, month, selectedDay, handleDateClick }) => {
  
  const matrix = useMemo(() => calculateCalendarWeeks(year, month), [year, month]);
  
  const isToday = useCallback((day: number | null): boolean => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  }, [month, year]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 text-center font-bold text-sm text-gray-600 dark:text-gray-300 border-b-2 border-blue-100 dark:border-blue-900 pb-2 mb-2">
        {dayNames.map(d => <div key={d} className="select-none py-1">{d}</div>)}
      </div>

      <div className="grid gap-y-1">
        {matrix.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1 h-10 sm:h-12">
            {week.map((day, di) => {
              const isValidDay = day !== null;
              const isSelected = isValidDay && selectedDay === day;
              const isCurrentDay = isValidDay && isToday(day);

              let cellClasses = "flex items-center justify-center rounded-full text-sm w-full h-full transition duration-150 ease-in-out select-none font-semibold";

              if (!isValidDay) {
                cellClasses += " text-gray-400 pointer-events-none";
              } else if (isSelected) {
                cellClasses += " bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/40 transform scale-[1.05]";
              } else if (isCurrentDay) {
                cellClasses += " bg-blue-50 dark:bg-blue-900 text-blue-700 border-2 border-blue-400/50 hover:bg-blue-100 dark:hover:bg-blue-800 cursor-pointer";
              } else {
                cellClasses += " text-gray-800 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer";
              }

              return (
                <div key={di} className="flex justify-center items-center"> 
                  {isValidDay ? (
                    <button
                      className={cellClasses}
                      onClick={() => handleDateClick(day as number)} 
                      aria-pressed={isSelected}
                    >
                      {day}
                    </button>
                  ) : (
                    <div className="w-full h-full"></div> 
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};