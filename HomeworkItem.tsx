
import React from 'react';
import { Homework } from '../types';

interface HomeworkItemProps {
  homework: Homework;
  isChecked: boolean;
  onToggle: () => void;
}

const HomeworkItem: React.FC<HomeworkItemProps> = ({ homework, isChecked, onToggle }) => {
  const labelClasses = [
    'ml-3 text-sm text-slate-700 flex-1',
    isChecked ? 'line-through text-slate-400' : ''
  ].join(' ');

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
  };
  
  const isPastDue = !isChecked && new Date() > homework.dueDate;

  return (
    <li className="flex items-start p-2 rounded-md hover:bg-red-100 transition-colors">
      <div className="flex items-center h-5 mt-1">
         <input
          id={homework.id}
          type="checkbox"
          checked={isChecked}
          onChange={onToggle}
          className="focus:ring-sky-500 h-5 w-5 text-sky-600 border-slate-300 rounded cursor-pointer"
        />
      </div>
      <label htmlFor={homework.id} className="ml-3 text-sm w-full cursor-pointer">
        <div className="flex justify-between items-start">
            <span className={labelClasses}>
                {homework.link ? (
                <a href={homework.link} target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:text-sky-900 hover:underline underline-offset-2">
                    {homework.description}
                </a>
                ) : (
                homework.description
                )}
            </span>
            {homework.points && (
                 <span className={`ml-2 text-xs font-mono px-2 py-0.5 rounded-full ${isChecked ? 'bg-slate-200 text-slate-500' : 'bg-red-200 text-red-800'}`}>
                    {homework.points}
                </span>
            )}
        </div>
        <div className={`text-xs mt-1 ${isPastDue ? 'font-bold text-red-600' : 'text-slate-500'} ${isChecked ? 'text-slate-400' : ''}`}>
           Due: {formatDate(homework.dueDate)} {isPastDue && '(Past Due)'}
        </div>
      </label>
    </li>
  );
};

export default HomeworkItem;
