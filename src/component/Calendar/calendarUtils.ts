import { CalendarGridProps } from "../type";
import { CalendarCell } from "./CalendarCell";
import React from "react";

export const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];


export const calculateCalendarWeeks = (year: number, month: number): (number | null)[][] => {
  const totalDays = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); 

  const matrix: (number | null)[][] = [];
  let currentDay = 1;

  for (let w = 0; w < 6; w++) {
    const week: (number | null)[] = [];
    let hasValidDay = false;

    for (let d = 0; d < 7; d++) {
      let dayValue: number | null = null;
      
      if (w === 0 && d < firstDay) {
        dayValue = null; 
      } else if (currentDay <= totalDays) {
        dayValue = currentDay;
        hasValidDay = true;
        currentDay++;
      } else {
        dayValue = null; 
      }
      
      week.push(dayValue);
    }

    if (w > 3 && !hasValidDay && week.every(d => d === null)) break;
    
    matrix.push(week);
  }
  return matrix;
};