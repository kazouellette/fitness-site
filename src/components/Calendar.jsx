import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Calendar({ sessions, onSessionClick }) {
  const [currentDate, setCurrentDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const getSessionsForDay = (day) => {
    if (!day) return [];
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return sessions.filter((s) => s.date === dateStr);
  };

  return (
    <div className="w-full">
      <div className="card mb-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <motion.button
            onClick={goToPreviousMonth}
            whileHover={{ scale: 1.05 }}
            className="btn-secondary"
          >
            ← Previous
          </motion.button>
          <h2 className="text-2xl font-semibold text-gray-900">{monthYear}</h2>
          <motion.button
            onClick={goToNextMonth}
            whileHover={{ scale: 1.05 }}
            className="btn-secondary"
          >
            Next →
          </motion.button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center font-semibold text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, idx) => {
            const daySession = getSessionsForDay(day);
            const hasSession = daySession.length > 0;

            return (
              <motion.button
                key={idx}
                onClick={() => hasSession && onSessionClick(daySession[0])}
                whileHover={hasSession ? { scale: 1.05 } : {}}
                className={`aspect-square rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center p-2 ${
                  day === null
                    ? 'opacity-0 pointer-events-none'
                    : hasSession
                    ? 'border-blue-500 bg-blue-50 hover:bg-blue-100 cursor-pointer'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                {day && (
                  <>
                    <span className={`text-sm font-semibold ${hasSession ? 'text-blue-900' : 'text-gray-700'}`}>
                      {day}
                    </span>
                    {hasSession && (
                      <span className="text-xs text-blue-600 font-medium mt-1">
                        {daySession[0].signedUpPlayers.length}p
                      </span>
                    )}
                  </>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
