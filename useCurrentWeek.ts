
import { useState, useEffect } from 'react';
import { Week } from '../types';

export const useCurrentWeek = (weeks: Week[]): number | null => {
  const [currentWeekNumber, setCurrentWeekNumber] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date();
    // To test a specific date, uncomment the line below:
    // const today = new Date('2025-10-21T12:00:00'); 
    
    // Sort weeks by start date just in case they are not in order
    const sortedWeeks = [...weeks].sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

    let foundWeek: Week | null = null;

    for (let i = 0; i < sortedWeeks.length; i++) {
      const currentWeek = sortedWeeks[i];
      const nextWeek = sortedWeeks[i + 1];

      const isLastWeek = !nextWeek;
      const todayIsAfterStart = today >= currentWeek.startDate;
      const todayIsBeforeNextStart = nextWeek ? today < nextWeek.startDate : true;

      if (isLastWeek && todayIsAfterStart) {
        foundWeek = currentWeek;
        break;
      }
      
      if (todayIsAfterStart && todayIsBeforeNextStart) {
        foundWeek = currentWeek;
        break;
      }
    }

    if (foundWeek) {
      setCurrentWeekNumber(foundWeek.weekNumber);
    } else if (sortedWeeks.length > 0 && today < sortedWeeks[0].startDate) {
        // If today is before the first week, highlight the first week
        setCurrentWeekNumber(sortedWeeks[0].weekNumber);
    } else {
      setCurrentWeekNumber(null);
    }
  }, [weeks]);

  return currentWeekNumber;
};
