
import React, { useState, useEffect, useMemo } from 'react';
import { scheduleData } from './data/schedule';
import { useCurrentWeek } from './hooks/useCurrentWeek';
import WeekRow from './components/WeekRow';
import { Homework } from './types';

const App: React.FC = () => {
  const [homeworkStatus, setHomeworkStatus] = useState<{ [key: string]: boolean }>({});
  const currentWeekNumber = useCurrentWeek(scheduleData);

  useEffect(() => {
    try {
      const savedStatus = localStorage.getItem('homeworkStatus');
      if (savedStatus) {
        setHomeworkStatus(JSON.parse(savedStatus));
      }
    } catch (error) {
      console.error("Failed to load homework status from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('homeworkStatus', JSON.stringify(homeworkStatus));
    } catch (error) {
      console.error("Failed to save homework status to localStorage", error);
    }
  }, [homeworkStatus]);

  const handleToggleHomework = (id: string) => {
    setHomeworkStatus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const { totalHomework, completedHomework, progress } = useMemo(() => {
    const allHomework = scheduleData.flatMap(week => [
      ...(week.days.monday?.homework ?? []),
      ...(week.days.thursday?.homework ?? []),
    ]);
    const total = allHomework.length;
    const completed = Object.values(homeworkStatus).filter(Boolean).length;
    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { totalHomework: total, completedHomework: completed, progress: progressPercentage };
  }, [homeworkStatus]);

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800">🗓️ AE1B Homework Checklist</h1>
        <p className="text-slate-600 mt-2 text-lg">Fall 2025 - Automatically highlights the current week. Your progress is saved in your browser.</p>
      </header>

      <div className="mb-8 px-4">
          <div className="flex justify-between mb-1 text-slate-600 font-medium">
              <span>Overall Progress</span>
              <span className="text-slate-800 font-bold">{progress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-4">
              <div 
                  className="bg-sky-600 h-4 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${progress}%` }}>
              </div>
          </div>
          <div className="text-right mt-1 text-sm text-slate-500">
            {completedHomework} / {totalHomework} tasks completed
          </div>
      </div>

      <div className="overflow-x-auto shadow-xl rounded-lg ring-1 ring-black ring-opacity-5">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-700">
            <tr>
              <th scope="col" className="px-4 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider w-[5%]">WK</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider w-[47.5%]">Monday</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider w-[47.5%]">Thursday</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {scheduleData.map((week, index) => (
              <WeekRow
                key={week.weekNumber}
                week={week}
                isCurrent={week.weekNumber === currentWeekNumber}
                homeworkStatus={homeworkStatus}
                onToggleHomework={handleToggleHomework}
                isEven={index % 2 === 0}
              />
            ))}
          </tbody>
        </table>
      </div>
      <footer className="text-center mt-8 text-sm text-slate-500">
        <p>All deadlines use JST (Asia/Tokyo) and are due by 23:59 unless noted.</p>
      </footer>
    </div>
  );
};

export default App;
