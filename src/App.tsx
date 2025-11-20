import React from "react";
import { useState } from "react";
import { CalendarGrid } from "./component/Calendar/CalendarGrid";
import { CalendarHeader } from "./component/Calendar/CalendarHeader";

export default function App() {
  const today = new Date();
  
  const [currentDate, setCurrentDate] = useState<Date>(today);
  const [selectedDay, setSelectedDay] = useState<number | null>(today.getDate());
  const [selectedFullDate, setSelectedFullDate] = useState<Date | null>(today);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const changeMonth = (delta: number): void => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(prevDate.getMonth() + delta);
      setSelectedDay(null); 
      setSelectedFullDate(null);
      return newDate;
    });
  };

 
  const handleDateClick = (day: number): void => {
    if (day) {
      setSelectedDay(day);
      setSelectedFullDate(new Date(year, month, day));
    }
  };
  
  const formattedSelectedDate = selectedFullDate 
    ? selectedFullDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) 
    : 'Select a Date';

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-start sm:items-center justify-center p-4 font-sans transition-colors duration-500">
      
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] w-full max-w-xs sm:max-w-md transition-colors duration-500 border-t-8 border-blue-600 mt-8 sm:mt-0">
        
        <CalendarHeader 
          month={month} 
          year={year} 
          changeMonth={changeMonth} 
        />
        
        <CalendarGrid 
          year={year}
          month={month}
          selectedDay={selectedDay}
          handleDateClick={handleDateClick} matrix={[]} highlightedDay={0} currentMonth={0} currentYear={0}        />

        <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-sm font-semibold uppercase text-gray-500 dark:text-gray-400 mb-1 tracking-wider">
            Selected Date
          </p>
          <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">
            {formattedSelectedDate}
          </p>
        </div>

      </div>
    </div>
  );
}