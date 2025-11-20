import React from "react";
import { CalendarCellProps } from "../type";


export const CalendarCell: React.FC<CalendarCellProps> = ({ day, isHighlighted, isToday }) => {
  if (day === 0) {
    return <div className="p-2 sm:p-3 text-sm text-gray-400"></div>;
  }

  let classes = "flex items-center justify-center w-full h-full rounded-full text-sm font-semibold transition duration-200 ease-in-out cursor-pointer hover:bg-opacity-80";

  if (isHighlighted) {
    classes += " bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/50 transform scale-105 ring-2 ring-blue-300 dark:ring-blue-800";
  } else if (isToday) {
    classes += " bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 border-2 border-blue-400/50 hover:bg-blue-50 dark:hover:bg-gray-600";
  } else {
    classes += " text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700";
  }

  const outerClasses = "p-1 sm:p-0.5 aspect-square";

  return (
    <div className={outerClasses}>
      <div className={classes} role="button" aria-label={`Date ${day}`}>
        {day}
      </div>
    </div>
  );
};