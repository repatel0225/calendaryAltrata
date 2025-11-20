import React from "react";
import { CalendarProps } from "../type";

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];


export const CalendarHeader: React.FC<CalendarHeaderProps> = ({ month, year, changeMonth }) => (
  <div className="flex justify-between items-center mb-6 px-1">
    <button
      onClick={() => changeMonth(-1)}
      className="p-2 rounded-full text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition duration-150 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
      aria-label="Previous Month"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
    </button>
    <div className="text-2xl font-extrabold text-gray-900 dark:text-white select-none tracking-tight">
      {monthNames[month]} <span className="text-blue-600 dark:text-blue-400">{year}</span>
    </div>
    <button
      onClick={() => changeMonth(1)}
      className="p-2 rounded-full text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition duration-150 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
      aria-label="Next Month"
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
    </button>
  </div>
);