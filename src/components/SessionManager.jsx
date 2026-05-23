import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AppContext } from '../context/AppContext';
import Calendar from './Calendar';
import SessionModal from './SessionModal';
import { generateSessions } from '../utils/mockSessions';

export default function SessionManager() {
  const { state, dispatch } = useContext(AppContext);
  const [selectedSession, setSelectedSession] = useState(null);
  const [showSessionModal, setShowSessionModal] = useState(false);

  // Initialize sessions on mount
  useEffect(() => {
    if (state.sessions.length === 0 && state.currentUser) {
      const sessions = generateSessions(8, state.currentUser);
      dispatch({ type: 'SET_SESSIONS', payload: sessions });
    }
  }, [state.currentUser, state.sessions.length, dispatch]);

  const handleSessionClick = (session) => {
    setSelectedSession(session);
    setShowSessionModal(true);
  };

  const handleEnterSession = () => {
    setShowSessionModal(false);
  };

  const handleBackToCalendar = () => {
    dispatch({ type: 'SET_CURRENT_SESSION', payload: null });
    dispatch({ type: 'SET_COURTS', payload: [] });
    dispatch({ type: 'SET_WAITING_LIST', payload: [] });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-30 p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🏐 UVic Volleyball</h1>
            <p className="text-gray-600">Drop-in Sessions • 7pm-9pm • McKinnon Gym</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-900">{state.currentUser?.name}</p>
            <p className="text-sm text-gray-600">Level {state.currentUser?.skillLevel}/10</p>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="max-w-6xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Calendar
            sessions={state.sessions}
            onSessionClick={handleSessionClick}
          />
        </motion.div>

        {/* Upcoming Sessions List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">📅 Upcoming Sessions</h2>
          <div className="space-y-3">
            {state.sessions.slice(0, 5).map((session, idx) => {
              const isJoined = session.signedUpPlayers.some(
                (p) => p.id === state.currentUser?.id
              );
              const sessionDate = new Date(session.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              });

              return (
                <motion.button
                  key={session.id}
                  onClick={() => handleSessionClick(session)}
                  whileHover={{ scale: 1.01, x: 10 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    isJoined
                      ? 'border-green-500 bg-green-50 hover:shadow-md'
                      : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {sessionDate} • {session.time.start}-{session.time.end}
                      </p>
                      <p className="text-sm text-gray-600">
                        {session.signedUpPlayers.length} players signed up
                        {isJoined && ' • You are registered'}
                      </p>
                    </div>
                    {isJoined && <span className="text-2xl">✓</span>}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Session Modal */}
      {showSessionModal && selectedSession && (
        <SessionModal
          session={selectedSession}
          onClose={() => setShowSessionModal(false)}
          onEnterSession={handleEnterSession}
        />
      )}
    </div>
  );
}
