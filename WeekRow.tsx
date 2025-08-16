
import React from 'react';
import { Week, ClassDay } from '../types';
import HomeworkItem from './HomeworkItem';

interface WeekRowProps {
  week: Week;
  isCurrent: boolean;
  homeworkStatus: { [key: string]: boolean };
  onToggleHomework: (id: string) => void;
  isEven: boolean;
}

const DayCell: React.FC<{ day?: ClassDay; homeworkStatus: { [key: string]: boolean }; onToggleHomework: (id: string) => void; }> = ({ day, homeworkStatus, onToggleHomework }) => {
  if (!day) {
    return <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500"></td>;
  }

  return (
    <td className="px-6 py-4 align-top">
      <div className="text-sm text-slate-900">
        <p className="font-bold text-slate-800">
          <span className="text-slate-500 mr-2">{day.dateStr}</span>
          {day.topic}
        </p>
        {day.details && <p className="text-slate-600 mt-1">{day.details}</p>}
        {day.homework && day.homework.length > 0 && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-md p-3 space-y-3">
            <h4 className="font-semibold text-red-800">📝 Homework</h4>
            <ul className="space-y-2">
              {day.homework.map(hw => (
                <HomeworkItem
                  key={hw.id}
                  homework={hw}
                  isChecked={!!homeworkStatus[hw.id]}
                  onToggle={() => onToggleHomework(hw.id)}
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </td>
  );
};

const WeekRow: React.FC<WeekRowProps> = ({ week, isCurrent, homeworkStatus, onToggleHomework, isEven }) => {
  const rowClasses = [
    isCurrent ? 'bg-amber-100' : (isEven ? 'bg-slate-50' : 'bg-white'),
    'transition-colors duration-300'
  ].join(' ');

  const weekCellClasses = [
    'px-4 py-4 text-center text-sm font-bold text-slate-700 align-top',
    isCurrent ? 'border-l-4 border-amber-500' : ''
  ].join(' ');
  
  return (
    <tr className={rowClasses}>
      <td className={weekCellClasses}>
        {week.weekNumber}
      </td>
      <DayCell day={week.days.monday} homeworkStatus={homeworkStatus} onToggleHomework={onToggleHomework} />
      <DayCell day={week.days.thursday} homeworkStatus={homeworkStatus} onToggleHomework={onToggleHomework} />
    </tr>
  );
};

export default WeekRow;
